import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Sparkles, User, Phone, Shield, UserPlus } from 'lucide-react';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
  onRegisterSuccess?: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onSwitchToLogin, onRegisterSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    otp: ''
  });
  const [showOtp, setShowOtp] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { register, isLoading } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setShowOtp(true);
      console.log('OTP sent to:', formData.phone);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const success = await register({
      name: formData.name,
      email: '', // Not required anymore
      phone: formData.phone,
      password: formData.otp // Using OTP as password for now
    });

    if (success && onRegisterSuccess) {
      onRegisterSuccess();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Festive background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-2/3 left-2/3 w-48 h-48 bg-red-100/40 rounded-full blur-2xl animate-pulse animation-delay-4000"></div>
        
        {/* Sparkle dots */}
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-red-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-orange-400 rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute top-3/4 right-3/4 w-3 h-3 bg-red-300 rounded-full animate-ping animation-delay-3000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-red-500 via-red-600 to-orange-500 rounded-full mb-6 shadow-2xl shadow-red-300/40 hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-14 h-14 text-white animate-pulse" />
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-red-500 via-red-600 to-orange-500 bg-clip-text text-transparent mb-4">
            Crackers Craze
          </h1>
          <p className="text-gray-700 text-xl font-semibold">Premium Festive Collection</p>
          <p className="text-gray-600 text-base mt-3">Create your account to get started</p>
        </div>

        {/* Register Card */}
        <Card className="shadow-2xl shadow-red-200/50 border-0 bg-white/95 backdrop-blur-xl border border-red-100 hover:border-red-200 transition-all duration-500 hover:shadow-3xl">
          <CardHeader className="space-y-3 pb-6">
            <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
              Join Us Today
            </CardTitle>
            <CardDescription className="text-center text-lg text-gray-600">
              {!showOtp ? 'Fill in your details to create your account' : 'Verify your mobile number with OTP'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!showOtp ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-semibold text-gray-700">Full Name</Label>
                  <div className="relative group">
                    <User className={`absolute left-4 top-4 h-5 w-5 transition-all duration-300 ${
                      focusedField === 'name' ? 'text-red-600 scale-110' : 'text-gray-400'
                    }`} />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-14 h-14 text-lg transition-all duration-300 border-2 ${
                        focusedField === 'name' 
                          ? 'border-red-400 shadow-lg shadow-red-200/30 scale-[1.02] ring-2 ring-red-200' 
                          : 'border-gray-200 hover:border-red-300'
                      } bg-white text-gray-800`}
                      required
                    />
                  </div>
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base font-semibold text-gray-700">Mobile Number</Label>
                  <div className="relative group">
                    <Phone className={`absolute left-4 top-4 h-5 w-5 transition-all duration-300 ${
                      focusedField === 'phone' ? 'text-red-600 scale-110' : 'text-gray-400'
                    }`} />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-14 h-14 text-lg transition-all duration-300 border-2 ${
                        focusedField === 'phone' 
                          ? 'border-red-400 shadow-lg shadow-red-200/30 scale-[1.02] ring-2 ring-red-200' 
                          : 'border-gray-200 hover:border-red-300'
                      } bg-white text-gray-800`}
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full h-14 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold text-lg shadow-lg shadow-red-300/30 hover:shadow-xl hover:shadow-red-400/40 hover:scale-[1.02] transition-all duration-300 group"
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
                      <UserPlus className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-base font-semibold text-gray-700">Enter OTP</Label>
                  <div className="relative group">
                    <Shield className={`absolute left-4 top-4 h-5 w-5 transition-all duration-300 ${
                      focusedField === 'otp' ? 'text-red-600 scale-110' : 'text-gray-400'
                    }`} />
                    <Input
                      id="otp"
                      name="otp"
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={formData.otp}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('otp')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-14 h-14 text-lg transition-all duration-300 border-2 ${
                        focusedField === 'otp' 
                          ? 'border-red-400 shadow-lg shadow-red-200/30 scale-[1.02] ring-2 ring-red-200' 
                          : 'border-gray-200 hover:border-red-300'
                      } bg-white text-gray-800`}
                      maxLength={6}
                      required
                    />
                  </div>
                  <p className="text-sm text-gray-600">
                    OTP sent to +91 {formData.phone}
                    <button 
                      type="button" 
                      onClick={() => setShowOtp(false)}
                      className="ml-2 text-red-600 hover:text-red-700 font-medium underline"
                    >
                      Change details
                    </button>
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-14 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold text-lg shadow-lg shadow-red-300/30 hover:shadow-xl hover:shadow-red-400/40 hover:scale-[1.02] transition-all duration-300 group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Creating Account...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <UserPlus className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                      Create Account
                    </div>
                  )}
                </Button>
              </form>
            )}

            <Separator className="my-8 bg-gradient-to-r from-transparent via-red-200 to-transparent" />

            {/* Login Link */}
            <div className="text-center">
              <p className="text-gray-600 text-base">
                Already have an account?{' '}
                <button 
                  onClick={onSwitchToLogin}
                  className="font-semibold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-200 inline-block"
                >
                  Sign in here
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
