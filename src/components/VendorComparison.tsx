
import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Star, MapPin, Calendar, Award, Percent, Search, AlertCircle, ArrowRight, ShoppingBag, Gift, Tag, Package } from 'lucide-react';
import { mockVendors } from '@/data/mockData';
import ModifiableCartButton from './ModifiableCartButton';

interface VendorComparisonProps {
  onNext: () => void;
}

const VendorComparison: React.FC<VendorComparisonProps> = ({ onNext }) => {
  const [selectedVendor, setSelectedVendor] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { getTotalPrice, getTotalItems } = useCart();

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  const minCartValue = 3000;
  const canProceedToCheckout = totalPrice >= minCartValue && selectedVendor;
  const amountNeeded = minCartValue - totalPrice;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const calculateVendorTotal = (vendor: any) => {
    const baseTotal = getTotalPrice();
    const discountAmount = baseTotal * (vendor.discount / 100);
    return baseTotal - discountAmount;
  };

  const filteredVendors = mockVendors
    .filter(vendor => 
      vendor.shopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => calculateVendorTotal(a) - calculateVendorTotal(b));

  const handleProceed = () => {
    if (canProceedToCheckout) {
      onNext();
    }
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            Choose Your Vendor
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg mb-4">
            Select a vendor for your crackers purchase. You can still modify your cart.
          </p>

          {/* Cart Status Alert */}
          <div className={`p-3 sm:p-4 border rounded-lg inline-block ${
            totalPrice >= minCartValue 
              ? 'bg-green-50 border-green-200' 
              : 'bg-amber-50 border-amber-200'
          }`}>
            <div className={`flex items-center gap-2 ${
              totalPrice >= minCartValue 
                ? 'text-green-700' 
                : 'text-amber-700'
            }`}>
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <div className="text-sm font-medium">
                <p>
                  Cart Total: {formatPrice(totalPrice)} 
                  {totalPrice >= minCartValue 
                    ? ' ✓ Ready to proceed'
                    : ` (Need ${formatPrice(amountNeeded)} more)`
                  }
                </p>
                {totalPrice < minCartValue && (
                  <p className="text-xs opacity-90 mt-1">
                    Minimum order value: {formatPrice(minCartValue)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <Card className="mb-4 sm:mb-6 shadow-lg border-border">
          <CardContent className="p-3 sm:p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search vendors by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-10 sm:h-12 focus:ring-2 focus:ring-orange-500 transition-all"
              />
            </div>
          </CardContent>
        </Card>

        {/* Vendor Selection Grid - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          {filteredVendors.map((vendor) => (
            <Card key={vendor.id} className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105 cursor-pointer ${selectedVendor === vendor.id ? 'ring-2 ring-orange-500 bg-orange-50' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <RadioGroup value={selectedVendor} onValueChange={setSelectedVendor}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value={vendor.id} id={vendor.id} />
                        <Label htmlFor={vendor.id} className="cursor-pointer">
                          <div>
                            <CardTitle className="text-base sm:text-lg">{vendor.shopName}</CardTitle>
                            <CardDescription className="flex items-center gap-1 mt-1">
                              <MapPin className="h-3 w-3" />
                              {vendor.location}
                            </CardDescription>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium text-sm">{vendor.rating}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3 sm:space-y-4" onClick={() => setSelectedVendor(vendor.id)}>
                {/* Experience and Brands */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{vendor.activeYears} years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{vendor.brands.length} brands</span>
                  </div>
                </div>

                {/* Brands */}
                <div>
                  <p className="text-sm font-medium mb-2">Brands Available:</p>
                  <div className="flex flex-wrap gap-1">
                    {vendor.brands.slice(0, 3).map(brand => (
                      <Badge key={brand} variant="outline" className="text-xs">
                        {brand}
                      </Badge>
                    ))}
                    {vendor.brands.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{vendor.brands.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Enhanced Vendor Special Offers Section */}
                <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 border-2 border-orange-200 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md">
                      <Gift className="h-4 w-4" />
                    </div>
                    <h4 className="font-bold text-base text-orange-700 tracking-wide">Vendor Special Offers</h4>
                  </div>
                  <div className="space-y-2.5">
                    {vendor.specialOffers.slice(0, 2).map((offer) => (
                      <div key={offer.id} className="flex items-start gap-3 bg-white/60 rounded-lg p-2.5 border border-orange-100">
                        <div className="flex-shrink-0 mt-1 p-1.5 rounded-full bg-white shadow-sm">
                          {offer.type === 'percentage' && <Percent className="h-3.5 w-3.5 text-green-600" />}
                          {offer.type === 'fixed' && <Tag className="h-3.5 w-3.5 text-blue-600" />}
                          {offer.type === 'bundle' && <Package className="h-3.5 w-3.5 text-purple-600" />}
                          {offer.type === 'freebie' && <Gift className="h-3.5 w-3.5 text-orange-600" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800 mb-0.5">{offer.title}</p>
                          <p className="text-xs text-gray-600 leading-relaxed">{offer.description}</p>
                        </div>
                      </div>
                    ))}
                    {vendor.specialOffers.length > 2 && (
                      <Badge variant="secondary" className="text-xs mt-2 bg-orange-100 text-orange-700 font-medium px-2 py-1">
                        +{vendor.specialOffers.length - 2} more exclusive offers
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Pricing */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 sm:p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Your Cart Total:</span>
                    <span className="text-lg font-bold text-orange-600">
                      {formatPrice(calculateVendorTotal(vendor))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Percent className="h-3 w-3 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">
                        {vendor.discount}% OFF
                      </span>
                    </div>
                    <span className="text-sm text-green-600 font-medium">
                      Save {formatPrice(getTotalPrice() - calculateVendorTotal(vendor))}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Vendor Summary */}
        {selectedVendor && (
          <Card className="mb-8 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-700">Selected Vendor</CardTitle>
            </CardHeader>
            <CardContent>
              {(() => {
                const vendor = mockVendors.find(v => v.id === selectedVendor);
                return vendor ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-lg">{vendor.shopName}</p>
                      <p className="text-muted-foreground">{vendor.location} • {vendor.activeYears} years experience</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-2xl sm:text-3xl font-bold text-orange-600">
                        {formatPrice(calculateVendorTotal(vendor))}
                      </p>
                      <p className="text-sm text-green-600">
                        {vendor.discount}% discount applied
                      </p>
                    </div>
                  </div>
                ) : null;
              })()}
            </CardContent>
          </Card>
        )}

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No vendors found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Modifiable Cart Button - Always visible */}
        <ModifiableCartButton />

        {/* Floating Proceed Button - Mobile Optimized */}
        <div className="fixed bottom-6 right-4 sm:right-6 z-50">
          <div className="flex flex-col items-end gap-2">
            {/* Warning Messages */}
            {!selectedVendor && totalPrice >= minCartValue && (
              <div className="bg-orange-100 border border-orange-200 rounded-lg px-2 sm:px-3 py-2 text-xs sm:text-sm text-orange-700 shadow-lg max-w-[200px] sm:max-w-xs">
                <div className="flex items-center gap-1 sm:gap-2">
                  <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Please select a vendor</span>
                </div>
              </div>
            )}
            {totalPrice < minCartValue && (
              <div className="bg-red-100 border border-red-200 rounded-lg px-2 sm:px-3 py-2 text-xs sm:text-sm text-red-700 shadow-lg max-w-[200px] sm:max-w-xs">
                <div className="flex items-center gap-1 sm:gap-2">
                  <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                  <div>
                    <p className="font-medium">Cart below minimum</p>
                    <p className="text-xs">Add {formatPrice(amountNeeded)} more</p>
                  </div>
                </div>
              </div>
            )}
            
            <Button 
              onClick={handleProceed}
              disabled={!canProceedToCheckout}
              size="lg"
              className="h-11 sm:h-12 lg:h-14 px-3 sm:px-4 lg:px-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 max-w-[180px] sm:max-w-[200px] lg:max-w-none"
            >
              <div className="flex items-center gap-1 sm:gap-2 lg:gap-3">
                <span className="font-semibold text-xs sm:text-sm">Proceed to Order</span>
                <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorComparison;
