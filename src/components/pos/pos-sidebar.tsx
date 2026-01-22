'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/lib/cart-provider';
import { formatCurrency } from '@/lib/utils';
import { CartItem } from './cart-item';
import { ShoppingCart } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function PosSidebar() {
  const { items, subtotal, tax, total, clearCart } = useCart();
  const router = useRouter();

  const handlePay = () => {
    if (items.length > 0) {
      router.push('/pos/checkout');
    }
  }

  const today = new Date();

  return (
    <aside className="w-[420px] border-l border-slate-200 flex flex-col bg-white shrink-0">
      <div className="p-6 border-b border-slate-100 flex justify-between items-end bg-neutral-bg/50">
        <div>
          <h3 className="text-3xl font-black tracking-tight text-charcoal">Ticket</h3>
          <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em] mt-1">
            REF: #2409 &bull; {today.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <button
          className="text-slate-400 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-colors"
          onClick={clearCart}
          disabled={items.length === 0}
          aria-label="Limpiar ticket"
        >
          <span className="material-symbols-outlined">delete_sweep</span>
        </button>
      </div>

      <ScrollArea className="flex-1 bg-neutral-bg/30 no-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full p-6">
            <ShoppingCart className="h-16 w-16 mb-4" />
            <p className="font-semibold text-charcoal">Tu ticket está vacío</p>
            <p className="text-sm">Agrega productos del catálogo.</p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </ScrollArea>
      
      <div className="p-6 bg-white border-t border-slate-200">
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-slate-500 text-sm font-semibold">
            <span>Subtotal</span>
            <span className="font-black text-charcoal">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-500 text-sm font-semibold">
            <span>IVA (16%)</span>
            <span className="font-black text-charcoal">{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between text-charcoal pt-4 border-t border-slate-100 items-baseline">
            <span className="uppercase text-lg font-black tracking-tight">Total</span>
            <span className="text-4xl font-black text-rose-deep tracking-tighter">{formatCurrency(total)}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-50 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest text-slate-500 border border-slate-200 shadow-sm">
            <span className="material-symbols-outlined text-lg">save</span>
            Guardar
          </button>
          <button className="flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-50 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest text-slate-500 border border-slate-200 shadow-sm">
            <span className="material-symbols-outlined text-lg">print</span>
            Cotizar
          </button>
        </div>
        <button
          className="w-full bg-pastel-rose text-white font-black py-5 rounded-[20px] text-2xl shadow-xl shadow-pastel-rose/30 hover:shadow-pastel-rose/50 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          onClick={handlePay}
          disabled={items.length === 0}
        >
          <span className="material-symbols-outlined text-3xl">shopping_cart_checkout</span>
          Pagar Ahora
        </button>
      </div>
    </aside>
  );
}
