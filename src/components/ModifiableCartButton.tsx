
import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Plus, Minus, Trash2, AlertCircle, Lock } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

interface ModifiableCartButtonProps {
  isLocked?: boolean;
}

const ModifiableCartButton: React.FC<ModifiableCartButtonProps> = ({ isLocked = false }) => {
  const { items, updateQuantity, removeFromCart, getTotalItems, getTotalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const itemCount = getTotalItems();
  const totalPrice = getTotalPrice();
  const minCartValue = 3000;
  const canProceedToCheckout = totalPrice >= minCartValue;
  const amountNeeded = minCartValue - totalPrice;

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
        className="fixed bottom-6 left-6 z-50 h-12 sm:h-16 px-4 sm:px-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group border-2 border-white/20"
      >
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="relative">
            <ShoppingCart className="h-4 w-4 sm:h-6 sm:w-6 group-hover:scale-110 transition-transform duration-300" />
            {isLocked && (
              <Lock className="absolute -top-1 -right-1 h-3 w-3 bg-orange-500 rounded-full p-0.5 text-white" />
            )}
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-4 w-4 sm:h-6 sm:w-6 rounded-full p-0 flex items-center justify-center text-xs font-bold bg-white text-blue-600 shadow-lg animate-pulse border-2 border-blue-500"
            >
              {itemCount}
            </Badge>
          </div>
          <div className="hidden sm:flex flex-col items-start">
            <span className="text-sm font-medium">Cart</span>
            <span className="text-xs opacity-90">{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
          <DialogHeader className="pb-4">
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full shadow-lg">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent">
                Your Cart
              </span>
              <Badge className="bg-blue-100 text-blue-700 border-blue-300">
                {itemCount} items
              </Badge>
              {isLocked && (
                <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                  <Lock className="h-3 w-3 mr-1" />
                  Locked
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>

          {isLocked && (
            <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg mb-4">
              <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
              <div className="text-sm text-orange-700">
                <p className="font-medium">Cart is locked for checkout</p>
                <p className="text-xs opacity-90">Go back to products to make changes</p>
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-200">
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
                  
                  <div className="flex items-center mt-2 space-x-2">
                    {!isLocked ? (
                      <>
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
                          className="h-8 w-8 p-0 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </>
                    ) : (
                      <span className="text-sm font-bold text-gray-500">Qty: {item.quantity}</span>
                    )}
                  </div>
                </div>
                
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-lg text-gray-800">{formatPrice(item.price * item.quantity)}</p>
                  {!isLocked && (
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
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl border border-blue-200">
              <span className="text-lg font-semibold text-gray-800">Total:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent">
                {formatPrice(totalPrice)}
              </span>
            </div>

            {/* Minimum cart value message */}
            {!canProceedToCheckout && (
              <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <div className="text-sm text-amber-700">
                  <p className="font-medium">Add {formatPrice(amountNeeded)} more to proceed to checkout</p>
                  <p className="text-xs opacity-90">Minimum order value: {formatPrice(minCartValue)}</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ModifiableCartButton;
