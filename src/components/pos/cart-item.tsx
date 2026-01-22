'use client';

import { useCart } from '@/lib/cart-provider';
import type { CartItem as CartItemType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Sparkles, Trash2 } from 'lucide-react';
import { motion, PanInfo } from 'framer-motion';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;
  const isCustom = 'isCustom' in product && product.isCustom;

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // If dragged more than 100px to the right, remove.
    if (info.offset.x > 100) {
      removeFromCart(item.id);
    }
  };
  
  // Stop drag from initiating on buttons
  const stopPropagation = (e: React.PointerEvent) => e.stopPropagation();

  return (
    // AnimatePresence will handle the exit animation
    <motion.div
        layout // Animates layout changes when items are added/removed
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ x: "110%", opacity: 0, height: 0, margin: 0, padding: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="relative"
    >
      {/* Background element shown during drag */}
      <div className="absolute inset-0 bg-destructive rounded-2xl flex items-center justify-start px-6 text-destructive-foreground">
          <Trash2 size={24} />
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ right: 0.2, left: 0 }}
        onDragEnd={handleDragEnd}
        className={cn(
            "relative flex items-center gap-4 bg-card p-4 rounded-2xl shadow-sm border group",
            isCustom && "border-l-4 border-l-accent",
            "cursor-grab active:cursor-grabbing"
        )}
      >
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
          <div className="flex items-center gap-3 bg-muted rounded-full px-2 py-1" onPointerDown={stopPropagation}>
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
      </motion.div>
    </motion.div>
  );
}
