
import React from 'react';
import { useCart } from '@/contexts/CartContext';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Plus, Minus, Trash2, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedToCheckout }) => {
  const { items, updateQuantity, removeFromCart, getTotalItems, getTotalPrice } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative h-14 px-6 bg-white/90 backdrop-blur-sm border-orange-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-300 group shadow-lg">
          <ShoppingCart className="h-6 w-6 mr-3 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-gray-700">Cart</span>
          {getTotalItems() > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-7 w-7 rounded-full p-0 flex items-center justify-center text-sm font-bold bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg animate-pulse"
            >
              {getTotalItems()}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg bg-white border-orange-100 shadow-2xl">
        <SheetHeader className="pb-6">
          <SheetTitle className="flex items-center gap-3 text-2xl">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full shadow-lg">
              <ShoppingCart className="h-6 w-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
              Shopping Cart
            </span>
            <Badge className="bg-orange-100 text-orange-700 border-orange-300">
              {getTotalItems()} items
            </Badge>
          </SheetTitle>
          <SheetDescription className="text-base text-gray-600">
            Review your selected crackers and proceed to checkout
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="flex items-center justify-center w-24 h-24 bg-orange-50 rounded-full mx-auto mb-6">
                <ShoppingCart className="h-12 w-12 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Your cart is empty</h3>
              <p className="text-gray-600">Add some crackers to get started!</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 bg-orange-50/50 backdrop-blur-sm p-4 rounded-xl border border-orange-100 hover:border-orange-200 transition-all duration-300 group shadow-sm">
                <div className="relative overflow-hidden rounded-lg">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-800 truncate group-hover:text-orange-700 transition-colors duration-300">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-600 font-medium">{formatPrice(item.price)}</p>
                  
                  <div className="flex items-center mt-3 space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="h-8 w-8 p-0 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-all duration-200"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="text-sm font-bold w-8 text-center text-gray-800">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="h-8 w-8 p-0 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 transition-all duration-200"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-gray-800 text-lg">{formatPrice(item.price * item.quantity)}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeFromCart(item.id)}
                    className="mt-2 h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 transition-all duration-200 group"
                  >
                    <Trash2 className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <>
            <Separator className="my-6 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl border border-orange-200">
                <span className="text-lg font-semibold text-gray-800">Total:</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                  {formatPrice(getTotalPrice())}
                </span>
              </div>
              
              <Button 
                onClick={onProceedToCheckout}
                className="w-full h-14 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-lg shadow-lg shadow-orange-300/30 hover:shadow-xl hover:shadow-orange-400/40 hover:scale-[1.02] transition-all duration-300 group"
              >
                <Sparkles className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
