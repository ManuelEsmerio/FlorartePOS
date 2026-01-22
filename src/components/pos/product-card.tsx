'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/lib/cart-provider';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <Card 
      className="overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer group rounded-2xl"
      onClick={() => addToCart(product)}
    >
      <CardContent className="p-0">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={product.imageHint}
          />
           <Badge variant="secondary" className="absolute top-2 right-2 text-sm bg-black/50 text-white border-transparent">{formatCurrency(product.price)}</Badge>
        </div>
        <div className="p-4 text-center">
          <h3 className="font-semibold truncate">{product.name}</h3>
          <p className="text-xs text-muted-foreground uppercase">{product.occasion || product.category}</p>
        </div>
      </CardContent>
    </Card>
  );
}
