
import React from 'react';
import { useNavigate } from 'react-router-dom';
import OrderConfirmation from '@/components/OrderConfirmation';

const OrderConfirmationPage: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToProducts = () => {
    navigate('/products');
  };

  return <OrderConfirmation onBackToProducts={handleBackToProducts} />;
};

export default OrderConfirmationPage;
