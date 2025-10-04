
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Search, SlidersHorizontal, Package, Filter, HelpCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ProductGrid from '@/components/ProductGrid';
import RunningInfoBanner from '@/components/RunningInfoBanner';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import WelcomeTourModal from '@/components/WelcomeTourModal';
import FilterTour from '@/components/FilterTour';
import { CATEGORIES } from '@/config/categories';
import { mockProducts } from '@/data/mockData';

interface ProductsPageProps {
  onNext: () => void;
}

const ProductsPageComponent: React.FC<ProductsPageProps> = ({ onNext }) => {
  const navigate = useNavigate();
  const { getTotalPrice } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setPriceRange([0, 500]);
    setSortBy('');
    setSortOrder('');
  };

  // Handle price range change with proper typing
  const handlePriceRangeChange = (value: number[]) => {
    if (value.length >= 2) {
      setPriceRange([value[0], value[1]]);
    }
  };

  // Welcome modal and tour states
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showFilterTour, setShowFilterTour] = useState(false);
  const [showGuideMenu, setShowGuideMenu] = useState(false);
  const { showGuide, setShowGuide } = useAuth();

  // Show welcome modal when user should see guide
  useEffect(() => {
    if (showGuide) {
      setShowWelcomeModal(true);
      setShowGuide(false);
    }
  }, [showGuide, setShowGuide]);

  const handleStartFilterTour = () => {
    setShowWelcomeModal(false);
    setShowFilterTour(true);
  };

  const handleSkipTour = () => {
    setShowWelcomeModal(false);
  };

  const handleCompleteTour = () => {
    setShowFilterTour(false);
  };

  const handleGuideClick = () => {
    setShowGuideMenu(!showGuideMenu);
  };

  const handleRestartFilterTour = () => {
    setShowGuideMenu(false);
    setShowFilterTour(true);
  };

  // Checkout functionality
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

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Running Info Banner */}
      <RunningInfoBanner />
      
      <div className="container mx-auto px-4 py-6 space-y-6 pb-32">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-orange-500" />
            Crackers Collection
          </h1>
          <p className="text-gray-600">Discover premium quality crackers for your celebrations</p>
        </div>
        
        {/* Clean, Modern Guide Button */}
        <div className="relative">
          <Button
            onClick={handleGuideClick}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            <HelpCircle className="h-5 w-5 mr-2" />
            Guide
          </Button>
          
          {/* Guide Menu */}
          {showGuideMenu && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-50 py-2">
              <button
                onClick={handleRestartFilterTour}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700 font-medium"
              >
                <Filter className="h-4 w-4 text-orange-500" />
                Learn Filter Options
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Search for crackers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-3 text-base rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
        />
      </div>

      {/* Enhanced Filter and Sorting Panel */}
      <div className="filter-panel bg-white rounded-xl p-6 shadow-sm border border-gray-200 space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900">Filters & Sorting</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Category Filter */}
          <div className="space-y-3" data-tour="category-selector">
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full h-12 px-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-base font-medium hover:border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-white border-2 border-gray-200 rounded-lg shadow-lg z-50">
                {CATEGORIES.map((category) => (
                  <SelectItem 
                    key={category.value} 
                    value={category.value}
                    className="px-4 py-3 text-base hover:bg-gray-50 cursor-pointer"
                  >
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div className="space-y-4" data-tour="price-range">
            <label className="block text-sm font-medium text-gray-700">
              Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
            </label>
            <div className="px-2 py-2">
              <Slider
                value={priceRange}
                onValueChange={handlePriceRangeChange}
                max={500}
                min={0}
                step={10}
                className="w-full"
              />
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-3" data-tour="sort-by">
            <label className="block text-sm font-medium text-gray-700">Sort By</label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full h-12 px-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-base font-medium hover:border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200">
                <SelectValue placeholder="Choose sorting" />
              </SelectTrigger>
              <SelectContent className="bg-white border-2 border-gray-200 rounded-lg shadow-lg z-50">
                <SelectItem value="price" className="px-4 py-3 text-base hover:bg-gray-50 cursor-pointer">Price</SelectItem>
                <SelectItem value="alphabetical" className="px-4 py-3 text-base hover:bg-gray-50 cursor-pointer">Name</SelectItem>
                <SelectItem value="date" className="px-4 py-3 text-base hover:bg-gray-50 cursor-pointer">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sort Order */}
          <div className="space-y-3" data-tour="sort-order">
            <label className="block text-sm font-medium text-gray-700">Order</label>
            <Select value={sortOrder} onValueChange={setSortOrder}>
              <SelectTrigger className="w-full h-12 px-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-base font-medium hover:border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200">
                <SelectValue placeholder="Choose order" />
              </SelectTrigger>
              <SelectContent className="bg-white border-2 border-gray-200 rounded-lg shadow-lg z-50">
                <SelectItem value="asc" className="px-4 py-3 text-base hover:bg-gray-50 cursor-pointer">Ascending</SelectItem>
                <SelectItem value="desc" className="px-4 py-3 text-base hover:bg-gray-50 cursor-pointer">Descending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters and Clear All */}
        {(selectedCategory !== 'all' || priceRange[0] > 0 || priceRange[1] < 500) && (
          <>
            <Separator />
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Active filters:</span>
              {selectedCategory !== 'all' && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  {CATEGORIES.find(cat => cat.value === selectedCategory)?.label}
                </Badge>
              )}
              {(priceRange[0] > 0 || priceRange[1] < 500) && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  ₹{priceRange[0]} - ₹{priceRange[1]}
                </Badge>
              )}
              <Button
                onClick={clearAllFilters}
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <RotateCcw className="h-4 w-4 mr-1" />
                Clear all
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Products Grid */}
      <div className="product-grid">
        <ProductGrid 
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          priceRange={priceRange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          productsData={mockProducts}
        />
      </div>

      {/* Fixed Proceed to Checkout Button - Updated to use consistent green */}
      <div className="proceed-button fixed bottom-6 right-6 z-40">
        <div className="bg-white rounded-xl shadow-2xl border-2 border-gray-200 p-4 max-w-sm">
          {!canProceedToCheckout && (
            <div className="mb-3 text-center">
              <p className="text-sm text-gray-600 mb-1">Add {formatPrice(amountNeeded)} more to checkout</p>
              <p className="text-xs text-gray-500">Minimum order: {formatPrice(minCartValue)}</p>
            </div>
          )}
          <Button
            onClick={onNext}
            disabled={!canProceedToCheckout}
            className={`w-full h-12 rounded-lg font-semibold text-lg transition-all duration-200 ${
              canProceedToCheckout
                ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed shadow-sm'
            }`}
          >
            {canProceedToCheckout ? 'Proceed to Checkout' : 'Add More Items'}
          </Button>
          {canProceedToCheckout && (
            <p className="text-center text-sm text-green-600 mt-2 font-medium">
              Total: {formatPrice(totalPrice)}
            </p>
          )}
        </div>
      </div>

      {/* Welcome Modal */}
      <WelcomeTourModal
        isOpen={showWelcomeModal}
        onStartFilterTour={handleStartFilterTour}
        onSkipTour={handleSkipTour}
      />

      {/* Filter Tour */}
      <FilterTour
        isOpen={showFilterTour}
        onComplete={handleCompleteTour}
      />

      {/* Click outside to close guide menu */}
      {showGuideMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowGuideMenu(false)}
        />
      )}
      </div>
    </div>
  );
};

export default ProductsPageComponent;
