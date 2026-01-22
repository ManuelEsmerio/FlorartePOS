'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useData } from '@/lib/data-provider';
import { useAuth } from '@/lib/auth-provider';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import Link from 'next/link';
import { TERMINAL_ID } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const denominations = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5];

export default function CashoutPage() {
  const { sales, addCashout } = useData();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [counts, setCounts] = useState<Record<number, number>>(
    denominations.reduce((acc, d) => ({...acc, [d]: 0}), {})
  );

  const salesToday = sales.filter(sale => {
    const saleDate = new Date(sale.date);
    const today = new Date();
    return saleDate.toDateString() === today.toDateString();
  });

  const summary = useMemo(() => {
    return salesToday.reduce(
      (acc, sale) => {
        acc.totalSales += sale.total;
        if (sale.paymentMethod === 'Efectivo') acc.totalCash += sale.total - (sale.change || 0);
        if (sale.paymentMethod === 'Tarjeta') acc.totalCard += sale.total;
        if (sale.paymentMethod === 'Transferencia') acc.totalTransfer += sale.total;
        return acc;
      },
      { totalSales: 0, totalCash: 0, totalCard: 0, totalTransfer: 0 }
    );
  }, [salesToday]);

  const physicalCount = useMemo(() => {
    return Object.entries(counts).reduce((sum, [denom, count]) => sum + parseFloat(denom) * count, 0);
  }, [counts]);

  const difference = useMemo(() => physicalCount - summary.totalCash, [physicalCount, summary.totalCash]);

  const handleCountChange = (denom: number, change: number) => {
    setCounts(prev => ({
      ...prev,
      [denom]: Math.max(0, (prev[denom] || 0) + change),
    }));
  };

  const handleFinalize = () => {
    if(!user || user.type !== 'staff') {
        toast({variant: 'destructive', title: 'Error', description: 'Usuario no autorizado.'})
        return;
    }
    addCashout({
      staffId: user.id,
      staffName: user.name,
      terminalId: TERMINAL_ID,
      ...summary,
      physicalCount,
      difference,
    });
    toast({ title: 'Corte de Caja Exitoso', description: 'El registro ha sido guardado.'});
    router.push('/pos');
  }

  return (
    <div className="dark bg-background text-foreground min-h-screen">
      <header className="flex h-20 items-center border-b px-6">
        <Link href="/pos" passHref>
          <Button variant="outline" size="lg"><ArrowLeft className="mr-2" /> Volver al POS</Button>
        </Link>
        <h1 className="ml-8 font-headline text-3xl">Corte de Caja</h1>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
        <Card>
          <CardHeader>
            <CardTitle>Resumen del Día</CardTitle>
            <CardDescription>Ventas realizadas en {TERMINAL_ID} hoy.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <div className="flex justify-between font-bold text-2xl">
              <span>Ventas Totales</span>
              <span>{formatCurrency(summary.totalSales)}</span>
            </div>
            <Separator/>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Efectivo esperado</span>
              <span>{formatCurrency(summary.totalCash)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tarjeta</span>
              <span>{formatCurrency(summary.totalCard)}</span>
            </div>
             <div className="flex justify-between">
              <span className="text-muted-foreground">Transferencia</span>
              <span>{formatCurrency(summary.totalTransfer)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conteo Físico de Efectivo</CardTitle>
            <CardDescription>Ingresa la cantidad de billetes y monedas en caja.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="max-h-64 overflow-y-auto pr-4 space-y-3">
            {denominations.map(denom => (
              <div key={denom} className="flex items-center justify-between">
                <Label className="w-24 text-lg">{formatCurrency(denom)}</Label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleCountChange(denom, -1)}><Minus/></Button>
                  <Input readOnly value={counts[denom]} className="h-10 w-20 text-center text-lg"/>
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleCountChange(denom, 1)}><Plus/></Button>
                </div>
                <span className="w-24 text-right">{formatCurrency(denom * counts[denom])}</span>
              </div>
            ))}
            </div>
            <Separator className="my-4"/>
             <div className="space-y-4 text-xl">
                 <div className="flex justify-between font-bold">
                    <span>Total Contado</span>
                    <span>{formatCurrency(physicalCount)}</span>
                 </div>
                 <div className={cn("flex justify-between font-bold", {
                     'text-destructive': difference !== 0,
                     'text-green-400': difference === 0
                 })}>
                    <span>Diferencia</span>
                    <span>{formatCurrency(difference)}</span>
                 </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="lg" className="w-full" onClick={handleFinalize}>Finalizar y Cerrar Caja</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
