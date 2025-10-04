
import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

interface FloatingCartButtonProps {
  isCartLocked?: boolean;
  onProceedToCheckout: () => void;
}

const FloatingCartButton: React.FC<FloatingCartButtonProps> = ({ 
  isCartLocked = false, 
  onProceedToCheckout 
}) => {
  const { items, updateQuantity, removeFromCart, getTotalItems, getTotalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const itemCount = getTotalItems();
  const totalPrice = getTotalPrice();
  const minCartValue = 3000;
  const canProceedToCheckout = totalPrice >= minCartValue;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  if (itemCount === 0) return null;

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        size="lg"
        className="fixed bottom-6 right-6 z-50 h-16 px-6 rounded-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group border-2 border-white/20"
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs font-bold bg-white text-orange-600 shadow-lg animate-pulse border-2 border-orange-500"
            >
              {itemCount}
            </Badge>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-medium">Cart</span>
            <span className="text-xs opacity-90">{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
          <DialogHeader className="pb-4">
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full shadow-lg">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                Your Cart
              </span>
              <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                {itemCount} items
              </Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200 hover:border-orange-300 transition-all duration-200">
                <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-800 truncate">{item.name}</h4>
                  <p className="text-sm text-gray-600 font-medium">{formatPrice(item.price)}</p>
                  
                  {!isCartLocked && (
                    <div className="flex items-center mt-2 space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-8 w-8 p-0 hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-bold w-8 text-center">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-8 w-8 p-0 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  )}

                  {isCartLocked && (
                    <div className="flex items-center mt-2 space-x-2">
                      <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                      <Badge variant="outline" className="text-xs text-orange-600 border-orange-300">
                        Locked
                      </Badge>
                    </div>
                  )}
                </div>
                
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-lg text-gray-800">{formatPrice(item.price * item.quantity)}</p>
                  {!isCartLocked && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeFromCart(item.id)}
                      className="mt-2 h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-4" />
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl border border-orange-200">
              <span className="text-lg font-semibold text-gray-800">Total:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                {formatPrice(totalPrice)}
              </span>
            </div>

            {/* Minimum cart value message */}
            {!canProceedToCheckout && (
              <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <div className="text-sm text-amber-700">
                  <p className="font-medium">Minimum order value: {formatPrice(minCartValue)}</p>
                  <p>Add {formatPrice(minCartValue - totalPrice)} more to proceed</p>
                </div>
              </div>
            )}
            
            <Button 
              onClick={() => {
                onProceedToCheckout();
                setIsOpen(false);
              }}
              disabled={!canProceedToCheckout}
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FloatingCartButton;
