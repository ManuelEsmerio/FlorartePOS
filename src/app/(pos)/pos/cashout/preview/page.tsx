'use client';

import { Suspense, useRef, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useData } from '@/lib/data-provider';
import { formatCurrency, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LoaderCircle, ArrowLeft, Calendar, Flower2, CheckCircle, Printer, FileDown, Mail, Info, LifeBuoy, ChevronRight, Undo, AlertTriangle } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import type { CashoutRecord } from '@/lib/types';

const denominations = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5];

function CashoutPreviewContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { cashouts } = useData();
    const reportRef = useRef<HTMLDivElement>(null);
    const [cashout, setCashout] = useState<CashoutRecord | null>(null);

    useEffect(() => {
        const isDraft = searchParams.get('draft') === 'true';
        let record: CashoutRecord | null = null;

        if (isDraft) {
            const draftData = sessionStorage.getItem('draft_cashout');
            if (draftData) {
                try {
                    record = JSON.parse(draftData);
                } catch (e) {
                    console.error("Failed to parse draft cashout data", e);
                }
            }
        } else {
            const cashoutId = searchParams.get('id');
            if (cashoutId) {
                record = cashouts.find(co => co.id === cashoutId) || null;
            }
        }

        setCashout(record);
        
    }, [searchParams, cashouts]);

    const handleBack = () => {
        if (searchParams.get('draft') === 'true') {
            sessionStorage.removeItem('draft_cashout');
        }
        router.back();
    };
    
    if (!cashout) {
        return (
            <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-center">
                <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Cargando reporte...</p>
            </div>
        );
    }
    
    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPDF = () => {
        if (reportRef.current) {
            html2canvas(reportRef.current, {
                scale: 2,
                useCORS: true,
                backgroundColor: window.getComputedStyle(document.body).getPropertyValue('background-color')
            }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                const margin = 10;
                let height = pdfHeight;
                if (height > pdf.internal.pageSize.getHeight() - 2 * margin) {
                    height = pdf.internal.pageSize.getHeight() - 2 * margin;
                }
                pdf.addImage(imgData, 'PNG', margin, margin, pdfWidth - 2 * margin, height, undefined, 'FAST');
                pdf.save(`corte_caja_${cashout.id.startsWith('draft') ? 'borrador' : cashout.id}.pdf`);
            });
        }
    };
    
    const handleSendEmail = () => {
        const subject = `Reporte de Cierre de Caja - ${new Date(cashout.date).toLocaleDateString()}`;
        const body = `Adjunto se encuentra el reporte de cierre de caja para el turno finalizado el ${new Date(cashout.date).toLocaleString('es-ES')}.`;
        window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const isDraftPreview = searchParams.get('draft') === 'true';

    const reconciliationStatus = cashout.difference === 0 
        ? { text: 'Caja Cuadrada', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30', icon: CheckCircle }
        : { text: cashout.difference > 0 ? 'Sobrante' : 'Faltante', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/30', icon: AlertTriangle };


    return (
        <div className="max-w-[1440px] mx-auto p-6 md:p-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 no-print">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" className="w-14 h-14 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 group" onClick={handleBack}>
                        <ArrowLeft className="text-muted-foreground group-hover:text-primary"/>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">{isDraftPreview ? 'Vista Previa de Cierre' : 'Reporte de Cierre'}</h1>
                        <p className="text-muted-foreground font-medium uppercase text-xs tracking-widest mt-1 flex items-center gap-2">
                            <Calendar className="size-4"/>
                             {isDraftPreview ? 'PREVISUALIZACIÓN' : 'CIERRE DE TURNO'} • {new Date(cashout.date).toLocaleDateString('es-ES', { day:'2-digit', month: 'short', year:'numeric'}).toUpperCase()} - {new Date(cashout.date).toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'})}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    { !isDraftPreview && (
                        <Button variant="outline" className="px-8 py-4 font-bold rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 border flex items-center gap-3" onClick={() => router.push('/pos')}>
                            <Undo/>
                             VOLVER A TPV
                        </Button>
                    )}
                    <ThemeToggle />
                </div>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 flex justify-center printable-area">
                    <div ref={reportRef} className="bg-card w-full max-w-[700px] shadow-xl rounded-[32px] overflow-hidden border flex flex-col">
                        <div className="p-10 border-b border-dashed text-center">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Flower2 className="text-primary text-3xl"/>
                            </div>
                            <h2 className="text-2xl font-bold tracking-wide uppercase">Florería Premium</h2>
                            <p className="text-muted-foreground text-sm mt-1">REPORTE DETALLADO DE CIERRE</p>
                        </div>

                        <div className="p-10 space-y-8 flex-1 overflow-y-auto no-scrollbar max-h-[70vh]">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="bg-muted/50 p-6 rounded-3xl text-center">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Efectivo</p>
                                    <p className="text-xl font-bold">{formatCurrency(cashout.totalCash)}</p>
                                </div>
                                <div className="bg-muted/50 p-6 rounded-3xl text-center">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Tarjetas</p>
                                    <p className="text-xl font-bold">{formatCurrency(cashout.totalCard)}</p>
                                </div>
                                <div className="bg-muted/50 p-6 rounded-3xl text-center">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Gastos</p>
                                    <p className="text-xl font-bold text-destructive">{formatCurrency(cashout.pettyCashExpenses)}</p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4 border-b pb-2">Desglose de Efectivo</h3>
                                <div className="space-y-3">
                                    {denominations.filter(d => cashout.physicalCounts[d] > 0).map(denom => (
                                        <div key={denom} className="flex justify-between items-center text-sm">
                                            <span className="font-medium">{denom >= 20 ? 'Billetes' : 'Monedas'} {formatCurrency(denom)}</span>
                                            <div className="flex items-center gap-8">
                                                <span className="text-muted-foreground">{cashout.physicalCounts[denom]} x</span>
                                                <span className="font-bold w-20 text-right">{formatCurrency(cashout.physicalCounts[denom] * denom)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="pt-6 border-t">
                                <div className="flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-muted-foreground font-medium">Total Esperado:</span>
                                        <span className="text-lg font-bold">{formatCurrency(cashout.totalCash - cashout.pettyCashExpenses)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-muted-foreground font-medium">Total Contado:</span>
                                        <span className={cn("text-lg font-bold", reconciliationStatus.color)}>{formatCurrency(cashout.physicalCount)}</span>
                                    </div>
                                    <div className={cn("p-4 rounded-2xl flex items-center justify-center gap-2 mt-2", reconciliationStatus.bg, reconciliationStatus.color)}>
                                        <reconciliationStatus.icon />
                                        <span className="font-bold uppercase tracking-wider text-sm">{reconciliationStatus.text} {cashout.difference !== 0 && `(${formatCurrency(cashout.difference)})`}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-muted/50 flex justify-center text-[10px] text-muted-foreground font-bold uppercase tracking-[0.3em]">
                            Página 1 de 1
                        </div>
                    </div>
                </div>
                
                <div className="lg:col-span-4 space-y-6 no-print">
                    <div className="bg-card p-8 rounded-[32px] shadow-sm border">
                        <h2 className="text-xl font-bold mb-8 text-center lg:text-left">Acciones de Exportación</h2>
                        <div className="flex flex-col gap-4">
                            <Button onClick={handlePrint} variant="default" className="w-full font-bold py-8 px-6 h-15 rounded-3xl transition-all shadow-lg shadow-primary/20 flex flex-col items-center justify-center gap-3 active:scale-[0.98] group">
                                <div className="w-14 h-10 rounded-2xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Printer className="text-3xl"/>
                                </div>
                                <span className="uppercase tracking-widest text-sm">Imprimir Reporte</span>
                            </Button>
                            <Button onClick={handleDownloadPDF} variant="secondary" className="w-full text-secondary-foreground font-bold py-8 px-6 h-15 rounded-3xl transition-all shadow-lg shadow-secondary/20 flex flex-col items-center justify-center gap-3 active:scale-[0.98] group">
                                <div className="w-14 h-10 rounded-2xl bg-white/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <FileDown className="text-3xl"/>
                                </div>
                                <span className="uppercase tracking-widest text-sm">Descargar PDF</span>
                            </Button>
                            <Button onClick={handleSendEmail} variant="outline" className="w-full font-bold py-8 px-6 h-15 rounded-3xl transition-all flex flex-col items-center justify-center gap-3 active:scale-[0.98] group">
                                <div className="w-14 h-10 rounded-2xl bg-card shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Mail className="text-3xl"/>
                                </div>
                                <span className="uppercase tracking-widest text-sm">Enviar por Correo</span>
                            </Button>
                        </div>
                        <div className="mt-10 p-6 bg-muted/50 rounded-2xl border">
                             <div className="flex items-center gap-3 mb-2">
                                <Info className="text-primary"/>
                                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Información</span>
                             </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                Este reporte incluye el cierre total de las operaciones del turno. Al exportar, se generará una copia digital en el historial del establecimiento.
                            </p>
                        </div>
                    </div>
                     <Button variant="outline" className="w-full flex items-center justify-between p-6 rounded-3xl">
                        <div className="flex items-center gap-4">
                            <LifeBuoy />
                            <span className="font-bold">Asistencia Técnica</span>
                        </div>
                        <ChevronRight />
                     </Button>
                </div>
            </main>
        </div>
    );
}

export default function CashoutPreviewPage() {
    return (
        <Suspense fallback={
            <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-center">
                <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Cargando...</p>
            </div>
        }>
            <CashoutPreviewContent />
        </Suspense>
    )
}
