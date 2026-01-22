'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCart } from '@/lib/cart-provider';
import { useData } from '@/lib/data-provider';
import { useAuth } from '@/lib/auth-provider';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft, CreditCard, Landmark, CircleDollarSign, CheckCircle, Smartphone } from 'lucide-react';
import { PinPad } from '@/components/auth/pin-pad';
import { useToast } from '@/hooks/use-toast';
import { TERMINAL_ID } from '@/lib/constants';
import type { Sale } from '@/lib/types';

type PaymentMethod = 'Efectivo' | 'Tarjeta' | 'Transferencia' | 'Mixto';

export default function CheckoutPage() {
  const { items, subtotal, tax, total, clearCart } = useCart();
  const { addSale } = useData();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Efectivo');
  const [cashReceived, setCashReceived] = useState('');
  const [isSaleComplete, setIsSaleComplete] = useState(false);
  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  const change = useMemo(() => {
    const received = parseFloat(cashReceived);
    if (!isNaN(received) && received >= total) {
      return received - total;
    }
    return 0;
  }, [cashReceived, total]);

  const handleCashInput = (digit: string) => setCashReceived(cashReceived + digit);
  const handleCashDelete = () => setCashReceived(cashReceived.slice(0, -1));

  const quickCashValues = [total, 20, 50, 100, 200, 500, 1000].filter((v, i, a) => a.indexOf(v) === i).sort((a,b) => a-b);


  const handleCompleteSale = () => {
    if (!user || user.type !== 'staff') {
        toast({variant: 'destructive', title: 'Error', description: 'Usuario no válido para completar la venta.'})
        return;
    }
    const sale = addSale({
      items,
      subtotal,
      tax,
      total,
      paymentMethod,
      cashReceived: paymentMethod === 'Efectivo' ? parseFloat(cashReceived) : undefined,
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
        <Card className="w-full max-w-md text-center">
            <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <CardTitle className="mt-4 font-headline text-2xl">Venta Completada</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">Folio de ticket: <span className="font-mono font-semibold text-foreground">{completedSale.folio}</span></p>
                <p className="text-4xl font-bold">{formatCurrency(completedSale.total)}</p>
                {completedSale.paymentMethod === 'Efectivo' && (
                    <div className="text-lg">
                        <p>Cambio: <span className="font-bold text-primary">{formatCurrency(completedSale.change || 0)}</span></p>
                    </div>
                )}
                <Separator/>
                <div className="flex justify-center gap-2">
                    <Button variant="outline">Imprimir Recibo</Button>
                    <Button variant="outline"><Smartphone className="mr-2 h-4 w-4"/>Enviar por WhatsApp</Button>
                </div>
                <Button size="lg" className="w-full" onClick={() => router.push('/pos')}>Nueva Venta</Button>
            </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex h-20 items-center border-b px-6">
        <Link href="/pos" passHref>
          <Button variant="outline" size="lg"><ArrowLeft className="mr-2 h-5 w-5" /> Volver</Button>
        </Link>
        <h1 className="ml-8 font-headline text-3xl">Checkout</h1>
      </header>

      <main className="grid flex-1 grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col p-8">
          <Card className="flex-grow">
            <CardHeader>
              <CardTitle>Resumen del Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.quantity} x {item.product.name}</span>
                    <span>{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="space-y-2 text-lg">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                <div className="flex justify-between"><span>Impuestos</span><span>{formatCurrency(tax)}</span></div>
                <div className="flex justify-between font-bold text-2xl"><span className="font-headline">Total</span><span>{formatCurrency(total)}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col bg-secondary/30 p-8">
            <Card className="flex-grow">
                <CardHeader>
                    <CardTitle>Método de Pago</CardTitle>
                </CardHeader>
                <CardContent>
                    <Tabs value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as PaymentMethod)} className="w-full">
                        <TabsList className="grid w-full grid-cols-3 h-16">
                            <TabsTrigger value="Efectivo" className="h-full text-base"><CircleDollarSign className="mr-2"/>Efectivo</TabsTrigger>
                            <TabsTrigger value="Tarjeta" className="h-full text-base"><CreditCard className="mr-2"/>Tarjeta</TabsTrigger>
                            <TabsTrigger value="Transferencia" className="h-full text-base"><Landmark className="mr-2"/>Transf.</TabsTrigger>
                        </TabsList>
                        <TabsContent value="Efectivo" className="mt-6">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="cash-received" className="text-lg">Recibido</Label>
                                        <Input id="cash-received" readOnly value={formatCurrency(parseFloat(cashReceived) || 0)} className="h-16 text-center text-4xl font-bold"/>
                                    </div>
                                    <div>
                                        <Label className="text-lg">Cambio</Label>
                                        <div className="flex h-16 items-center justify-center rounded-md border bg-background text-4xl font-bold text-primary">{formatCurrency(change)}</div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        {quickCashValues.map(val => (
                                             <Button key={val} variant="outline" onClick={() => setCashReceived(val.toString())}>
                                                {val === total ? 'Exacto' : formatCurrency(val)}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                                <PinPad onInput={handleCashInput} onDelete={handleCashDelete} onEnter={()=>{}} showEnter={false} />
                            </div>
                        </TabsContent>
                        <TabsContent value="Tarjeta" className="mt-6 text-center">
                            <p className="text-muted-foreground mb-4">Procesar pago con terminal bancaria.</p>
                            <Button size="xl" onClick={handleCompleteSale}>Procesar Pago con Tarjeta</Button>
                        </TabsContent>
                        <TabsContent value="Transferencia" className="mt-6 text-center">
                             <p className="text-muted-foreground mb-4">Confirma que la transferencia ha sido recibida.</p>
                             <Button size="xl" onClick={handleCompleteSale}>Confirmar Transferencia</Button>
                        </TabsContent>
                    </Tabs>
                    {paymentMethod === 'Efectivo' && (
                        <Button size="xl" className="mt-8 w-full" onClick={handleCompleteSale} disabled={parseFloat(cashReceived) < total}>Completar Venta</Button>
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
