import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Filter, X, Grid3X3, LayoutGrid } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { products, brands, categories, skinConcerns, brandSlug } from '@/data/products';
import { cn } from '@/lib/utils';

// Whole naira; max is exclusive.
const priceRanges = [
  { id: 'under-5000', label: 'Under ₦5,000', min: 0, max: 5000 },
  { id: '5000-10000', label: '₦5,000 - ₦10,000', min: 5000, max: 10000 },
  { id: '10000-20000', label: '₦10,000 - ₦20,000', min: 10000, max: 20000 },
  { id: 'over-20000', label: 'Over ₦20,000', min: 20000, max: Infinity },
];

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
];

type FilterKey = 'category' | 'brand' | 'concern' | 'price';

interface FilterOption {
  id: string;
  label: string;
}

function FilterGroup({
  title,
  name,
  options,
  selected,
  onSelect,
  idPrefix,
}: {
  title: string;
  name: FilterKey;
  options: FilterOption[];
  selected: string | null;
  onSelect: (key: FilterKey, value: string | null) => void;
  idPrefix: string;
}) {
  return (
    <fieldset className="border-b border-border pb-4 mb-4">
      <legend className="font-medium text-foreground mb-3">{title}</legend>
      <div className="space-y-1">
        <label className="flex items-center gap-2 cursor-pointer group py-1">
          <input
            type="radio"
            name={`${idPrefix}-${name}`}
            checked={!selected}
            onChange={() => onSelect(name, null)}
            className="accent-primary w-4 h-4"
          />
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">All</span>
        </label>
        {options.map(option => (
          <label key={option.id} className="flex items-center gap-2 cursor-pointer group py-1">
            <input
              type="radio"
              name={`${idPrefix}-${name}`}
              checked={selected === option.id}
              onChange={() => onSelect(name, option.id)}
              className="accent-primary w-4 h-4"
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function FilterPanel({
  idPrefix,
  selected,
  onSelect,
}: {
  idPrefix: string;
  selected: Record<FilterKey, string | null>;
  onSelect: (key: FilterKey, value: string | null) => void;
}) {
  return (
    <div>
      <FilterGroup
        title="Category"
        name="category"
        idPrefix={idPrefix}
        selected={selected.category}
        onSelect={onSelect}
        options={categories.filter(c => c.count > 0).map(c => ({ id: c.id, label: `${c.name} (${c.count})` }))}
      />
      <FilterGroup
        title="Brand"
        name="brand"
        idPrefix={idPrefix}
        selected={selected.brand}
        onSelect={onSelect}
        options={brands.filter(b => b.productCount > 0).map(b => ({ id: b.id, label: `${b.name} (${b.productCount})` }))}
      />
      <FilterGroup
        title="Skin Concern"
        name="concern"
        idPrefix={idPrefix}
        selected={selected.concern}
        onSelect={onSelect}
        options={skinConcerns.map(c => ({ id: c.id, label: c.name }))}
      />
      <FilterGroup
        title="Price Range"
        name="price"
        idPrefix={idPrefix}
        selected={selected.price}
        onSelect={onSelect}
        options={priceRanges.map(r => ({ id: r.id, label: r.label }))}
      />
    </div>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  // Filters live in the URL so results can be shared and survive refresh.
  const selected: Record<FilterKey, string | null> = {
    brand: searchParams.get('brand'),
    category: searchParams.get('category'),
    concern: searchParams.get('concern'),
    price: searchParams.get('price'),
  };
  const searchQuery = (searchParams.get('search') ?? '').trim();
  const selectedSort = searchParams.get('sort') || 'featured';
  const filterType = searchParams.get('filter');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      const terms = searchQuery.toLowerCase().split(/\s+/);
      result = result.filter(p => {
        const haystack = [
          p.name,
          p.brand,
          p.category,
          p.description,
          p.ingredients ?? '',
          ...p.skinConcern,
          ...p.skinConcern.map(id => skinConcerns.find(c => c.id === id)?.name ?? ''),
        ].join(' ').toLowerCase();
        return terms.every(term => haystack.includes(term));
      });
    }
    if (selected.brand) {
      result = result.filter(p => brandSlug(p.brand) === selected.brand);
    }
    if (selected.category) {
      result = result.filter(p => p.category === selected.category);
    }
    if (selected.concern) {
      result = result.filter(p => p.skinConcern.includes(selected.concern as string));
    }
    if (selected.price) {
      const range = priceRanges.find(r => r.id === selected.price);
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
    }

    return result;
  }, [searchQuery, selected.brand, selected.category, selected.concern, selected.price, selectedSort, filterType]);

  const updateParam = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const activeChips = [
    searchQuery && { key: 'search', label: `“${searchQuery}”` },
    selected.brand && { key: 'brand', label: brands.find(b => b.id === selected.brand)?.name ?? selected.brand },
    selected.category && { key: 'category', label: categories.find(c => c.id === selected.category)?.name ?? selected.category },
    selected.concern && { key: 'concern', label: skinConcerns.find(c => c.id === selected.concern)?.name ?? selected.concern },
    selected.price && { key: 'price', label: priceRanges.find(p => p.id === selected.price)?.label ?? selected.price },
    filterType && { key: 'filter', label: filterType === 'new' ? 'New Arrivals' : filterType === 'bestsellers' ? 'Best Sellers' : 'On Sale' },
  ].filter(Boolean) as { key: string; label: string }[];

  const hasActiveFilters = activeChips.length > 0;

  const heading =
    searchQuery ? `Results for “${searchQuery}”` :
    filterType === 'new' ? 'New Arrivals' :
    filterType === 'bestsellers' ? 'Best Sellers' :
    filterType === 'sale' ? 'On Sale' :
    selected.brand ? brands.find(b => b.id === selected.brand)?.name ?? 'All Products' :
    'All Products';

  return (
    <>
      <Helmet>
        <title>{`${heading} | Shop Skincare & Cosmetics | Annmed Surgicare Supplies`}</title>
        <meta name="description" content="Browse authentic skincare and cosmetics. Filter by brand, skin concern, category or price, and order on WhatsApp." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-secondary py-12">
          <div className="container-wide">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="heading-lg text-center"
            >
              {heading}
            </motion.h1>
            <p className="body-md text-muted-foreground text-center mt-2" role="status" aria-live="polite">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} available
            </p>
          </div>
        </div>

        <div className="container-wide py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0" aria-label="Filters">
              <div className="sticky top-24 bg-card rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-semibold">Filters</h2>
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                      Clear All
                    </Button>
                  )}
                </div>
                <FilterPanel idPrefix="desktop" selected={selected} onSelect={updateParam} />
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
                  aria-haspopup="dialog"
                >
                  <Filter className="w-4 h-4 mr-2" aria-hidden="true" />
                  Filters
                  {hasActiveFilters && (
                    <span className="ml-2 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {activeChips.length}
                      <span className="sr-only"> active</span>
                    </span>
                  )}
                </Button>

                <div className="flex items-center gap-4 ml-auto">
                  <div className="hidden sm:flex items-center gap-2" role="group" aria-label="Grid layout">
                    <Button
                      variant={gridCols === 3 ? "secondary" : "ghost"}
                      size="icon"
                      onClick={() => setGridCols(3)}
                      aria-label="Show 3 per row"
                      aria-pressed={gridCols === 3}
                    >
                      <Grid3X3 className="w-4 h-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant={gridCols === 4 ? "secondary" : "ghost"}
                      size="icon"
                      onClick={() => setGridCols(4)}
                      aria-label="Show 4 per row"
                      aria-pressed={gridCols === 4}
                    >
                      <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  </div>

                  <label htmlFor="shop-sort" className="sr-only">Sort products</label>
                  <select
                    id="shop-sort"
                    value={selectedSort}
                    onChange={(e) => updateParam('sort', e.target.value === 'featured' ? null : e.target.value)}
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
                <ul className="flex flex-wrap gap-2 mb-6" aria-label="Active filters">
                  {activeChips.map(chip => (
                    <li key={chip.key} className="inline-flex items-center gap-1 pl-3 pr-1 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {chip.label}
                      <button
                        type="button"
                        onClick={() => updateParam(chip.key, null)}
                        className="p-1.5 rounded-full hover:bg-primary/20"
                        aria-label={`Remove filter ${chip.label}`}
                      >
                        <X className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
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
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto">
            <SheetHeader className="mb-6">
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription className="sr-only">Narrow down the products shown.</SheetDescription>
            </SheetHeader>
            <FilterPanel idPrefix="mobile" selected={selected} onSelect={updateParam} />
            <div className="mt-6 flex gap-2">
              <Button variant="outline" className="flex-1" onClick={clearAllFilters}>
                Clear All
              </Button>
              <Button className="flex-1" onClick={() => setIsFilterOpen(false)}>
                Show {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </main>

      <Footer />
    </>
  );
}
