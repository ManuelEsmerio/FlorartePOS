'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-provider';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { useAuth } from '@/lib/auth-provider';
import { Pencil } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  return (
    <Card 
      className="overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer group"
      onClick={() => addToCart(product)}
    >
      <CardContent className="p-0">
        <div className="relative aspect-square w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={product.imageHint}
          />
           {user?.type === 'admin' && (
             <Button size="icon" variant="secondary" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8">
                <Pencil className="h-4 w-4"/>
                <span className="sr-only">Edit price</span>
             </Button>
           )}
        </div>
        <div className="p-4">
          <h3 className="truncate font-semibold">{product.name}</h3>
          <p className="text-lg font-bold text-primary">{formatCurrency(product.price)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
