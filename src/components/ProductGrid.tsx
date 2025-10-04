
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { mockProducts } from '@/data/mockData';
import ProductCard from './ProductCard';
import CrackersLoader from './CrackersLoader';

interface ProductGridProps {
  searchTerm: string;
  selectedCategory: string;
  priceRange: [number, number];
  sortBy: string;
  sortOrder: string;
  productsData?: any[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ 
  searchTerm, 
  selectedCategory, 
  priceRange, 
  sortBy, 
  sortOrder,
  productsData 
}) => {
  // Use API data if available, otherwise fall back to mock data
  const products = productsData || mockProducts;
  
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'alphabetical':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'date':
          comparison = a.id.localeCompare(b.id);
          break;
        default:
          return 0;
      }
      
      return sortOrder === 'desc' ? -comparison : comparison;
    });

  if (!products || products.length === 0) {
    return (
      <div className="flex justify-center py-12">
        <CrackersLoader message="Loading products..." />
      </div>
    );
  }

  return (
    <>
      {/* Responsive Grid: Mobile (1 col with spacing), Tablet+ (multi-column) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-y-3 gap-x-2 sm:gap-3 lg:gap-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="col-span-full text-center py-12">
          <div className="text-muted-foreground mb-4">
            <ShoppingCart className="h-12 w-12 sm:h-16 sm:w-16 mx-auto opacity-50" />
          </div>
          <h3 className="text-base sm:text-lg font-medium mb-2">No products found</h3>
          <p className="text-sm sm:text-base text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </>
  );
};

export default ProductGrid;
