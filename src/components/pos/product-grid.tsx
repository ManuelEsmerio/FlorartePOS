'use client';

import { useState } from 'react';
import { catalogItems } from '@/lib/mock-data';
import { ProductCard } from './product-card';
import { Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import type { CatalogProduct } from '@/lib/types';
import { CustomPriceModal } from './custom-price-modal';

interface ProductGridProps {
  activeCategory: string;
}

export function ProductGrid({ activeCategory }: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);

  const filteredProducts = catalogItems.filter(product => {
    const categoryMatch = activeCategory === 'Todos' || product.category === activeCategory;
    return categoryMatch;
  });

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
      <div className="p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 content-start">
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
