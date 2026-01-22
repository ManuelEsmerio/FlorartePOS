'use client';

import { useCart } from '@/lib/cart-provider';
import type { CartItem as CartItemType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity } = useCart();
  const { product, quantity } = item;
  const isCustom = 'isCustom' in product && product.isCustom;

  return (
    <div className={cn(
        "flex items-center gap-4 bg-card p-4 rounded-2xl shadow-sm border group transition-all",
        isCustom && "border-l-4 border-l-accent"
    )}>
      {isCustom ? (
        <div className="h-16 w-16 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent-foreground">
          <Sparkles className="text-primary" />
        </div>
      ) : (
        <div
            className="h-16 w-16 rounded-xl bg-cover bg-center flex-shrink-0"
            style={{ backgroundImage: `url(${product.imageUrl})` }}
            data-ai-hint={product.imageHint}
        ></div>
      )}
      
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm truncate">{product.name}</p>
        {isCustom ? (
             <p className="text-xs text-muted-foreground font-medium">{(product as any).notes || 'Arreglo personalizado'}</p>
        ): (
            <p className="text-xs text-primary font-bold">{formatCurrency(product.price)} c/u</p>
        )}
      </div>

      {!isCustom && (
        <div className="flex items-center gap-3 bg-muted rounded-full px-2 py-1">
            <button 
                className="w-6 h-6 rounded-full flex items-center justify-center bg-background border text-sm shadow-sm hover:text-primary"
                onClick={() => updateQuantity(item.id, quantity - 1)}
            >-</button>
            <span className="font-black text-sm w-4 text-center">{quantity}</span>
            <button 
                className="w-6 h-6 rounded-full flex items-center justify-center bg-background border text-sm shadow-sm hover:text-primary"
                onClick={() => updateQuantity(item.id, quantity + 1)}
            >+</button>
        </div>
      )}
      
      <div className="text-right">
        <p className="font-black text-sm">{formatCurrency(product.price * quantity)}</p>
      </div>
    </div>
  );
}
