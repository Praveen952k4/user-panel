
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Header from './Header';
import ProductsPage from './ProductsPage';
import VendorComparison from './VendorComparison';
import OrderForm from './OrderForm';
import PaymentPage from './PaymentPage';
import OrderConfirmation from './OrderConfirmation';
import ProfileTabs from './ProfileTabs';
import ModifiableCartButton from './ModifiableCartButton';

type AppStage = 'products' | 'vendors' | 'order-form' | 'payment' | 'confirmation';

const MainApp: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<AppStage>('products');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user } = useAuth();

  const handleStageChange = (stage: AppStage) => {
    setCurrentStage(stage);
  };

  const handleProfileClick = () => {
    setIsProfileOpen(true);
  };

  const handleProfileClose = () => {
    setIsProfileOpen(false);
  };

  const handleProceedToCheckout = () => {
    // Go to vendors page - cart remains modifiable
    handleStageChange('vendors');
  };

  const handleProceedToOrderForm = () => {
    // Cart gets locked when proceeding to order form
    handleStageChange('order-form');
  };

  const handleGoBack = () => {
    switch (currentStage) {
      case 'vendors':
        setCurrentStage('products');
        break;
      case 'order-form':
        setCurrentStage('vendors');
        break;
      case 'payment':
        setCurrentStage('order-form');
        break;
      default:
        break;
    }
  };

  const renderBackButton = () => {
    if (currentStage === 'products' || currentStage === 'confirmation') return null;
    
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Button
          onClick={handleGoBack}
          variant="outline"
          className="flex items-center gap-2 transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="font-medium">Back</span>
        </Button>
      </div>
    );
  };

  const renderCurrentStage = () => {
    switch (currentStage) {
      case 'products':
        return <ProductsPage onNext={handleProceedToCheckout} />;
      case 'vendors':
        return <VendorComparison onNext={handleProceedToOrderForm} />;
      case 'order-form':
        return <OrderForm onNext={() => handleStageChange('payment')} />;
      case 'payment':
        return <PaymentPage onNext={() => handleStageChange('confirmation')} />;
      case 'confirmation':
        return <OrderConfirmation onBackToProducts={() => handleStageChange('products')} />;
      default:
        return <ProductsPage onNext={handleProceedToCheckout} />;
    }
  };

  // Show cart button on products and vendors pages (unlocked on both)
  const showCartButton = currentStage === 'products' || currentStage === 'vendors';
  // Cart is only locked when we reach order-form stage and beyond
  const isCartLocked = currentStage === 'order-form' || currentStage === 'payment';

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
        
        {/* Back Button */}
        {renderBackButton()}
        
        {renderCurrentStage()}

        {/* Modifiable Cart Button - Only show on products and vendors pages, locked state only for order stages */}
        {showCartButton && <ModifiableCartButton isLocked={false} />}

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

export default MainApp;
