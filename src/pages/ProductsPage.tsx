
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ProductsPageComponent from '@/components/ProductsPage';
import ModifiableCartButton from '@/components/ModifiableCartButton';
import ProfileTabs from '@/components/ProfileTabs';
import { useState } from 'react';

const ProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleProceedToCheckout = () => {
    navigate('/vendors');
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
        <ProductsPageComponent onNext={handleProceedToCheckout} />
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

export default ProductsPage;
