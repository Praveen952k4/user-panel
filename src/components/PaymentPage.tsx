
import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Wallet, DollarSign, Shield, CheckCircle, Building2 } from 'lucide-react';

interface PaymentPageProps {
  onNext: () => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ onNext }) => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const { items, getTotalPrice } = useCart();

  const COD_CHARGE = 300;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const getFinalTotal = () => {
    const baseTotal = getTotalPrice();
    return paymentMethod === 'cod' ? baseTotal + COD_CHARGE : baseTotal;
  };

  const isPaymentValid = () => {
    if (!paymentMethod) return false;
    
    switch (paymentMethod) {
      case 'cod':
        return true;
      case 'card':
        return false; // Disabled
      case 'upi':
        return upiId.length > 0 && upiId.includes('@');
      case 'netbanking':
        return false; // Disabled
      default:
        return false;
    }
  };

  const handlePayment = () => {
    if (!isPaymentValid()) return;
    console.log('Processing payment:', paymentMethod);
    onNext();
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            Payment
          </h1>
          <p className="text-muted-foreground text-lg">
            Complete your order by selecting a payment method
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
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
                    <p className="font-bold text-orange-600">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between items-center">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{formatPrice(getTotalPrice())}</span>
                </div>
                {paymentMethod === 'cod' && (
                  <div className="flex justify-between items-center">
                    <span>COD Charges:</span>
                    <span className="font-semibold text-orange-600">+{formatPrice(COD_CHARGE)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-orange-600">{formatPrice(getFinalTotal())}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                {/* Cash on Delivery - Active */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex items-center gap-2 cursor-pointer flex-1">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <div className="flex-1">
                        <p className="font-medium">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                        <p className="text-sm font-bold text-orange-600 mt-1">+₹300 COD charges apply</p>
                      </div>
                    </Label>
                  </div>
                </div>

                {/* UPI Payment - Active */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Wallet className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="font-medium">UPI Payment</p>
                        <p className="text-sm text-muted-foreground">Pay using UPI ID</p>
                      </div>
                    </Label>
                  </div>
                  
                  {paymentMethod === 'upi' && (
                    <div className="ml-6 space-y-4 p-4 bg-muted/30 rounded-lg">
                      <div>
                        <Label htmlFor="upiId">UPI ID</Label>
                        <Input
                          id="upiId"
                          placeholder="your-upi-id@paytm"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Credit/Debit Card - Disabled */}
                <div className="space-y-2 opacity-50 grayscale">
                  <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-not-allowed relative">
                    <RadioGroupItem value="card" id="card" disabled />
                    <Label htmlFor="card" className="flex items-center gap-2 cursor-not-allowed flex-1">
                      <CreditCard className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Credit/Debit Card</p>
                        <p className="text-sm text-muted-foreground">Secure online payment</p>
                        <p className="text-xs text-amber-600 mt-1">Currently unavailable</p>
                      </div>
                    </Label>
                  </div>
                </div>

                {/* Net Banking - Disabled */}
                <div className="space-y-2 opacity-50 grayscale">
                  <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-not-allowed">
                    <RadioGroupItem value="netbanking" id="netbanking" disabled />
                    <Label htmlFor="netbanking" className="flex items-center gap-2 cursor-not-allowed flex-1">
                      <Building2 className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Net Banking</p>
                        <p className="text-sm text-muted-foreground">Pay through your bank</p>
                        <p className="text-xs text-amber-600 mt-1">Coming soon</p>
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>

              <div className="mt-8">
                <Button 
                  onClick={handlePayment}
                  disabled={!isPaymentValid()}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {paymentMethod === 'cod' ? 'Place Order' : `Pay ${formatPrice(getFinalTotal())}`}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
