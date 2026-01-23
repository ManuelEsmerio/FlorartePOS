'use client';

import type { CatalogProduct } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: CatalogProduct;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div 
      className="product-card group relative rounded-[20px] overflow-hidden aspect-square transition-all hover:-translate-y-1 hover:shadow-card-hover shadow-modern cursor-pointer border"
      onClick={onClick}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110" 
        style={{ backgroundImage: `url(${product.imageUrl})` }}
        data-ai-hint={product.imageHint}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      
      <div className="absolute bottom-4 left-4 text-left">
        <p className="text-white font-bold text-lg leading-tight">{product.name}</p>
        <p className="text-white/80 text-[10px] font-medium uppercase tracking-wider">{product.category}</p>
      </div>
    </div>
  );
}
