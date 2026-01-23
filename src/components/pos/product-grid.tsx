'use client';

import { useState } from 'react';
import { catalogItems } from '@/lib/mock-data';
import { ProductCard } from './product-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { FilterPanel, type Filters } from './filter-panel';
import type { CatalogProduct } from '@/lib/types';
import { CustomPriceModal } from './custom-price-modal';

interface ProductGridProps {
  activeCategory: string;
}

const initialFilters: Filters = {
  selectedItems: [],
};

export function ProductGrid({ activeCategory }: ProductGridProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);

  const filteredProducts = catalogItems.filter(product => {
    const searchMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase());

    if (filters.selectedItems.length > 0) {
      return searchMatch && filters.selectedItems.includes(product.name);
    }
    
    const categoryMatch = activeCategory === 'Todos' || product.category === activeCategory;
    return searchMatch && categoryMatch;
  });

  const handleApplyFilters = (newFilters: Filters) => {
    setFilters(newFilters);
  };
  
  const handleProductClick = (product: CatalogProduct) => {
    setSelectedProduct(product);
  };

  return (
    <>
      <CustomPriceModal
        isOpen={!!selectedProduct}
        onOpenChange={(isOpen) => !isOpen && setSelectedProduct(null)}
        product={selectedProduct}
      />
      <FilterPanel
        isOpen={isFilterPanelOpen}
        onOpenChange={setIsFilterPanelOpen}
        onApply={handleApplyFilters}
        initialState={initialFilters}
      />
      <div className="p-6">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input
              className="w-full bg-card border rounded-2xl h-14 pl-14 pr-6 text-base focus:ring-4 focus:ring-primary/10 focus:border-primary/30 placeholder:text-muted-foreground transition-all shadow-modern"
              placeholder="Buscar productos, SKUs o arreglos [F1]"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button
            className="bg-card px-6 h-14 rounded-2xl border shadow-modern flex items-center gap-2 font-bold text-muted-foreground hover:bg-muted transition-colors"
            onClick={() => setIsFilterPanelOpen(true)}
          >
            <SlidersHorizontal className="text-xl" />
            Filtros
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 content-start">
          <Link href="/pos/assistant" passHref>
            <Card className="group relative flex flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-primary/50 bg-card hover:border-primary transition-all aspect-square gap-3 shadow-modern overflow-hidden cursor-pointer h-full">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="text-4xl text-primary font-bold" />
              </div>
              <div className="text-center">
                <p className="text-lg font-black tracking-tight">Asistente</p>
                <p className="text-[10px] text-primary font-black uppercase tracking-widest">[F3] Crear Arreglo</p>
              </div>
            </Card>
          </Link>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product)} />
          ))}
        </div>
      </div>
    </>
  );
}
