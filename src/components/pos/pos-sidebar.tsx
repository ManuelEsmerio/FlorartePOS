'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/lib/cart-provider';
import { formatCurrency } from '@/lib/utils';
import { CartItem } from './cart-item';
import { ShoppingCart, FileText, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function PosSidebar() {
  const { items, subtotal, tax, total, itemCount } = useCart();
  const router = useRouter();

  const handlePay = () => {
    if (items.length > 0) {
      router.push('/pos/checkout');
    }
  }

  return (
    <aside className="flex h-full w-96 flex-col border-l bg-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-6 w-6" />
            <span>Ticket</span>
          </div>
          <span className="text-base font-medium text-muted-foreground">{itemCount} items</span>
        </CardTitle>
      </CardHeader>

      <ScrollArea className="flex-grow">
        <CardContent>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-16">
                <ShoppingCart className="h-16 w-16 mb-4" />
                <p className="font-semibold">Tu carrito está vacío</p>
                <p className="text-sm">Agrega productos del catálogo.</p>
            </div>
          ) : (
            <div className="divide-y">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </CardContent>
      </ScrollArea>
      
      {items.length > 0 && (
        <CardFooter className="flex-col !p-6 !pt-0">
            <Separator className="my-4" />
            <div className="w-full space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Impuestos (8%)</span>
                    <span>{formatCurrency(tax)}</span>
                </div>
                <Separator/>
                <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                </div>
            </div>
            <Separator className="my-4" />
            <div className="grid w-full grid-cols-2 gap-4">
                <Button variant="outline" size="lg">
                    <Save className="mr-2 h-4 w-4" />
                    Guardar
                </Button>
                <Button variant="outline" size="lg">
                    <FileText className="mr-2 h-4 w-4" />
                    Cotizar
                </Button>
            </div>
            <Button size="xl" className="mt-4 w-full" onClick={handlePay}>
              Pagar ahora
            </Button>
        </CardFooter>
      )}
    </aside>
  );
}
