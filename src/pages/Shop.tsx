import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Filter, X, ChevronDown, Grid3X3, LayoutGrid } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { products, brands, categories, skinConcerns } from '@/data/products';
import { cn } from '@/lib/utils';

const priceRanges = [
  { id: 'under-5000', label: 'Under ₦5,000', min: 0, max: 5 },
  { id: '5000-10000', label: '₦5,000 - ₦10,000', min: 5, max: 10 },
  { id: '10000-20000', label: '₦10,000 - ₦20,000', min: 10, max: 20 },
  { id: 'over-20000', label: 'Over ₦20,000', min: 20, max: Infinity },
];

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  // Get filters from URL
  const selectedBrand = searchParams.get('brand');
  const selectedCategory = searchParams.get('category');
  const selectedConcern = searchParams.get('concern');
  const selectedPrice = searchParams.get('price');
  const selectedSort = searchParams.get('sort') || 'featured';
  const filterType = searchParams.get('filter');

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedBrand) {
      result = result.filter(p => p.brand.toLowerCase().replace(/\s+/g, '-') === selectedBrand);
    }
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (selectedConcern) {
      result = result.filter(p => p.skinConcern.includes(selectedConcern));
    }
    if (selectedPrice) {
      const range = priceRanges.find(r => r.id === selectedPrice);
      if (range) {
        result = result.filter(p => p.price >= range.min && p.price < range.max);
      }
    }
    if (filterType === 'new') {
      result = result.filter(p => p.isNew);
    } else if (filterType === 'bestsellers') {
      result = result.filter(p => p.isBestSeller);
    } else if (filterType === 'sale') {
      result = result.filter(p => p.isOnSale);
    }

    // Sort
    switch (selectedSort) {
      case 'newest':
        result = result.filter(p => p.isNew).concat(result.filter(p => !p.isNew));
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [selectedBrand, selectedCategory, selectedConcern, selectedPrice, selectedSort, filterType]);

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters = selectedBrand || selectedCategory || selectedConcern || selectedPrice || filterType;

  const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-b border-border pb-4 mb-4">
      <h3 className="font-medium text-foreground mb-3 flex items-center justify-between">
        {title}
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      </h3>
      {children}
    </div>
  );

  const FilterContent = () => (
    <div className="space-y-2">
      <FilterSection title="Category">
        <div className="space-y-2">
          {categories.map(cat => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat.id}
                onChange={() => updateFilter('category', selectedCategory === cat.id ? null : cat.id)}
                className="accent-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {cat.name} ({cat.count})
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Brand">
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map(brand => (
            <label key={brand.id} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="brand"
                checked={selectedBrand === brand.id}
                onChange={() => updateFilter('brand', selectedBrand === brand.id ? null : brand.id)}
                className="accent-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {brand.name}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Skin Concern">
        <div className="space-y-2">
          {skinConcerns.map(concern => (
            <label key={concern.id} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="concern"
                checked={selectedConcern === concern.id}
                onChange={() => updateFilter('concern', selectedConcern === concern.id ? null : concern.id)}
                className="accent-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {concern.name}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="space-y-2">
          {priceRanges.map(range => (
            <label key={range.id} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="price"
                checked={selectedPrice === range.id}
                onChange={() => updateFilter('price', selectedPrice === range.id ? null : range.id)}
                className="accent-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Shop Skincare & Cosmetics | Annmed Surgicare Supplies</title>
        <meta name="description" content="Browse our complete collection of authentic skincare and cosmetics. Filter by brand, skin concern, or category. Free delivery on orders over ₦15,000." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary py-12">
          <div className="container-wide">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="heading-lg text-center"
            >
              {filterType === 'new' ? 'New Arrivals' :
               filterType === 'bestsellers' ? 'Best Sellers' :
               filterType === 'sale' ? 'Flash Sale' :
               selectedBrand ? brands.find(b => b.id === selectedBrand)?.name :
               'All Products'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-md text-muted-foreground text-center mt-2"
            >
              {filteredProducts.length} products available
            </motion.p>
          </div>
        </div>

        <div className="container-wide py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 bg-card rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-semibold">Filters</h2>
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                      Clear All
                    </Button>
                  )}
                </div>
                <FilterContent />
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b">
                <Button
                  variant="outline"
                  className="lg:hidden"
                  onClick={() => setIsFilterOpen(true)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                  {hasActiveFilters && (
                    <span className="ml-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      !
                    </span>
                  )}
                </Button>

                <div className="flex items-center gap-4 ml-auto">
                  <div className="hidden sm:flex items-center gap-2">
                    <Button
                      variant={gridCols === 3 ? "secondary" : "ghost"}
                      size="icon"
                      onClick={() => setGridCols(3)}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={gridCols === 4 ? "secondary" : "ghost"}
                      size="icon"
                      onClick={() => setGridCols(4)}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </Button>
                  </div>

                  <select
                    value={selectedSort}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                    className="h-10 px-3 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {sortOptions.map(option => (
                      <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedBrand && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {brands.find(b => b.id === selectedBrand)?.name}
                      <button onClick={() => updateFilter('brand', null)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {categories.find(c => c.id === selectedCategory)?.name}
                      <button onClick={() => updateFilter('category', null)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedConcern && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {skinConcerns.find(c => c.id === selectedConcern)?.name}
                      <button onClick={() => updateFilter('concern', null)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedPrice && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {priceRanges.find(p => p.id === selectedPrice)?.label}
                      <button onClick={() => updateFilter('price', null)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                </div>
              )}

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className={cn(
                  "grid gap-4 md:gap-6",
                  gridCols === 3 ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                )}>
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">No products found matching your criteria.</p>
                  <Button variant="outline" className="mt-4" onClick={clearAllFilters}>
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {isFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-foreground/50" onClick={() => setIsFilterOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-background p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-semibold">Filters</h2>
                <Button variant="ghost" size="icon" onClick={() => setIsFilterOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <FilterContent />
              <div className="mt-6 flex gap-2">
                <Button variant="outline" className="flex-1" onClick={clearAllFilters}>
                  Clear All
                </Button>
                <Button className="flex-1" onClick={() => setIsFilterOpen(false)}>
                  Apply Filters
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
