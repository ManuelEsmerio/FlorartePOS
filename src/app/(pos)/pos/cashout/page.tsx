'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useData } from '@/lib/data-provider';
import { useAuth } from '@/lib/auth-provider';
import { formatCurrency, cn } from '@/lib/utils';
import { TERMINAL_ID } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';
import type { LucideIcon } from 'lucide-react';
import type { PettyCashItem, CashoutRecord } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PettyCashForm } from './petty-cash-form';
import { Clock, Printer, Wallet, CreditCard, Receipt, Banknote, Minus, Plus, CheckCircle, Lock, PlusCircle, AlertTriangle, ArrowLeft, Trash2, LoaderCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import useLocalStorage from '@/hooks/use-local-storage';
import { QuantityModal } from '@/components/pos/quantity-modal';


const denominations = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5];
const bills = denominations.filter(d => d >= 20);
const coins = denominations.filter(d => d < 20);
const quickNotes = ["TODO EN ORDEN", "FALTÓ CAMBIO", "ERROR EN TARJETA", "DIFERENCIA MENOR"];

interface KpiCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
}

function KpiCard({ title, value, icon: Icon }: KpiCardProps) {
  return (
    <div className="bg-card p-7 rounded-card shadow-sm border flex items-center gap-5">
      <div className={cn("size-14 rounded-full flex items-center justify-center text-3xl bg-accent text-accent-foreground")}>
        <Icon />
      </div>
      <div>
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

interface DenominationRowProps {
    denom: number;
    count: number;
    onIncrement: (denom: number, change: number) => void;
    onCountClick: (denom: number) => void;
}

function DenominationRow({ denom, count, onIncrement, onCountClick }: DenominationRowProps) {
    return (
        <div className="flex items-center justify-between group">
            <span className="text-xl font-bold w-24">{denom >=1 ? formatCurrency(denom) : `${denom*100} Centavos`}</span>
            <div className="flex items-center bg-muted/50 rounded-2xl p-1.5 border">
                <Button variant="ghost" size="icon" className="touch-button size-12 rounded-xl bg-destructive/10 text-destructive-foreground hover:bg-destructive/20" onClick={() => onIncrement(denom, -1)}><Minus/></Button>
                 <div
                    onClick={() => onCountClick(denom)}
                    className="w-16 text-2xl font-bold text-center bg-transparent cursor-pointer flex items-center justify-center"
                 >
                    {count}
                 </div>
                <Button variant="ghost" size="icon" className="touch-button size-12 rounded-xl bg-secondary/20 text-secondary-foreground hover:bg-secondary/30" onClick={() => onIncrement(denom, 1)}><Plus/></Button>
            </div>
            <span className={cn("text-lg font-mono font-bold w-24 text-right", count > 0 ? 'text-foreground' : 'text-muted-foreground/50')}>{formatCurrency(denom * count)}</span>
        </div>
    );
}

export default function CashoutPage() {
  const { sales, addCashout } = useData();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const initialCounts = denominations.reduce((acc, d) => ({ ...acc, [d]: 0 }), {});
  const [notes, setNotes] = useLocalStorage('cashout_notes', '');
  const [counts, setCounts] = useLocalStorage<Record<number, number>>('cashout_counts', initialCounts);
  const [pettyCashItems, setPettyCashItems] = useLocalStorage<PettyCashItem[]>('cashout_petty_cash', []);

  const [isPettyCashFormOpen, setIsPettyCashFormOpen] = useState(false);
  const [isConfirmCloseOpen, setIsConfirmCloseOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<PettyCashItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [editingDenom, setEditingDenom] = useState<number | null>(null);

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

  const handleIncrement = (denom: number, change: number) => {
    setCounts(prev => ({
      ...prev,
      [denom]: Math.max(0, (prev[denom] || 0) + change),
    }));
  };

  const handleCountChange = (denom: number, newCount: number) => {
    setCounts(prev => ({
      ...prev,
      [denom]: newCount,
    }));
  };

  const handleOpenCountModal = (denom: number) => {
    setEditingDenom(denom);
  };
  
  const handleSaveCount = (quantity: number) => {
    if (editingDenom !== null) {
        handleCountChange(editingDenom, quantity);
    }
    setEditingDenom(null);
  }
  
  const handleSavePettyCash = (item: PettyCashItem) => {
    setPettyCashItems(prev => [...prev, item]);
    toast({ title: 'Salida de Efectivo Guardada', description: `${formatCurrency(item.amount)} por "${item.concept}"` });
  };
  
  const handleDeletePettyCash = () => {
    if (!itemToDelete) return;
    setPettyCashItems(prev => prev.filter(item => item.id !== itemToDelete.id));
    toast({ title: 'Salida eliminada', description: `El gasto por "${itemToDelete.concept}" ha sido eliminado.`});
    setItemToDelete(null);
  };

  const handleFinalize = () => {
    if (isLoading) return;
    
    if (!user || (user.type !== 'staff' && user.type !== 'admin')) {
      toast({ variant: 'destructive', title: 'Error', description: 'Usuario no autorizado.' });
      return;
    }
    
    setIsLoading(true);
    const newCashout = addCashout({
      staffId: user.id,
      staffName: user.name,
      terminalId: TERMINAL_ID,
      ...summary,
      pettyCashExpenses,
      pettyCashItems,
      physicalCount,
      physicalCounts: counts,
      difference,
      notes,
    });
    
    // Clear local storage after successful cashout
    setNotes('');
    setCounts(initialCounts);
    setPettyCashItems([]);

    toast({ title: 'Corte de Caja Exitoso', description: 'El registro ha sido guardado.' });
    router.push(`/pos/cashout/preview?id=${newCashout.id}`);
  };

  const handleNoteClick = (note: string) => {
    if (notes === note) {
        setNotes('');
    } else {
        setNotes(note);
    }
  }
  
  const reconciliationPercentage = useMemo(() => {
    if (expectedCash <= 0) return physicalCount > 0 ? 100 : 0;
    return Math.min(100, (physicalCount / expectedCash) * 100);
  }, [physicalCount, expectedCash]);

  const reconciliationStatus = useMemo(() => {
    if (difference === 0) return { text: "Caja Cuadrada", color: "text-success", bg: "bg-success/10", icon: CheckCircle };
    if (difference > 0) return { text: "Sobrante", color: "text-blue-600", bg: "bg-blue-500/10", icon: AlertTriangle };
    return { text: "Faltante", color: "text-destructive", bg: "bg-destructive/10", icon: AlertTriangle };
  }, [difference]);
  
  const now = new Date();

  const handlePreview = () => {
    if (!user) {
        toast({ variant: 'destructive', title: 'Error', description: 'Se requiere un usuario autenticado.' });
        return;
    };

    const draftCashout: CashoutRecord = {
        id: `draft_${Date.now()}`,
        staffId: user.id,
        staffName: user.name,
        terminalId: TERMINAL_ID,
        ...summary,
        pettyCashExpenses,
        pettyCashItems,
        physicalCount,
        physicalCounts: counts,
        difference,
        notes,
        date: new Date().toISOString(),
    };

    try {
        sessionStorage.setItem('draft_cashout', JSON.stringify(draftCashout));
        router.push('/pos/cashout/preview?draft=true');
    } catch (error) {
        console.error("Could not save draft cashout", error);
        toast({
            variant: 'destructive',
            title: 'Error de Previsualización',
            description: 'No se pudo generar la vista previa.',
        });
    }
  };

  return (
    <>
      <QuantityModal
        isOpen={editingDenom !== null}
        onOpenChange={() => setEditingDenom(null)}
        onSave={handleSaveCount}
        title={`Cantidad para ${editingDenom !== null ? (editingDenom >= 1 ? formatCurrency(editingDenom) : `${editingDenom*100} Centavos`) : ''}`}
        initialValue={editingDenom !== null ? counts[editingDenom] : 0}
      />
      <PettyCashForm 
        isOpen={isPettyCashFormOpen}
        onOpenChange={setIsPettyCashFormOpen}
        onSave={handleSavePettyCash}
      />
      <AlertDialog open={isConfirmCloseOpen} onOpenChange={setIsConfirmCloseOpen}>
        <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
            <AlertDialogHeader className="items-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8">
                    <Lock className="text-primary text-5xl" />
                </div>
                <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                    ¿Confirmar Cierre de Turno?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
                    Esta acción es irreversible. Se generará un reporte de corte de caja y no podrás realizar más ventas en este turno.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid grid-cols-2 gap-6 w-full">
                <AlertDialogCancel asChild>
                    <Button variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border" disabled={isLoading}>
                        Cancelar
                    </Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                    <Button onClick={handleFinalize} className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-primary/30" disabled={isLoading}>
                        {isLoading && <LoaderCircle className="mr-4 h-6 w-6 animate-spin" />}
                        {isLoading ? 'Confirmando' : 'Sí, Confirmar'}
                    </Button>
                </AlertDialogAction>
            </div>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={!!itemToDelete} onOpenChange={() => setItemToDelete(null)}>
        <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
            <AlertDialogHeader className="items-center">
                <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mb-8">
                    <Trash2 className="text-destructive text-5xl" />
                </div>
                <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                    ¿Eliminar Salida de Efectivo?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
                    Se eliminará el gasto por "{itemToDelete?.concept}" ({formatCurrency(itemToDelete?.amount || 0)}). Esta acción es irreversible.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid grid-cols-2 gap-6 w-full">
                <AlertDialogCancel asChild>
                    <Button variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border" onClick={() => setItemToDelete(null)}>
                        Cancelar
                    </Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                    <Button onClick={handleDeletePettyCash} variant="destructive" className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-destructive/30">
                        Sí, Eliminar
                    </Button>
                </AlertDialogAction>
            </div>
        </AlertDialogContent>
      </AlertDialog>

      <ScrollArea className="h-screen">
        <div className="max-w-[1440px] mx-auto px-6 py-8 printable">
          <header className="flex justify-between items-center mb-10 no-print">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Corte de Caja Premium</h1>
              <div className="flex items-center gap-2 text-muted-foreground mt-2">
                <Clock className="size-4" />
                <p className="text-sm font-semibold uppercase tracking-widest">
                  CIERRE DE TURNO • {now.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()} - {now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" className="h-auto px-8 py-4 rounded-card text-sm font-bold shadow-sm" onClick={() => router.push('/pos')}>
                <ArrowLeft className="mr-2" />
                Volver a TPV
              </Button>
              <Button variant="outline" className="h-auto px-8 py-4 rounded-card text-sm font-bold shadow-sm" onClick={handlePreview}>
                <Printer className="mr-2" />
                Vista Previa
              </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <KpiCard title="Total Ventas" value={formatCurrency(summary.totalSales)} icon={Wallet} />
            <KpiCard title="Tarjetas" value={formatCurrency(summary.totalCard)} icon={CreditCard} />
            <KpiCard title="Gastos Caja" value={formatCurrency(pettyCashExpenses)} icon={Receipt} />
            <KpiCard title="Efectivo Esperado" value={formatCurrency(expectedCash)} icon={Banknote} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <div className="lg:col-span-8">
              <Card className="rounded-card shadow-sm overflow-hidden">
                <div className="px-8 py-6 border-b flex justify-between items-center bg-muted/30">
                  <h2 className="text-xl font-bold">Conteo Físico de Efectivo</h2>
                  <Badge variant="secondary" className="bg-secondary/30 text-secondary-foreground">Interfaz 100% Táctil</Badge>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
                    <div className="space-y-5">
                      <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-6">Billetes</h3>
                      {bills.map(denom => <DenominationRow key={denom} denom={denom} count={counts[denom]} onIncrement={handleIncrement} onCountClick={handleOpenCountModal} />)}
                    </div>
                    <div className="space-y-5">
                       <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-6">Monedas y Otros</h3>
                       {coins.map(denom => <DenominationRow key={denom} denom={denom} count={counts[denom]} onIncrement={handleIncrement} onCountClick={handleOpenCountModal} />)}
                    </div>
                  </div>
                </div>
                 <div className="bg-primary/5 px-8 py-7 flex justify-between items-center border-t">
                    <span className="text-xl font-bold">Total Efectivo Contado</span>
                    <span className="text-4xl font-bold text-primary">{formatCurrency(physicalCount)}</span>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-8">
              <Card className="p-8 rounded-card shadow-sm">
                <h2 className="text-xl font-bold mb-8">Reconciliación Visual</h2>
                <div className="relative size-48 mx-auto mb-8">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle className="text-muted/50" stroke="currentColor" strokeWidth="10" fill="transparent" r="45" cx="50" cy="50" />
                      <circle
                          className={reconciliationStatus.color}
                          stroke="currentColor" strokeWidth="10" strokeDasharray={2 * Math.PI * 45}
                          strokeDashoffset={(2 * Math.PI * 45) * (1 - (reconciliationPercentage / 100))}
                          strokeLinecap="round" fill="transparent" r="45" cx="50" cy="50"
                      />
                  </svg>
                  <div className="absolute inset-0 rounded-full flex flex-col items-center justify-center">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-tighter">Estado</span>
                      <span className={cn("text-2xl font-black", reconciliationStatus.color)}>{Math.round(reconciliationPercentage)}%</span>
                  </div>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm p-3 bg-muted/50 rounded-xl">
                    <span className="text-muted-foreground font-medium">Esperado</span>
                    <span className="font-bold text-lg">{formatCurrency(expectedCash)}</span>
                  </div>
                   <div className="flex justify-between items-center text-sm p-3 bg-muted/50 rounded-xl">
                    <span className="text-muted-foreground font-medium">Contado</span>
                    <span className={cn("font-bold text-lg", reconciliationStatus.color)}>{formatCurrency(physicalCount)}</span>
                  </div>
                </div>
                <div className={cn("flex items-center justify-center gap-3 px-6 py-4 rounded-2xl", reconciliationStatus.bg)}>
                  <reconciliationStatus.icon className={cn("text-2xl font-bold", reconciliationStatus.color)} />
                  <span className={cn("text-lg font-bold", reconciliationStatus.color)}>{reconciliationStatus.text} {difference !== 0 && `(${formatCurrency(difference)})`}</span>
                </div>
              </Card>
              <Card className="p-8 rounded-card shadow-sm flex-1">
                <h2 className="text-xl font-bold mb-6">Notas de Cierre</h2>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">Comentarios Rápidos</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {quickNotes.map(note => (
                    <Button key={note} variant={notes === note ? 'secondary' : 'outline'} className="h-16 text-xs font-bold text-center leading-tight whitespace-normal" onClick={() => handleNoteClick(note)}>{note}</Button>
                  ))}
                </div>
                <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Agrega notas o selecciona comentarios arriba..." rows={3}/>
              </Card>
            </div>
          </div>

          <div className="bg-card rounded-card shadow-sm border overflow-hidden mb-12">
            <div className="px-8 py-6 border-b flex justify-between items-center bg-muted/30">
              <h2 className="text-xl font-bold">Salidas de Efectivo / Caja Chica</h2>
              <Button variant="default" className="rounded-2xl text-sm font-bold flex items-center gap-2" onClick={() => setIsPettyCashFormOpen(true)}>
                <PlusCircle /> Nueva Salida
              </Button>
            </div>
            <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Concepto</TableHead>
                    <TableHead>Autorizado por</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                    <TableHead className="text-right w-[100px]">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pettyCashItems.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">No hay salidas de efectivo registradas.</TableCell>
                    </TableRow>
                  ) : (
                    pettyCashItems.map(item => (
                      <TableRow key={item.id}>
                        <TableCell><Badge variant="secondary">{item.category}</Badge></TableCell>
                        <TableCell>{item.concept}</TableCell>
                        <TableCell>{item.authorizedBy}</TableCell>
                        <TableCell className="text-right font-medium">{formatCurrency(item.amount)}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => setItemToDelete(item)}>
                                <Trash2 className="size-4" />
                            </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
          </div>

          <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto no-print">
            <Button disabled={isLoading} className="w-full h-24 rounded-card text-3xl font-black shadow-xl shadow-primary/30" onClick={() => setIsConfirmCloseOpen(true)}>
                {isLoading ? (
                    <>
                        <LoaderCircle className="mr-5 size-8 animate-spin"/> Finalizando...
                    </>
                ) : (
                    <>
                        <Lock className="mr-5 size-8"/> Finalizar Cierre de Turno
                    </>
                )}
            </Button>
            <p className="text-[10px] text-muted-foreground text-center px-12 leading-loose font-bold uppercase tracking-widest">
                Al cerrar la caja se generará un reporte digital PDF y se enviará al correo de gerencia automáticamente. Esta operación es irreversible.
            </p>
          </div>
        </div>
      </ScrollArea>
    </>
  );
}

    