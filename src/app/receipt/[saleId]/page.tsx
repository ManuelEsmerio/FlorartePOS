'use client';

import { Suspense, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useData } from '@/lib/data-provider';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Flower2, Download, LoaderCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function PublicReceiptContent() {
    const params = useParams();
    const router = useRouter();
    const { sales } = useData();
    const saleId = params.saleId as string;
    const sale = sales.find(s => s.id === saleId);
    const ticketRef = useRef<HTMLDivElement>(null);

    const handleDownloadPDF = () => {
        if (ticketRef.current) {
            html2canvas(ticketRef.current, {
                scale: 2,
                useCORS: true,
                backgroundColor: 'white'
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
                pdf.addImage(imgData, 'PNG', margin, margin, pdfWidth - 2 * margin, height);
                pdf.save(`ticket-florapos-${sale?.folio}.pdf`);
            });
        }
    };

    if (!sale) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 py-20">
                <h2 className="text-2xl font-bold">Ticket no encontrado</h2>
                <p className="text-muted-foreground">El enlace puede ser incorrecto o la venta ha sido eliminada.</p>
                <Button onClick={() => router.push('/')} className="mt-4">Volver al Inicio</Button>
            </div>
        );
    }
    
    const saleDate = new Date(sale.date);

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="tracking-tight text-4xl md:text-5xl font-extrabold pb-2">Detalle de tu Compra</h1>
                <p className="text-muted-foreground text-lg">Gracias por elegir FloraPOS. Aquí está el resumen de tu ticket.</p>
            </div>

            <div className="flex flex-col items-center gap-8">
                <div ref={ticketRef} id="ticket-preview" className="w-full max-w-[450px] bg-card shadow-lg relative pb-8 ticket-shadow">
                    <div className="h-4 w-full ticket-edge rotate-180 mb-6"></div>
                    <div className="px-8 flex flex-col items-center text-center">
                        <Flower2 className="size-16 mb-4 text-foreground" />
                        <h3 className="text-2xl font-bold uppercase tracking-widest">FloraPOS</h3>
                        <p className="text-xs text-muted-foreground mt-1">Av. de las Rosas 450, Ciudad de México<br />RFC: FPM091214-HP5 | Tel: (55) 4123-4567</p>
                        <div className="w-full border-t border-dashed my-6"></div>

                        <div className="w-full flex justify-between items-center text-sm mb-2">
                            <span className="font-bold">FOLIO: #{sale.folio}</span>
                            <span className="text-muted-foreground">{saleDate.toLocaleDateString()} - {saleDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>

                        <div className="w-full mt-4">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="py-2 text-left font-semibold">PRODUCTO</th>
                                        <th className="py-2 text-center font-semibold">CANT.</th>
                                        <th className="py-2 text-right font-semibold">PRECIO</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sale.items.map(item => (
                                        <tr key={item.id} className="border-b border-muted/50">
                                            <td className="py-3 text-left leading-tight">
                                                {item.product.name}
                                                {('isCustom' in item.product && item.product.isCustom && item.product.notes) && (
                                                    <><br /><span className="text-[10px] text-muted-foreground">{item.product.notes}</span></>
                                                )}
                                            </td>
                                            <td className="py-3 text-center">{item.quantity}</td>
                                            <td className="py-3 text-right font-mono">{formatCurrency(item.product.price * item.quantity)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="w-full mt-6 space-y-1">
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>SUBTOTAL</span>
                                <span className="font-medium">{formatCurrency(sale.subtotal)}</span>
                            </div>
                            {sale.deliveryFee && sale.deliveryFee > 0 && (
                                 <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>ENVÍO</span>
                                    <span className="font-medium">{formatCurrency(sale.deliveryFee)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>IVA (16%)</span>
                                <span className="font-medium">{formatCurrency(sale.tax)}</span>
                            </div>
                            <div className="flex justify-between text-xl font-black pt-2 border-t mt-2">
                                <span>TOTAL</span>
                                <span>{formatCurrency(sale.total)}</span>
                            </div>
                        </div>
                        
                        <div className="mt-8">
                            <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Gracias por elegir nuestra florería</p>
                            <p className="text-[9px] text-muted-foreground/50 mt-1 italic">Este no es un comprobante fiscal oficial</p>
                        </div>
                    </div>
                    <div className="h-4 w-full ticket-edge absolute -bottom-1"></div>
                </div>
                
                <Button onClick={handleDownloadPDF} variant="default" size="xl" className="h-auto p-8 justify-between group touch-button">
                    <div className="flex items-center gap-6">
                        <div className="bg-white/20 p-4 rounded-lg flex items-center justify-center">
                            <Download className="text-4xl"/>
                        </div>
                        <div className="text-left">
                            <p className="text-2xl font-black uppercase tracking-tight">Descargar PDF</p>
                            <p className="text-sm font-medium opacity-80 mt-1">Guarda una copia de tu ticket</p>
                        </div>
                    </div>
                </Button>
            </div>
        </div>
    );
}

export default function PublicReceiptPage() {
    return (
        <Suspense fallback={
            <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-center">
                <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Cargando ticket...</p>
            </div>
        }>
            <PublicReceiptContent />
        </Suspense>
    )
}
