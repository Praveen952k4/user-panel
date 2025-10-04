
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Tag, CheckCircle } from 'lucide-react';

interface CouponCodeProps {
  onCouponApplied: (discount: number, couponCode: string) => void;
}

const CouponCode: React.FC<CouponCodeProps> = ({ onCouponApplied }) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock coupon codes for demonstration
  const validCoupons = {
    'DIWALI10': { discount: 10, description: 'Diwali Special - 10% Off' },
    'FESTIVE15': { discount: 15, description: 'Festival Season - 15% Off' },
    'CRACKERS20': { discount: 20, description: 'Crackers Special - 20% Off' },
    'NEWUSER5': { discount: 5, description: 'New User - 5% Off' }
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const upperCouponCode = couponCode.toUpperCase();
    const coupon = validCoupons[upperCouponCode as keyof typeof validCoupons];
    
    if (coupon) {
      setAppliedCoupon(upperCouponCode);
      onCouponApplied(coupon.discount, upperCouponCode);
      toast.success(`Coupon applied! ${coupon.discount}% discount added`);
    } else {
      toast.error('Invalid coupon code. Please try again.');
    }
    
    setIsLoading(false);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    onCouponApplied(0, '');
    toast.success('Coupon removed');
  };

  return (
    <Card className="shadow-md border-border">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Tag className="h-5 w-5" />
          Coupon Code
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!appliedCoupon ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="coupon">Enter Coupon Code</Label>
              <div className="flex gap-2">
                <Input
                  id="coupon"
                  type="text"
                  placeholder="Enter your coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  disabled={isLoading}
                />
                <Button
                  onClick={applyCoupon}
                  disabled={isLoading || !couponCode.trim()}
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                >
                  {isLoading ? 'Applying...' : 'Apply'}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Coupon Applied</p>
                <p className="text-sm text-green-600">
                  {appliedCoupon} - {validCoupons[appliedCoupon as keyof typeof validCoupons]?.discount}% discount
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={removeCoupon}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              Remove
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CouponCode;
