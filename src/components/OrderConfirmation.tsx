
import React, { useEffect, useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Package, Truck, MapPin, User, Phone, Calendar, Download, Home, Clock, CreditCard, Headphones } from 'lucide-react';

interface OrderConfirmationProps {
  onBackToProducts: () => void;
}

interface DeliveryData {
  name: string;
  mobile: string;
  whatsapp: string;
  email: string;
  district: string;
  pickupPoint: string;
  deliveryDate: string;
  deliverySlot: string;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ onBackToProducts }) => {
  const { items, getTotalPrice, clearCart } = useCart();
  const [deliveryData, setDeliveryData] = useState<DeliveryData | null>(null);
  const [orderNumber] = useState(`ORD${Date.now()}`);

  useEffect(() => {
    // Load delivery data from localStorage
    const savedDeliveryData = localStorage.getItem('deliveryData');
    if (savedDeliveryData) {
      try {
        const parsedData = JSON.parse(savedDeliveryData);
        setDeliveryData(parsedData);
      } catch (error) {
        console.error('Error parsing delivery data:', error);
      }
    }
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const handleBackToProducts = () => {
    clearCart();
    onBackToProducts();
  };

  const handleDownloadInvoice = () => {
    console.log('Downloading invoice for order:', orderNumber);
    // Invoice download logic would go here
  };

  const handleContactSupport = () => {
    // Open support chat or email with order details
    const supportEmail = 'support@crackersstore.com';
    const subject = `Support Request - Order ${orderNumber}`;
    const body = `Dear Support Team,\n\nI need assistance with my order:\n\nOrder Number: ${orderNumber}\nCustomer: ${deliveryData?.name || 'N/A'}\nPhone: ${deliveryData?.mobile || 'N/A'}\nDistrict: ${deliveryData?.district || 'N/A'}\nPickup Point: ${deliveryData?.pickupPoint || 'N/A'}\n\nPlease describe your issue below:\n\n`;
    
    window.open(`mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Success Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center">
            <div className="bg-green-500 rounded-full p-4 shadow-lg">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-green-700">
            Order Confirmed!
          </h1>
          <p className="text-muted-foreground">
            Thank you for your order. We'll get your crackers ready for pickup!
          </p>
          <div className="inline-block p-3 bg-green-100 border border-green-200 rounded-lg">
            <p className="text-green-800 font-semibold">Order Number: {orderNumber}</p>
          </div>
        </div>

        {/* Order Summary */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold text-primary">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary">{formatPrice(getTotalPrice())}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comprehensive Delivery Information */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" />
              Delivery Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            {deliveryData ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Customer Name</p>
                      <p className="font-semibold">{deliveryData.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Mobile Number</p>
                      <p className="font-semibold">{deliveryData.mobile}</p>
                      {deliveryData.whatsapp && deliveryData.whatsapp !== deliveryData.mobile && (
                        <p className="text-sm text-muted-foreground">WhatsApp: {deliveryData.whatsapp}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">District</p>
                      <p className="font-semibold">{deliveryData.district}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Pickup Point</p>
                      <p className="font-semibold">{deliveryData.pickupPoint}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Delivery Date</p>
                      <p className="font-semibold">
                        {deliveryData.deliveryDate ? 
                          new Date(deliveryData.deliveryDate).toLocaleDateString('en-IN', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          }) : 'To be confirmed'
                        }
                      </p>
                      {deliveryData.deliverySlot && (
                        <p className="text-sm text-muted-foreground">Time: {deliveryData.deliverySlot}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Payment Method</p>
                      <p className="font-semibold">Cash on Delivery</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>Delivery information not available</p>
                <p className="text-sm">Please contact support for details</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Status with Contact Support */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                  <Clock className="h-3 w-3 mr-1" />
                  Processing
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Expected ready: {deliveryData?.deliveryDate ? 
                    new Date(deliveryData.deliveryDate).toLocaleDateString() : 
                    'Date to be confirmed'
                  }
                </span>
              </div>
              
              <Button 
                onClick={handleContactSupport}
                variant="outline"
                className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-300"
              >
                <Headphones className="h-4 w-4" />
                Contact Support
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={handleDownloadInvoice}
            variant="outline" 
            className="flex items-center gap-2 bg-white hover:bg-gray-50"
          >
            <Download className="h-4 w-4" />
            Download Invoice
          </Button>
          <Button 
            onClick={handleBackToProducts}
            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white"
          >
            <Home className="h-4 w-4" />
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
