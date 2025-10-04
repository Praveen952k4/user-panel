
import React from 'react';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Download, FileText } from 'lucide-react';

interface InvoiceGeneratorProps {
  orderNumber: string;
  orderDate: string;
  paymentMethod: string;
  customerInfo: any;
  vendorInfo: any;
}

const InvoiceGenerator: React.FC<InvoiceGeneratorProps> = ({ 
  orderNumber, 
  orderDate, 
  paymentMethod, 
  customerInfo, 
  vendorInfo 
}) => {
  const { items, getTotalPrice } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const generateInvoice = () => {
    const invoiceContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${orderNumber}</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            margin: 20px; 
            color: #333;
            line-height: 1.6;
          }
          .header { 
            text-align: center; 
            margin-bottom: 30px; 
            border-bottom: 2px solid #f0f0f0;
            padding-bottom: 20px;
          }
          .logo { 
            max-width: 150px; 
            margin-bottom: 15px; 
          }
          .company-info { 
            text-align: center; 
            margin-bottom: 30px; 
          }
          .invoice-title {
            font-size: 28px;
            color: #e2564a;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .invoice-details { 
            display: flex; 
            justify-content: space-between; 
            margin-bottom: 30px; 
          }
          .invoice-details > div {
            flex: 1;
            padding: 0 15px;
          }
          .invoice-details h3 {
            color: #e2564a;
            border-bottom: 1px solid #eee;
            padding-bottom: 5px;
            margin-bottom: 10px;
          }
          .table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-bottom: 20px; 
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .table th, .table td { 
            border: 1px solid #ddd; 
            padding: 12px; 
            text-align: left; 
          }
          .table th { 
            background-color: #f8f9fa; 
            font-weight: bold;
            color: #333;
          }
          .table tr:nth-child(even) {
            background-color: #f9f9f9;
          }
          .total-section { 
            text-align: right; 
            font-weight: bold; 
            font-size: 18px; 
            margin-top: 20px;
            padding: 15px;
            background-color: #f8f9fa;
            border-radius: 5px;
          }
          .total-amount {
            color: #e2564a;
            font-size: 24px;
            margin-top: 10px;
          }
          .footer { 
            margin-top: 40px; 
            text-align: center; 
            font-size: 12px; 
            color: #666; 
            border-top: 1px solid #eee;
            padding-top: 20px;
          }
          .footer p {
            margin: 5px 0;
          }
          .payment-info {
            background-color: #e8f5e8;
            padding: 10px;
            border-radius: 5px;
            margin-top: 10px;
          }
          .invoice-meta {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <img src="/lovable-uploads/c4e9cebc-1deb-4bea-9af5-eff099b8c611.png" alt="Crackers Craze Logo" class="logo">
          <h1 style="color: #e2564a; margin: 0;">Crackers Craze</h1>
          <p style="margin: 5px 0; color: #666;">Premium Festive Collection</p>
        </div>
        
        <div class="company-info">
          <div class="invoice-title">INVOICE</div>
          <div class="invoice-meta">
            <div><strong>Invoice No:</strong> ${orderNumber}</div>
            <div><strong>Date:</strong> ${orderDate}</div>
          </div>
        </div>
        
        <div class="invoice-details">
          <div>
            <h3>Bill To:</h3>
            <p><strong>${customerInfo.name}</strong></p>
            <p>Phone: ${customerInfo.phone}</p>
            <p>Address: ${customerInfo.address}</p>
            <p>Email: ${customerInfo.email || 'N/A'}</p>
          </div>
          <div>
            <h3>Vendor Details:</h3>
            <p><strong>${vendorInfo.shopName}</strong></p>
            <p>Location: ${vendorInfo.location}</p>
            <p>Experience: ${vendorInfo.activeYears} years</p>
            <p>Rating: ${vendorInfo.rating}/5</p>
          </div>
        </div>
        
        <table class="table">
          <thead>
            <tr>
              <th style="width: 50%;">Item Description</th>
              <th style="width: 15%;">Quantity</th>
              <th style="width: 20%;">Unit Price</th>
              <th style="width: 15%;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(item => `
              <tr>
                <td>
                  <strong>${item.name}</strong><br>
                  <small style="color: #666;">${item.description}</small>
                </td>
                <td style="text-align: center;">${item.quantity}</td>
                <td style="text-align: right;">${formatPrice(item.price)}</td>
                <td style="text-align: right; font-weight: bold;">${formatPrice(item.price * item.quantity)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="total-section">
          <div style="margin-bottom: 10px;">
            <span>Subtotal: ${formatPrice(getTotalPrice())}</span>
          </div>
          <div style="margin-bottom: 10px;">
            <span>Tax (Included): ${formatPrice(0)}</span>
          </div>
          <div class="total-amount">
            <strong>Total Amount: ${formatPrice(getTotalPrice())}</strong>
          </div>
          <div class="payment-info">
            <strong>Payment Method: ${paymentMethod}</strong>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>Crackers Craze - Premium Festive Collection</strong></p>
          <p>Address: 123 Fireworks Street, Sivakasi, Tamil Nadu 626123</p>
          <p>Contact: +91 1234567890 | Email: info@crackerscraze.com</p>
          <p>Website: www.crackerscraze.com</p>
          <hr style="margin: 20px 0;">
          <p><strong>Terms & Conditions:</strong></p>
          <p>• All sales are final. No returns or exchanges.</p>
          <p>• Products should be used under adult supervision.</p>
          <p>• Follow all safety guidelines while using crackers.</p>
          <p>• Company is not responsible for any accidents or injuries.</p>
          <p style="margin-top: 20px;"><em>Thank you for choosing Crackers Craze!</em></p>
        </div>
      </body>
      </html>
    `;

    // Create and download the invoice
    const blob = new Blob([invoiceContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Crackers-Craze-Invoice-${orderNumber}.html`;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up the URL object
    URL.revokeObjectURL(url);
    
    // Show success message
    console.log('Invoice downloaded successfully!');
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-600" />
          Invoice Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Invoice Number</p>
              <p className="font-semibold">{orderNumber}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-semibold">{orderDate}</p>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <h4 className="font-semibold">Items Ordered:</h4>
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span className="text-sm">{item.name} x {item.quantity}</span>
                <span className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          
          <Separator />
          
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total Amount:</span>
            <span className="text-orange-600">{formatPrice(getTotalPrice())}</span>
          </div>
          
          <Button 
            onClick={generateInvoice}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Invoice
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoiceGenerator;
