'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-provider';
import { useData } from '@/lib/data-provider';
import { useAuth } from '@/lib/auth-provider';
import { formatCurrency, cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { TERMINAL_ID } from '@/lib/constants';
import type { Sale } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { ArrowLeft, CheckCircle, CreditCard, Landmark, Minus, Plus, Banknote, User, Truck } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type PaymentMethod = 'Efectivo' | 'Tarjeta' | 'Transferencia';

export default function CheckoutPage() {
  const { items, subtotal, tax, total, clearCart, deliveryFee } = useCart();
  const { addSale } = useData();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Efectivo');
  const [cashReceived, setCashReceived] = useState('');
  const [isSaleComplete, setIsSaleComplete] = useState(false);
  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  const change = useMemo(() => {
    const received = parseFloat(cashReceived) || 0;
    if (received >= total) {
      return received - total;
    }
    return 0;
  }, [cashReceived, total]);
  
  const cashReceivedNumber = useMemo(() => parseFloat(cashReceived) || 0, [cashReceived]);

  const handleNumpadInput = (digit: string) => {
      if (digit === '.' && cashReceived.includes('.')) return;
      setCashReceived(cashReceived + digit);
  };
  const handleNumpadDelete = () => setCashReceived(cashReceived.slice(0, -1));

  const quickCashValues = [20, 50, 100, 200, 500, 1000];

  const handleCompleteSale = () => {
    if (items.length === 0) {
      toast({ variant: 'destructive', title: 'Error', description: 'El ticket está vacío.' });
      return;
    }
    if (!user || user.type !== 'staff') {
      toast({ variant: 'destructive', title: 'Error', description: 'Usuario no válido para completar la venta.' });
      return;
    }
    if (paymentMethod === 'Efectivo' && cashReceivedNumber < total) {
        toast({ variant: 'destructive', title: 'Monto insuficiente', description: 'El efectivo recibido es menor que el total.' });
        return;
    }

    const sale = addSale({
      items,
      subtotal,
      tax,
      total,
      deliveryFee: deliveryFee > 0 ? deliveryFee : undefined,
      paymentMethod,
      cashReceived: paymentMethod === 'Efectivo' ? cashReceivedNumber : undefined,
      change: paymentMethod === 'Efectivo' ? change : undefined,
      staffId: user.id,
      staffName: user.name,
      terminalId: TERMINAL_ID,
    });
    setCompletedSale(sale);
    setIsSaleComplete(true);
    clearCart();
  };

  if (isSaleComplete && completedSale) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-background p-8">
        <div className="w-full max-w-md text-center bg-card p-8 rounded-2xl shadow-xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                <CheckCircle className="text-4xl text-green-500" />
            </div>
            <h2 className="mt-4 font-display text-3xl">Venta Completada</h2>
            <p className="mt-2 text-muted-foreground">Folio de ticket: <span className="font-mono font-semibold text-foreground">{completedSale.folio}</span></p>
            <p className="text-5xl font-bold my-4">{formatCurrency(completedSale.total)}</p>
            {completedSale.paymentMethod === 'Efectivo' && (
                <div className="text-xl bg-muted rounded-lg p-3">
                    <p>Cambio: <span className="font-bold">{formatCurrency(completedSale.change || 0)}</span></p>
                </div>
            )}
            <Separator className="my-6"/>
            <div className="flex justify-center gap-4">
                <Button variant="outline" size="lg">Imprimir Recibo</Button>
                <Button size="lg" className="w-full" onClick={() => router.push('/pos')}>Nueva Venta</Button>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col transition-colors duration-300">
      <header className="p-6 flex items-center justify-between max-w-[1600px] mx-auto w-full shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/pos/logistics" passHref>
            <Button variant="outline" className="flex items-center gap-2 px-5 py-3 bg-card rounded-2xl shadow-sm hover:shadow-md transition-all font-medium h-auto">
              <ArrowLeft className="text-primary"/>
              <span>Volver</span>
            </Button>
          </Link>
          <h1 className="text-4xl font-display ml-4">Checkout</h1>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{TERMINAL_ID}</p>
            <p className="font-medium">{user?.name}</p>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-6 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch overflow-hidden">
        <section className="lg:col-span-5 bg-card rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none p-8 flex flex-col overflow-hidden">
          <h2 className="text-2xl font-display mb-8 shrink-0">Resumen del Pedido</h2>
          <ScrollArea className="flex-1 -mx-8">
            <div className="space-y-6 px-8">
              {items.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-background border">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                       <span className="material-symbols-outlined text-3xl">local_florist</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{item.product.name}</h3>
                      <p className="text-muted-foreground">{item.quantity} x {formatCurrency(item.product.price)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xl">{formatCurrency(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
              <Link href="/pos" className="flex flex-col justify-between" passHref>
                  <div className="border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer">
                      <Plus className="text-4xl mb-2" />
                      <p className="font-medium">Agregar más productos</p>
                  </div>
              </Link>
            </div>
          </ScrollArea>
          <div className="mt-8 pt-8 border-t space-y-4 shrink-0">
            <div className="flex justify-between text-muted-foreground text-lg">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">{formatCurrency(subtotal)}</span>
            </div>
             {deliveryFee > 0 && (
                <div className="flex justify-between text-muted-foreground text-lg">
                    <span>Envío</span>
                    <span className="font-medium text-foreground">{formatCurrency(deliveryFee)}</span>
                </div>
            )}
            <div className="flex justify-between text-muted-foreground text-lg">
              <span>Impuestos (16%)</span>
              <span className="font-medium text-foreground">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between items-end pt-4">
              <span className="text-2xl font-display">Total a Pagar</span>
              <span className="text-4xl font-bold">{formatCurrency(total)}</span>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-card rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none p-8">
          <h2 className="text-2xl font-display mb-8">Método de Pago</h2>
          <div className="grid grid-cols-3 gap-4 mb-10">
          <Button
              onClick={() => setPaymentMethod('Efectivo')}
              variant={paymentMethod === 'Efectivo' ? 'default' : 'outline'}
              className={cn(
                'flex flex-col items-center gap-3 p-6 h-auto rounded-2xl text-base transition-all',
                paymentMethod === 'Efectivo'
                  ? 'shadow-lg shadow-primary/20'
                  : 'text-muted-foreground'
              )}
            >
              <Banknote />
              <span className="font-bold uppercase tracking-wide text-sm">
                Efectivo
              </span>
            </Button>
            <Button
              onClick={() => setPaymentMethod('Tarjeta')}
              variant={paymentMethod === 'Tarjeta' ? 'default' : 'outline'}
              className={cn(
                'flex flex-col items-center gap-3 p-6 h-auto rounded-2xl text-base transition-all',
                paymentMethod === 'Tarjeta'
                  ? 'shadow-lg shadow-primary/20'
                  : 'text-muted-foreground'
              )}
            >
              <CreditCard />
              <span className="font-bold uppercase tracking-wide text-sm">
                Tarjeta
              </span>
            </Button>
            <Button
              onClick={() => setPaymentMethod('Transferencia')}
              variant={paymentMethod === 'Transferencia' ? 'default' : 'outline'}
              className={cn(
                'flex flex-col items-center gap-3 p-6 h-auto rounded-2xl text-base transition-all',
                paymentMethod === 'Transferencia'
                  ? 'shadow-lg shadow-primary/20'
                  : 'text-muted-foreground'
              )}
            >
              <Landmark />
              <span className="font-bold uppercase tracking-wide text-sm">
                Transf.
              </span>
            </Button>
          </div>
          
          {paymentMethod === 'Efectivo' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Monto Recibido</p>
                  <div className="text-5xl font-bold tracking-tight">{formatCurrency(cashReceivedNumber)}</div>
                </div>
                <div className="p-6 bg-secondary/10 dark:bg-secondary/5 border border-secondary/20 rounded-2xl">
                  <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Cambio a entregar</p>
                  <div className="text-4xl font-bold text-secondary">{formatCurrency(change)}</div>
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Acceso Rápido Billetes</p>
                  <div className="grid grid-cols-3 gap-3">
                    {quickCashValues.map(val => (
                        <Button key={val} variant="outline" className="h-auto py-4" onClick={() => setCashReceived(val.toString())}>{formatCurrency(val)}</Button>
                    ))}
                    <Button variant="secondary" className="col-span-3 py-4 h-auto uppercase text-xs tracking-wide" onClick={() => setCashReceived(total.toFixed(2))}>Monto Exacto</Button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(digit => (
                    <Button key={digit} onClick={() => handleNumpadInput(digit)} variant="outline" className="numpad-btn h-24 rounded-2xl text-3xl font-bold flex items-center justify-center transition-all">
                        {digit}
                    </Button>
                ))}
                <Button onClick={handleNumpadDelete} variant="outline" className="numpad-btn h-24 rounded-2xl text-muted-foreground flex items-center justify-center transition-all">
                    <Minus className="text-3xl" />
                </Button>
                <Button onClick={() => handleNumpadInput('0')} variant="outline" className="numpad-btn h-24 rounded-2xl text-3xl font-bold flex items-center justify-center transition-all">0</Button>
                <Button onClick={() => handleNumpadInput('.')} variant="outline" className="numpad-btn h-24 rounded-2xl text-muted-foreground text-3xl font-bold flex items-center justify-center transition-all">.</Button>
              </div>
            </div>
          )}

          {(paymentMethod === 'Tarjeta' || paymentMethod === 'Transferencia') && (
            <div className="text-center p-10 bg-accent rounded-2xl">
                <p className="text-muted-foreground mb-4 text-lg">
                    {paymentMethod === 'Tarjeta' ? 'Procesar pago con terminal bancaria.' : 'Confirma que la transferencia ha sido recibida.'}
                </p>
                <div className="text-6xl font-bold">{formatCurrency(total)}</div>
            </div>
          )}

          <Button onClick={handleCompleteSale} className="w-full mt-12 py-8 rounded-2xl text-2xl font-bold shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-4 h-auto">
            <span>Completar Venta</span>
            <CheckCircle className="text-3xl"/>
          </Button>
        </section>
      </main>
      
      <footer className="fixed bottom-0 left-0 right-0 p-4 px-10 flex justify-between items-center text-muted-foreground text-xs bg-card/80 backdrop-blur-md border-t">
        <div className="flex gap-6">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Terminal Online</span>
          <span className="flex items-center gap-1"><User size={14} /> Cajero: {user?.name}</span>
        </div>
        <div>
            ID Transacción: #{completedSale?.folio || 'PENDIENTE'}
        </div>
      </footer>
    </div>
  );
}
