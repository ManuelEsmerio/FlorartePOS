'use client';

import { useCart } from '@/lib/cart-provider';
import type { CartItem as CartItemType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity } = useCart();
  const { product, quantity } = item;

  return (
    <div className={cn(
        "flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-200 group transition-all",
        product.isCustom && "border-l-4 border-l-dusty-rose"
    )}>
      {product.isCustom ? (
        <div className="h-16 w-16 rounded-xl bg-dusty-rose/10 flex items-center justify-center flex-shrink-0 text-dusty-rose">
          <span className="material-symbols-outlined font-bold">auto_awesome</span>
        </div>
      ) : (
        <div
            className="h-16 w-16 rounded-xl bg-cover bg-center flex-shrink-0"
            style={{ backgroundImage: `url(${product.imageUrl})` }}
            data-ai-hint={product.imageHint}
        ></div>
      )}
      
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-charcoal truncate">{product.name}</p>
        {product.isCustom ? (
             <p className="text-[10px] text-slate-400 font-medium">{product.notes || 'Arreglo personalizado'}</p>
        ): (
            <p className="text-xs text-rose-deep font-bold">{formatCurrency(product.price)} c/u</p>
        )}
      </div>

      {!product.isCustom && (
        <div className="flex items-center gap-3 bg-neutral-bg rounded-full px-2 py-1">
            <button 
                className="w-6 h-6 rounded-full flex items-center justify-center bg-white border border-slate-200 text-sm shadow-sm hover:text-rose-deep"
                onClick={() => updateQuantity(item.id, quantity - 1)}
            >-</button>
            <span className="font-black text-sm w-4 text-center">{quantity}</span>
            <button 
                className="w-6 h-6 rounded-full flex items-center justify-center bg-white border border-slate-200 text-sm shadow-sm hover:text-rose-deep"
                onClick={() => updateQuantity(item.id, quantity + 1)}
            >+</button>
        </div>
      )}
      
      <div className="text-right">
        <p className="font-black text-charcoal text-sm">{formatCurrency(product.price * quantity)}</p>
      </div>
    </div>
  );
}
