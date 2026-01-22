'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useData } from '@/lib/data-provider';
import { useAuth } from '@/lib/auth-provider';
import { formatCurrency, cn } from '@/lib/utils';
import { ArrowLeft, Minus, Plus, Wallet, CreditCard, Receipt, Banknote, Printer, Lock, PlusCircle } from 'lucide-react';
import { TERMINAL_ID } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';
import type { LucideIcon } from 'lucide-react';
import type { PettyCashItem } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PettyCashForm } from './petty-cash-form';

const denominations = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5];
const bills = denominations.filter(d => d >= 20);
const coins = denominations.filter(d => d < 20);

interface KpiCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

function KpiCard({ title, value, icon: Icon, color }: KpiCardProps) {
  return (
    <Card className="flex items-center p-4">
      <div className={cn("p-3 rounded-lg mr-4", color)}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-semibold uppercase">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </Card>
  );
}

function DenominationRow({ denom, count, onCountChange }: { denom: number, count: number, onCountChange: (denom: number, change: number) => void }) {
    return (
        <div className="flex items-center justify-between py-2 border-b">
            <Label className="w-24 text-lg font-semibold">{formatCurrency(denom)}</Label>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 no-print" onClick={() => onCountChange(denom, -1)}><Minus /></Button>
                <Input readOnly value={count} className="h-10 w-20 text-center text-lg font-bold" />
                <Button variant="outline" size="icon" className="h-8 w-8 no-print" onClick={() => onCountChange(denom, 1)}><Plus /></Button>
            </div>
            <span className="w-28 text-right font-semibold text-muted-foreground">{formatCurrency(denom * count)}</span>
        </div>
    );
}

