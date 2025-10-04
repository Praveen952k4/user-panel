
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import RunningInfoBanner from '@/components/RunningInfoBanner';
import VendorComparison from '@/components/VendorComparison';
import ModifiableCartButton from '@/components/ModifiableCartButton';
import ProfileTabs from '@/components/ProfileTabs';

const VendorsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleNext = () => {
    navigate('/order-form');
  };

  const handleBack = () => {
    navigate('/products');
  };

  const handleProfileClick = () => {
    setIsProfileOpen(true);
  };

  const handleProfileClose = () => {
    setIsProfileOpen(false);
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Clean background with subtle pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02]">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-secondary rounded-full blur-3xl"></div>
          <div className="absolute top-2/3 left-2/3 w-24 h-24 bg-primary rounded-full blur-2xl"></div>
        </div>
      </div>
      
      <div className="relative z-10">
        <Header onProfileClick={handleProfileClick} />
        <RunningInfoBanner />
        
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex items-center gap-2 transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="font-medium">Back</span>
          </Button>
        </div>

        <VendorComparison onNext={handleNext} />
        <ModifiableCartButton isLocked={false} />

        {/* Profile Dialog */}
        {isProfileOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
              <ProfileTabs 
                isOpen={isProfileOpen}
                onClose={handleProfileClose}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorsPage;
