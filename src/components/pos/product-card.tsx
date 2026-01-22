'use client';

import { useCart } from '@/lib/cart-provider';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div 
      className="product-card group relative bg-white rounded-[20px] overflow-hidden aspect-square transition-all hover:-translate-y-1 hover:shadow-card-hover shadow-modern cursor-pointer border border-slate-200"
      onClick={() => addToCart(product)}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110" 
        style={{ backgroundImage: `url(${product.imageUrl})` }}
        data-ai-hint={product.imageHint}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-80"></div>
      
      <div className="absolute top-3 right-3">
        <div className="bg-white/80 backdrop-blur-sm border border-white/50 text-charcoal font-black px-4 py-1.5 rounded-full text-xs shadow-sm">
          {formatCurrency(product.price)}
        </div>
      </div>
      
      <div className="absolute bottom-4 left-4 text-left">
        <p className="text-white font-bold text-lg leading-tight">{product.name}</p>
        <p className="text-white/80 text-[10px] font-medium uppercase tracking-wider">{product.occasion || product.category}</p>
      </div>
    </div>
  );
}