export default function CashoutPage() {
  const { sales, addCashout } = useData();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [notes, setNotes] = useState('');
  const [counts, setCounts] = useState<Record<number, number>>(
    denominations.reduce((acc, d) => ({ ...acc, [d]: 0 }), {})
  );
  const [pettyCashItems, setPettyCashItems] = useState<PettyCashItem[]>([]);
  const [isPettyCashFormOpen, setIsPettyCashFormOpen] = useState(false);

  const salesToday = sales.filter(sale => new Date(sale.date).toDateString() === new Date().toDateString());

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
  
  const pettyCashExpenses = useMemo(() => {
    return pettyCashItems.reduce((sum, item) => sum + item.amount, 0);
  }, [pettyCashItems]);

  const expectedCash = summary.totalCash - pettyCashExpenses;

  const physicalCount = useMemo(() => {
    return Object.entries(counts).reduce((sum, [denom, count]) => sum + parseFloat(denom) * count, 0);
  }, [counts]);

  const difference = useMemo(() => physicalCount - expectedCash, [physicalCount, expectedCash]);

  const handleCountChange = (denom: number, change: number) => {
    setCounts(prev => ({
      ...prev,
      [denom]: Math.max(0, (prev[denom] || 0) + change),
    }));
  };
  
  const handleSavePettyCash = (item: PettyCashItem) => {
    setPettyCashItems(prev => [...prev, item]);
    toast({ title: 'Salida de Efectivo Guardada', description: `${formatCurrency(item.amount)} por "${item.concept}"` });
  };

  const handleFinalize = () => {
    if (!user || user.type !== 'staff') {
      toast({ variant: 'destructive', title: 'Error', description: 'Usuario no autorizado.' });
      return;
    }
    addCashout({
      staffId: user.id,
      staffName: user.name,
      terminalId: TERMINAL_ID,
      ...summary,
      pettyCashExpenses,
      pettyCashItems,
      physicalCount,
      difference,
      notes,
    });
    toast({ title: 'Corte de Caja Exitoso', description: 'El registro ha sido guardado.' });
    router.push('/pos');
  };
  
  const now = new Date();

  return (
    <>
      <PettyCashForm 
        isOpen={isPettyCashFormOpen}
        onOpenChange={setIsPettyCashFormOpen}
        onSave={handleSavePettyCash}
      />
      <div className="bg-muted/30 min-h-screen">
        <ScrollArea className="h-screen printable">
          <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-8">
              <div className="flex justify-between items-center mb-2">
                  <div className='no-print'>
                      <Button variant="outline" onClick={() => router.push('/pos')} className="mb-4"><ArrowLeft className="mr-2"/>Volver al POS</Button>
                  </div>
                  <div>
                      <h1 className="font-display text-4xl">Corte de Caja Premium</h1>
                      <p className="text-muted-foreground">
                          CIERRE DE TURNO • {now.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()} - {now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                  </div>
                  <Button variant="outline" onClick={() => window.print()} className="no-print"><Printer className="mr-2"/>Vista Previa de Impresión</Button>
              </div>
            </header>

            <div className="grid grid-cols-4 gap-6 mb-6">
              <KpiCard title="Total Ventas" value={formatCurrency(summary.totalSales)} icon={Wallet} color="bg-blue-500" />
              <KpiCard title="Tarjetas" value={formatCurrency(summary.totalCard)} icon={CreditCard} color="bg-orange-500" />
              <KpiCard title="Gastos Caja" value={formatCurrency(pettyCashExpenses)} icon={Receipt} color="bg-red-500" />
              <KpiCard title="Efectivo Esperado" value={formatCurrency(expectedCash)} icon={Banknote} color="bg-green-500" />
            </div>

            <main className="grid grid-cols-3 gap-6 items-start">
              <div className="col-span-3 lg:col-span-2 space-y-6">
                  <Card>
                      <CardHeader>
                          <CardTitle>Conteo Físico de Caja</CardTitle>
                      </CardHeader>
                      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                          <div>
                              <h3 className="font-semibold text-muted-foreground mb-2">Billetes</h3>
                              {bills.map(denom => <DenominationRow key={denom} denom={denom} count={counts[denom]} onCountChange={handleCountChange} />)}
                          </div>
                          <div>
                              <h3 className="font-semibold text-muted-foreground mb-2">Monedas y Otros</h3>
                              {coins.map(denom => <DenominationRow key={denom} denom={denom} count={counts[denom]} onCountChange={handleCountChange} />)}
                          </div>
                      </CardContent>
                      <CardHeader>
                          <div className="flex justify-end items-baseline gap-4">
                            <CardTitle>Total Efectivo Contado</CardTitle>
                            <p className="text-3xl font-bold text-primary">{formatCurrency(physicalCount)}</p>
                          </div>
                      </CardHeader>
                  </Card>
                  <Card>
                      <CardHeader className="flex flex-row justify-between items-center">
                          <CardTitle>Salidas de Efectivo / Caja Chica</CardTitle>
                          <Button variant="outline" size="sm" onClick={() => setIsPettyCashFormOpen(true)} className="no-print"><PlusCircle className="mr-2 h-4 w-4"/>Nueva Salida</Button>
                      </CardHeader>
                      <CardContent>
                          <Table>
                              <TableHeader>
                                  <TableRow>
                                      <TableHead>Categoría</TableHead>
                                      <TableHead>Concepto</TableHead>
                                      <TableHead>Autorizado por</TableHead>
                                      <TableHead className="text-right">Monto</TableHead>
                                  </TableRow>
                              </TableHeader>
                              <TableBody>
                                  {pettyCashItems.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                                            No hay salidas de efectivo registradas en este turno.
                                        </TableCell>
                                    </TableRow>
                                  ) : (
                                    pettyCashItems.map(item => (
                                      <TableRow key={item.id}>
                                        <TableCell><Badge variant="secondary">{item.category}</Badge></TableCell>
                                        <TableCell>{item.concept}</TableCell>
                                        <TableCell>{item.authorizedBy}</TableCell>
                                        <TableCell className="text-right font-medium">{formatCurrency(item.amount)}</TableCell>
                                      </TableRow>
                                    ))
                                  )}
                              </TableBody>
                          </Table>
                      </CardContent>
                  </Card>
              </div>
              
              <div className="col-span-3 lg:col-span-1 space-y-6">
                  <Card>
                      <CardHeader><CardTitle>Reconciliación</CardTitle></CardHeader>
                      <CardContent className="space-y-4">
                          <div className="flex justify-between">
                              <span className="font-medium text-muted-foreground">Esperado en Caja</span>
                              <span className="font-bold">{formatCurrency(expectedCash)}</span>
                          </div>
                          <div className="flex justify-between">
                              <span className="font-medium text-muted-foreground">Contado Real</span>
                              <span className="font-bold">{formatCurrency(physicalCount)}</span>
                          </div>
                          <div className="text-center p-4 rounded-lg mt-4 bg-muted">
                              <p className="text-sm font-semibold text-muted-foreground">Diferencia</p>
                              <Badge variant={difference === 0 ? 'default' : 'destructive'} className={cn('text-lg', difference === 0 ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : '')}>
                                  {difference > 0 ? '+' : ''}{formatCurrency(difference)}
                              </Badge>
                          </div>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardHeader><CardTitle>Notas de Cierre</CardTitle></CardHeader>
                      <CardContent>
                          <Textarea 
                              placeholder="Escribe observaciones del turno, problemas con pedidos o detalles de caja chica..."
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              rows={5}
                          />
                      </CardContent>
                  </Card>
              </div>
            </main>

            <footer className="mt-8 text-center no-print">
              <Button size="lg" className="h-14 text-xl" onClick={handleFinalize}>
                  <Lock className="mr-2"/>
                  Finalizar y Cerrar Caja
              </Button>
              <p className="text-xs text-muted-foreground mt-2 max-w-md mx-auto">
                  Al cerrar la caja se imprimirá el reporte final y se sincronizarán los datos con la nube. Esta acción no puede deshacerse una vez confirmada.
              </p>
            </footer>
          </div>
        </ScrollArea>
      </div>
    </>
  );
}
