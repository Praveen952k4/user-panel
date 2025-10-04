
import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ShoppingCart, Star, Eye, Plus, Minus, Info, ExternalLink, Youtube, Play } from 'lucide-react';
import { Product } from '@/data/mockData';
import ImageEnlargementModal from './ImageEnlargementModal';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, items, updateQuantity } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isImageEnlarged, setIsImageEnlarged] = useState(false);
  const [lastTapTime, setLastTapTime] = useState(0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description
    });
  };

  const handleImageDoubleClick = () => {
    setIsImageEnlarged(true);
  };

  const handleImageTouchStart = () => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTapTime;
    if (tapLength < 500 && tapLength > 0) {
      setIsImageEnlarged(true);
    }
    setLastTapTime(currentTime);
  };

  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const validCategories = [
    'One Sound Crackers',
    'Wala Crackers', 
    'Bombs',
    'Rocket Items',
    'Chakkar Crackers',
    'Flower Pots',
    'Twinkling/Saatai',
    'Sparklers',
    'Pencil Crackers',
    'Fancy Shower Items',
    'Sky Shots',
    'Match Box',
    'Gift Boxes',
    'Kids Special giant crackers',
    'Chorsa Crackers',
    'New Arrivals',
    'Match Boxes'
  ];

  const displayCategory = validCategories.includes(product.category) 
    ? product.category 
    : 'New Arrivals';

  // Single YouTube demo video for the product
  const demoVideo = {
    title: "Product Demo & Safety Guide",
    url: `https://youtube.com/watch?v=demo_${product.id}` // In real app, this would come from product data
  };

  return (
    <>
      {/* Mobile: Spacious Rectangular Layout */}
      <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md hover:scale-[1.01] w-full overflow-hidden h-full flex flex-col sm:hidden bg-white rounded-lg">
        <CardContent className="p-0 h-full">
          {/* Mobile: Enhanced Horizontal Layout - More spacious */}
          <div className="flex h-28 mx-2 my-3">
            {/* Product Image - Left 35% with better spacing */}
            <div className="relative w-[35%] h-full flex-shrink-0 rounded-lg overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover cursor-pointer"
                onTouchStart={handleImageTouchStart}
                onDoubleClick={handleImageDoubleClick}
              />
              <Badge className="absolute top-1.5 right-1.5 bg-gradient-to-r from-orange-500 to-red-500 border-0 text-[9px] px-1.5 py-0.5 max-w-[85%] truncate z-10 shadow-sm">
                {displayCategory}
              </Badge>
            </div>
            
            {/* Content Area - Right 65% with enhanced spacing */}
            <div className="flex-1 px-3 py-2 flex flex-col justify-between">
              {/* Product Info with better spacing */}
              <div className="flex-1 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-orange-600 transition-colors flex-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center flex-shrink-0">
                    <Star className="h-2.5 w-2.5 text-yellow-400 fill-current" />
                    <span className="text-[9px] text-muted-foreground ml-1">4.5</span>
                  </div>
                </div>
                
                <p className="text-base font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  {formatPrice(product.price)}
                </p>
              </div>
              
              {/* Action Buttons with improved spacing */}
              <div className="flex items-center gap-2 mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProduct(product)}
                  className="text-[10px] text-muted-foreground hover:text-orange-600 px-2 py-1 h-auto flex-shrink-0 rounded-md"
                >
                  <Info className="h-2.5 w-2.5 mr-1" />
                  Details
                </Button>
                
                {quantity === 0 ? (
                  <Button
                    onClick={() => handleAddToCart(product)}
                    size="sm"
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-[10px] h-7 px-3 flex-1 rounded-md shadow-sm"
                  >
                    <ShoppingCart className="h-2.5 w-2.5 mr-1" />
                    Add
                  </Button>
                ) : (
                  <div className="flex items-center space-x-1.5 bg-orange-50 rounded-md px-2 py-1 flex-1 justify-center">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="h-5 w-5 p-0 hover:bg-red-50 hover:border-red-300 hover:text-red-600 rounded-sm"
                    >
                      <Minus className="h-2.5 w-2.5" />
                    </Button>
                    <span className="text-[11px] font-bold w-4 text-center text-gray-800">{quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="h-5 w-5 p-0 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 rounded-sm"
                    >
                      <Plus className="h-2.5 w-2.5" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tablet & Desktop: Original Vertical Layout */}
      <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md hover:scale-[1.02] w-full overflow-hidden h-full flex-col hidden sm:flex">
        <CardContent className="p-0 h-full flex flex-col">
          {/* Product Image - Responsive Height */}
          <div className="relative w-full h-32 md:h-40 flex-shrink-0">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover cursor-pointer"
              onDoubleClick={handleImageDoubleClick}
            />
            <Badge className="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-red-500 border-0 text-[10px] px-1.5 py-0.5 max-w-[75%] truncate z-10">
              {displayCategory}
            </Badge>
          </div>
          
          {/* Product Details - Compact Layout */}
          <div className="flex-1 p-3 flex flex-col justify-between">
            {/* Product Info - Desktop/Tablet Optimized */}
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-1">
                <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-orange-600 transition-colors flex-1">
                  {product.name}
                </h3>
                <div className="flex items-center flex-shrink-0">
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  <span className="text-[10px] text-muted-foreground ml-0.5">4.5</span>
                </div>
              </div>
              
              {/* Price and Details Button */}
              <div className="flex items-center justify-between">
                <p className="text-base md:text-lg font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  {formatPrice(product.price)}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProduct(product)}
                  className="text-xs text-muted-foreground hover:text-orange-600 p-1 h-auto flex-shrink-0"
                >
                  <Info className="h-3 w-3 mr-1" />
                  Details
                </Button>
              </div>
            </div>
            
            {/* Add to Cart Section */}
            <div className="flex-shrink-0 mt-2">
              {quantity === 0 ? (
                <Button
                  onClick={() => handleAddToCart(product)}
                  size="sm"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white hover:scale-105 transition-all shadow-lg text-xs h-8"
                >
                  <ShoppingCart className="h-3 w-3 mr-2" />
                  Add to Cart
                </Button>
              ) : (
                <div className="flex items-center justify-center space-x-2 bg-orange-50 rounded-lg p-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="h-6 w-6 p-0 hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="text-sm font-bold w-6 text-center text-gray-800">{quantity}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="h-6 w-6 p-0 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Image Enlargement Modal */}
      <ImageEnlargementModal
        isOpen={isImageEnlarged}
        onClose={() => setIsImageEnlarged(false)}
        imageSrc={product.image}
        imageAlt={product.name}
      />

      {/* Product Details Dialog - Mobile Optimized with Single YouTube Demo */}
      {selectedProduct && (
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl sm:text-2xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                {selectedProduct.name}
              </DialogTitle>
              <DialogDescription>Product Details & Demo Video</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="relative">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-48 sm:h-64 object-cover rounded-lg cursor-pointer"
                  onDoubleClick={handleImageDoubleClick}
                  onTouchStart={handleImageTouchStart}
                />
                <div className="absolute bottom-2 right-2 bg-black/50 rounded px-2 py-1 text-white text-xs">
                  Double-tap to enlarge
                </div>
              </div>
              
              {/* Single YouTube Demo Video */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Youtube className="h-5 w-5 text-red-600" />
                  Product Demo
                </h4>
                <Button
                  variant="outline"
                  className="w-full justify-start h-auto p-4 text-left hover:bg-red-50 hover:border-red-200 group"
                  onClick={() => window.open(demoVideo.url, '_blank')}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex-shrink-0 p-2 bg-red-100 rounded-full group-hover:bg-red-200 transition-colors">
                      <Play className="h-5 w-5 text-red-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm sm:text-base text-gray-900">Watch Product Demo</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">See this product in action</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </Button>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm sm:text-base text-muted-foreground">{selectedProduct.description}</p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                      {formatPrice(selectedProduct.price)}
                    </p>
                    <p className="text-sm text-muted-foreground">Category: {displayCategory}</p>
                  </div>
                  <Button
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 hover:scale-105 transition-all shadow-lg w-full sm:w-auto"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default ProductCard;
