
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Sparkles, Phone, Shield, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onSwitchToRegister: () => void;
  onLoginSuccess?: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onSwitchToRegister, onLoginSuccess }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { login, isLoading } = useAuth();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone) {
      setShowOtp(true);
      // Simulate OTP sending
      console.log('OTP sent to:', phone);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && otp) {
      const success = await login(phone, otp);
      if (success && onLoginSuccess) {
        onLoginSuccess();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Festive background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-red-200/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-2/3 right-2/3 w-48 h-48 bg-orange-100/40 rounded-full blur-2xl animate-pulse animation-delay-4000"></div>
        
        {/* Sparkle dots */}
        <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-orange-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-red-400 rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute top-2/3 left-2/3 w-3 h-3 bg-orange-300 rounded-full animate-ping animation-delay-3000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center mb-6">
            <img 
              src="/lovable-uploads/c4e9cebc-1deb-4bea-9af5-eff099b8c611.png" 
              alt="Crackers Craze Logo" 
              className="h-24 w-auto hover:scale-110 transition-transform duration-300 drop-shadow-2xl"
            />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 bg-clip-text text-transparent mb-4">
            Crackers Craze
          </h1>
          <p className="text-gray-700 text-xl font-semibold">Premium Festive Collection</p>
          <p className="text-gray-600 text-base mt-3">Welcome back! Sign in with your mobile number</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl shadow-orange-200/50 border-0 bg-white/95 backdrop-blur-xl border border-orange-100 hover:border-orange-200 transition-all duration-500 hover:shadow-3xl">
          <CardHeader className="space-y-3 pb-6">
            <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-center text-lg text-gray-600">
              {!showOtp ? 'Enter your mobile number to receive OTP' : 'Enter the OTP sent to your mobile'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!showOtp ? (
              <form onSubmit={handleSendOtp} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base font-semibold text-gray-700">Mobile Number</Label>
                  <div className="relative group">
                    <Phone className={`absolute left-4 top-4 h-5 w-5 transition-all duration-300 ${
                      focusedField === 'phone' ? 'text-orange-600 scale-110' : 'text-gray-400'
                    }`} />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-14 h-14 text-lg transition-all duration-300 border-2 ${
                        focusedField === 'phone' 
                          ? 'border-orange-400 shadow-lg shadow-orange-200/30 scale-[1.02] ring-2 ring-orange-200' 
                          : 'border-gray-200 hover:border-orange-300'
                      } bg-white text-gray-800 placeholder:text-gray-500`}
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-14 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-lg shadow-lg shadow-orange-300/30 hover:shadow-xl hover:shadow-orange-400/40 hover:scale-[1.02] transition-all duration-300 group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Sending OTP...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      Send OTP
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-base font-semibold text-gray-700">Enter OTP</Label>
                  <div className="relative group">
                    <Shield className={`absolute left-4 top-4 h-5 w-5 transition-all duration-300 ${
                      focusedField === 'otp' ? 'text-orange-600 scale-110' : 'text-gray-400'
                    }`} />
                    <Input
                      id="otp"
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      onFocus={() => setFocusedField('otp')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-14 h-14 text-lg transition-all duration-300 border-2 ${
                        focusedField === 'otp' 
                          ? 'border-orange-400 shadow-lg shadow-orange-200/30 scale-[1.02] ring-2 ring-orange-200' 
                          : 'border-gray-200 hover:border-orange-300'
                      } bg-white text-gray-800 placeholder:text-gray-500`}
                      maxLength={6}
                      required
                    />
                  </div>
                  <p className="text-sm text-gray-600">
                    OTP sent to +91 {phone}
                    <button 
                      type="button" 
                      onClick={() => setShowOtp(false)}
                      className="ml-2 text-orange-600 hover:text-orange-700 font-medium underline"
                    >
                      Change number
                    </button>
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-14 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-lg shadow-lg shadow-orange-300/30 hover:shadow-xl hover:shadow-orange-400/40 hover:scale-[1.02] transition-all duration-300 group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Verifying...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      Verify & Sign In
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  )}
                </Button>
              </form>
            )}

            <Separator className="my-8 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

            {/* Register Link */}
            <div className="text-center">
              <p className="text-gray-600 text-base">
                Don't have an account?{' '}
                <button 
                  onClick={onSwitchToRegister}
                  className="font-semibold bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-200 inline-block"
                >
                  Register here
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
