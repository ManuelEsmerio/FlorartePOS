'use client';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/lib/cart-provider';
import { formatCurrency } from '@/lib/utils';
import { CartItem } from './cart-item';
import { ShoppingCart, Trash2, Save, FileText, ShoppingCartIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';

export function PosSidebar() {
  const { items, subtotal, tax, total, clearCart } = useCart();
  const router = useRouter();

  const handlePay = () => {
    if (items.length > 0) {
      router.push('/pos/logistics');
    }
  }

  const today = new Date();

  return (
    <aside className="w-full lg:w-[400px] xl:w-[450px] border-l flex flex-col bg-card shrink-0">
      <div className="p-6 border-b flex justify-between items-end bg-muted/30">
        <div>
          <h3 className="text-3xl font-black tracking-tight">Ticket</h3>
          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em]">
            REF: #2409 &bull; {today.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={clearCart}
          disabled={items.length === 0}
          aria-label="Limpiar ticket"
        >
          <Trash2 />
        </Button>
      </div>

      <ScrollArea className="flex-1 bg-background/50 no-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full p-6">
            <ShoppingCart className="h-16 w-16 mb-4" />
            <p className="font-semibold text-foreground">Tu ticket está vacío</p>
            <p className="text-sm">Agrega productos del catálogo.</p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </ScrollArea>
      
      <div className="p-6 bg-card border-t">
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-muted-foreground text-sm font-semibold">
            <span>Subtotal</span>
            <span className="font-black text-foreground">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground text-sm font-semibold">
            <span>IVA (16%)</span>
            <span className="font-black text-foreground">{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between items-baseline pt-4 border-t">
            <span className="uppercase text-lg font-black tracking-tight">Total</span>
            <span className="text-4xl font-black text-primary tracking-tighter">{formatCurrency(total)}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Button variant="outline" className="font-black text-[10px] uppercase tracking-widest text-muted-foreground" disabled>
            <Save size={16} className="mr-2"/>
            Guardar
          </Button>
          <Button variant="outline" className="font-black text-[10px] uppercase tracking-widest text-muted-foreground" disabled>
            <FileText size={16} className="mr-2"/>
            Cotizar
          </Button>
        </div>
        <Button
          size="xl"
          className="w-full font-black text-2xl shadow-xl shadow-primary/30"
          onClick={handlePay}
          disabled={items.length === 0}
        >
          <ShoppingCartIcon size={28} className="mr-3"/>
          Pagar Ahora
        </Button>
      </div>
    </aside>
  );
}
