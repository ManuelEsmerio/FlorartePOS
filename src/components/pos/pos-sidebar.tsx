'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/lib/cart-provider';
import { formatCurrency } from '@/lib/utils';
import { CartItem } from './cart-item';
import { ShoppingCart, Trash2, Save, Printer, CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function PosSidebar() {
  const { items, subtotal, tax, total, itemCount, clearCart } = useCart();
  const router = useRouter();

  const handlePay = () => {
    if (items.length > 0) {
      router.push('/pos/checkout');
    }
  }

  const today = new Date();

  return (
    <aside className="flex h-full w-[420px] flex-col border-l bg-card">
        <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-2xl font-bold">Ticket</h2>
                <p className="text-sm text-muted-foreground">REF: #2409 &bull; {today.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={clearCart} disabled={items.length === 0}>
                <Trash2 className="h-5 w-5 text-muted-foreground"/>
              </Button>
            </div>
        </div>

      <ScrollArea className="flex-grow px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full">
                <ShoppingCart className="h-16 w-16 mb-4" />
                <p className="font-semibold">Tu ticket está vacío</p>
                <p className="text-sm">Agrega productos del catálogo.</p>
            </div>
          ) : (
            <div className="divide-y">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
      </ScrollArea>
      
      {items.length > 0 && (
        <div className="p-6 border-t bg-card mt-auto">
            <div className="w-full space-y-2 text-md">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">IVA (16%)</span>
                    <span>{formatCurrency(tax)}</span>
                </div>
                <Separator className="my-2"/>
                <div className="flex justify-between text-2xl font-bold items-center">
                    <span className="font-headline">TOTAL</span>
                    <span className="text-3xl text-primary">{formatCurrency(total)}</span>
                </div>
            </div>
            <div className="mt-4 grid w-full grid-cols-2 gap-4">
                <Button variant="secondary" size="lg">
                    <Save className="mr-2 h-4 w-4" />
                    Guardar
                </Button>
                <Button variant="secondary" size="lg">
                    <Printer className="mr-2 h-4 w-4" />
                    Cotizar
                </Button>
            </div>
            <Button size="xl" className="mt-4 w-full uppercase" onClick={handlePay}>
              <CreditCard className="mr-3 h-5 w-5"/>
              Pagar ahora
            </Button>
        </div>
      )}
    </aside>
  );
}
