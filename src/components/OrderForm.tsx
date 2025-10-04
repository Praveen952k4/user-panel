import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { User, Phone, MessageSquare, Mail, MapPin, Send } from 'lucide-react';
import { districts } from '@/data/mockData';
import { useCart } from '@/contexts/CartContext';
import CouponCode from './CouponCode';

interface OrderFormProps {
  onNext: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ onNext }) => {
  const { getTotalPrice } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    whatsapp: '',
    email: '',
    district: '',
    pickupPoint: ''
  });
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [appliedCouponCode, setAppliedCouponCode] = useState('');

  const getPickupPointsForDistrict = (district: string): string[] => {
    const pickupPoints: Record<string, string[]> = {
      'Bangalore Urban': [
        'Koramangala Forum Mall',
        'Indiranagar Metro Station',
        'Whitefield ITPL Gate',
        'Electronic City Phase 1',
        'Jayanagar 4th Block',
        'Rajajinagar Metro Station',
        'BTM Layout Silk Board',
        'HSR Layout BDA Complex',
        'Marathahalli Bus Stop',
        'Banashankari Temple'
      ],
      'Chennai': [
        'T. Nagar Bus Stand',
        'Tambaram Railway Station',
        'Koyambedu Market',
        'Egmore Railway Station',
        'Anna Nagar Roundtana',
        'Velachery Bus Depot',
        'Adyar Signal',
        'Mylapore Temple',
        'Porur Metro Station',
        'OMR Thoraipakkam'
      ],
      'Mumbai': [
        'Andheri Railway Station',
        'Bandra Kurla Complex',
        'Dadar Market',
        'Colaba Causeway',
        'Powai Lake Garden',
        'Malad West Metro',
        'Thane Railway Station',
        'Borivali National Park',
        'Vashi Station',
        'Churchgate Station'
      ],
      'Delhi': [
        'Connaught Place Metro',
        'Karol Bagh Market',
        'Rajouri Garden Metro',
        'India Gate',
        'Red Fort',
        'Chandni Chowk',
        'Lajpat Nagar Market',
        'Sarojini Nagar',
        'Khan Market',
        'Select City Walk Mall'
      ],
      'Hyderabad': [
        'Hitech City Metro',
        'Secunderabad Station',
        'Banjara Hills',
        'Jubilee Hills',
        'Kukatpally Metro',
        'Dilsukhnagar',
        'Abids Circle',
        'Begumpet Airport',
        'Gachibowli DLF',
        'Charminar'
      ],
      'Pune': [
        'Shivaji Nagar',
        'Camp Area',
        'Koregaon Park',
        'Hadapsar IT Park',
        'Wakad Metro',
        'Baner IT Hub',
        'Deccan Gymkhana',
        'FC Road',
        'JM Road',
        'Pune Station'
      ],
      'Kolkata': [
        'Park Street Metro',
        'Esplanade',
        'Howrah Bridge',
        'New Market',
        'Salt Lake Sector V',
        'Ballygunge Station',
        'Sealdah Station',
        'Gariahat Market',
        'Rashbehari Connector',
        'Victoria Memorial'
      ],
      'Ahmedabad': [
        'CG Road',
        'Maninagar Railway',
        'Satellite',
        'Vastrapur Lake',
        'Iscon Temple',
        'SG Highway',
        'Navrangpura',
        'Ellis Bridge',
        'Paldi Cross Roads',
        'Ashram Road'
      ],
      'Jaipur': [
        'MI Road',
        'Bapu Bazaar',
        'Malviya Nagar',
        'C-Scheme',
        'Vaishali Nagar',
        'Mansarovar',
        'Jagatpura',
        'Sindhi Camp',
        'Raja Park',
        'Tonk Road'
      ],
      'Surat': [
        'Ring Road',
        'Adajan Patiya',
        'Citylight',
        'Vesu',
        'Piplod',
        'Nanpura',
        'Rander Road',
        'Udhna',
        'Katargam',
        'Althan'
      ],
      'Lucknow': [
        'Hazratganj',
        'Aminabad',
        'Gomti Nagar',
        'Indira Nagar',
        'Alambagh',
        'Mahanagar',
        'Charbagh Station',
        'Aliganj',
        'Rajajipuram',
        'Vikas Nagar'
      ],
      'Kanpur': [
        'Mall Road',
        'Civil Lines',
        'Kidwai Nagar',
        'Govind Nagar',
        'Swaroop Nagar',
        'Kalyanpur',
        'Panki',
        'Barra',
        'Kakadeo',
        'Nawabganj'
      ],
      'Nagpur': [
        'Sitabuldi',
        'Sadar',
        'Dharampeth',
        'Civil Lines',
        'Wardha Road',
        'Koradi Road',
        'Hingna Road',
        'Kamptee Road',
        'Manish Nagar',
        'Trimurti Nagar'
      ],
      'Indore': [
        'Rajwada',
        'Sarafa Bazaar',
        'Palasia',
        'Vijay Nagar',
        'Bhawar Kuan',
        'MG Road',
        'Rau',
        'Dewas Naka',
        'Sukhliya',
        'Khajrana'
      ],
      'Thane': [
        'Thane Station',
        'Naupada',
        'Kopri',
        'Vartak Nagar',
        'Wagle Estate',
        'Majiwada',
        'Kapurbawdi',
        'Ghodbunder Road',
        'Hiranandani Estate',
        'Teen Hath Naka'
      ],
      'Bhopal': [
        'New Market',
        'MP Nagar',
        'Arera Colony',
        'Kolar Road',
        'Berasia Road',
        'Bittan Market',
        'Hamidia Road',
        'TT Nagar',
        'Shahpura',
        'Bawadiya Kalan'
      ],
      'Visakhapatnam': [
        'RTC Complex',
        'Dwaraka Nagar',
        'MVP Colony',
        'Siripuram',
        'Madhurawada',
        'Gajuwaka',
        'NAD Junction',
        'Old Post Office',
        'Jagadamba Centre',
        'Beach Road'
      ],
      'Pimpri-Chinchwad': [
        'Pimpri Station',
        'Chinchwad Station',
        'Akurdi',
        'Nigdi',
        'Bhosari',
        'Chakan',
        'Dehu Road',
        'Sant Tukaram Nagar',
        'Ravet',
        'Tathawade'
      ],
      'Patna': [
        'Gandhi Maidan',
        'Patna Junction',
        'Boring Road',
        'Fraser Road',
        'Kankarbagh',
        'Danapur',
        'Rajendra Nagar',
        'Shastri Nagar',
        'Buddha Colony',
        'Ashok Rajpath'
      ],
      'Vadodara': [
        'Sayajigunj',
        'Alkapuri',
        'Fatehgunj',
        'Race Course',
        'Karelibaug',
        'Manjalpur',
        'Gotri',
        'Nizampura',
        'Vasna Road',
        'Warasiya'
      ],
      'Ghaziabad': [
        'Raj Nagar',
        'Vaishali',
        'Indirapuram',
        'Kaushambi',
        'Crossings Republik',
        'Sahibabad',
        'Mohan Nagar',
        'Lohia Nagar',
        'Govindpuram',
        'Nyay Khand'
      ]
    };
    
    return pickupPoints[district] || [
      'Main Market Area',
      'Railway Station',
      'Bus Stand',
      'City Center',
      'Shopping Complex'
    ];
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      if (field === 'district') {
        newData.pickupPoint = '';
      }
      return newData;
    });
  };

  const handleCouponApplied = (discount: number, couponCode: string) => {
    setCouponDiscount(discount);
    setAppliedCouponCode(couponCode);
  };

  const sendOtp = async () => {
    if (!formData.mobile || formData.mobile.length < 10) {
      toast.error('Please enter a valid mobile number');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOtpSent(true);
    setIsLoading(false);
    toast.success('OTP sent to your mobile number');
  };

  const verifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOtpVerified(true);
    setIsLoading(false);
    toast.success('Mobile number verified successfully');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otpVerified) {
      toast.error('Please verify your mobile number first');
      return;
    }

    if (!formData.name || !formData.district || !formData.pickupPoint) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    // Save delivery data to localStorage with all form fields
    const deliveryData = {
      name: formData.name,
      mobile: formData.mobile,
      whatsapp: formData.whatsapp || formData.mobile,
      email: formData.email,
      district: formData.district,
      pickupPoint: formData.pickupPoint,
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
      deliverySlot: '10:00 AM - 2:00 PM'
    };
    
    localStorage.setItem('deliveryData', JSON.stringify(deliveryData));
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    
    toast.success('Order details saved successfully');
    onNext();
  };

  const subtotal = getTotalPrice();
  const discountAmount = (subtotal * couponDiscount) / 100;
  const finalTotal = subtotal - discountAmount;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Order Details</h1>
          <p className="text-muted-foreground">Please provide your information for order processing</p>
        </div>

        <div className="space-y-6">
          <CouponCode onCouponApplied={handleCouponApplied} />

          {subtotal > 0 && (
            <Card className="shadow-md border-border">
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({appliedCouponCode} - {couponDiscount}%):</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <hr className="my-2" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>₹{finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="shadow-lg border-border">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Customer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mobile" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Mobile Number *
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      disabled={otpVerified}
                      className={otpVerified ? 'bg-green-50 border-green-200' : ''}
                      required
                    />
                    {!otpVerified && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={sendOtp}
                        disabled={isLoading || !formData.mobile}
                      >
                        {otpSent ? 'Resend' : 'Send'} OTP
                      </Button>
                    )}
                    {otpVerified && (
                      <Button type="button" variant="outline" disabled className="bg-green-100 text-green-700">
                        Verified ✓
                      </Button>
                    )}
                  </div>
                </div>

                {otpSent && !otpVerified && (
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter OTP</Label>
                    <div className="flex gap-2">
                      <Input
                        id="otp"
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                      />
                      <Button
                        type="button"
                        onClick={verifyOtp}
                        disabled={isLoading || otp.length !== 6}
                      >
                        Verify
                      </Button>
                    </div>
                    <p className="text-sm text-gray-500">
                      OTP sent to {formData.mobile}. Please check your messages.
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    WhatsApp Number
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    placeholder="Enter WhatsApp number (if different)"
                    value={formData.whatsapp}
                    onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                  />
                  <p className="text-sm text-gray-500">
                    Leave empty if same as mobile number
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Address (Optional)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    District/Location *
                  </Label>
                  <Select value={formData.district} onValueChange={(value) => handleInputChange('district', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your district" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts.map(district => (
                        <SelectItem key={district} value={district}>{district}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Pickup Point/Landmark *
                  </Label>
                  <Select 
                    value={formData.pickupPoint} 
                    onValueChange={(value) => handleInputChange('pickupPoint', value)}
                    disabled={!formData.district}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={formData.district ? "Select pickup point" : "Please select district first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.district && getPickupPointsForDistrict(formData.district).map(point => (
                        <SelectItem key={point} value={point}>{point}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.district && (
                    <p className="text-sm text-muted-foreground">
                      Available pickup points in {formData.district}: {getPickupPointsForDistrict(formData.district).length} locations
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white py-3 text-base font-medium"
                  disabled={isLoading || !otpVerified}
                >
                  {isLoading ? (
                    'Processing...'
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Confirm Order Details
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
