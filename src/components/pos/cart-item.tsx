'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-provider';
import type { CartItem as CartItemType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Minus, Plus } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 py-3">
      <div className="relative h-16 w-16 flex-shrink-0">
        <Image
          src={item.product.imageUrl}
          alt={item.product.name}
          fill
          sizes="64px"
          className="object-cover rounded-lg"
          data-ai-hint={item.product.imageHint}
        />
      </div>
      <div className="flex-grow">
        <p className="font-semibold leading-tight">{item.product.name}</p>
        <p className="text-sm text-muted-foreground">
          {item.product.isCustom ? 'Arreglo Personalizado' : formatCurrency(item.product.price) + ' c/u'}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="font-bold w-4 text-center">{item.quantity}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="w-24 text-right font-bold text-lg">
        {formatCurrency(item.product.price * item.quantity)}
      </div>
    </div>
  );
}
