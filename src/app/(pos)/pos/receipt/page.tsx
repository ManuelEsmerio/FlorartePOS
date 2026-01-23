'use client';

import { Suspense, useRef, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useData } from '@/lib/data-provider';
import { useCart } from '@/lib/cart-provider';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Flower2, Printer, MessageSquare, ShoppingCart, Mail, Download, FileText, ChevronRight, CheckCircle, LoaderCircle, Trash2 } from 'lucide-react';
import QRCode from "react-qr-code";
import { cn } from '@/lib/utils';
import { ShareTicketModal } from '@/components/pos/share-ticket-modal';
import type { Sale } from '@/lib/types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Helper function to generate text summary
const generateTicketText = (sale: Sale): string => {
    let text = `¡Gracias por su compra en FloraPOS!\n\n`;
    text += `Aquí está un resumen de su pedido:\n`;
    text += `FOLIO: #${sale.folio}\n`;
    text += `FECHA: ${new Date(sale.date).toLocaleString('es-ES')}\n\n`;
    text += `--- PRODUCTOS ---\n`;
    sale.items.forEach(item => {
        text += `${item.quantity}x ${item.product.name} - ${formatCurrency(item.product.price * item.quantity)}\n`;
    });
    text += `\n--- TOTALES ---\n`;
    text += `Subtotal: ${formatCurrency(sale.subtotal)}\n`;
    if (sale.deliveryFee && sale.deliveryFee > 0) {
        text += `Envío: ${formatCurrency(sale.deliveryFee)}\n`;
    }
    text += `IVA (16%): ${formatCurrency(sale.tax)}\n`;
    text += `TOTAL: ${formatCurrency(sale.total)}\n\n`;
    text += `¡Vuelva pronto!`;
    return text;
};


function ReceiptContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { sales } = useData();
    const { clearCart } = useCart();
    const saleId = searchParams.get('saleId');
    const sale = sales.find(s => s.id === saleId);
    
    const ticketRef = useRef<HTMLDivElement>(null);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [shareMode, setShareMode] = useState<'whatsapp' | 'email'>('whatsapp');
    const [publicReceiptUrl, setPublicReceiptUrl] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined' && sale) {
            const url = `${window.location.origin}/receipt/${sale.id}`;
            setPublicReceiptUrl(url);
        }
    }, [sale]);

    if (!sale) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <h2 className="text-2xl font-bold">Ticket no encontrado</h2>
                <p className="text-muted-foreground">No se pudo cargar la información de la venta.</p>
                <Button onClick={() => router.push('/pos')} className="mt-4">Nueva Venta</Button>
            </div>
        );
    }
    
    const handlePrint = () => {
        window.print();
    };

    const handleNewSale = () => {
        clearCart();
        router.push('/pos');
    };

    const handleShareClick = (mode: 'whatsapp' | 'email') => {
        setShareMode(mode);
        setIsShareModalOpen(true);
    };

    const handleShareSend = (value: string) => {
        const ticketText = generateTicketText(sale);
        const encodedText = encodeURIComponent(ticketText);
        
        if (shareMode === 'whatsapp') {
            const phoneNumber = value.replace(/\D/g, '');
            window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
        } else if (shareMode === 'email') {
            window.location.href = `mailto:${value}?subject=Ticket de Compra FloraPOS Folio ${sale.folio}&body=${encodedText}`;
        }
    };
    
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
                pdf.save(`ticket-florapos-${sale.folio}.pdf`);
            });
        }
    };

    const saleDate = new Date(sale.date);

    return (
        <>
            <ShareTicketModal
                isOpen={isShareModalOpen}
                onOpenChange={setIsShareModalOpen}
                mode={shareMode}
                onSend={handleShareSend}
            />
            <div className="max-w-[1200px] mx-auto px-4 py-8">
                <div className="max-w-[800px] mx-auto mb-10 no-print">
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-6 justify-between items-center">
                            <p className="text-lg font-semibold">Estado de la Venta</p>
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success text-success-foreground border border-success-foreground/20">
                                <CheckCircle size={14} />
                                <span className="text-sm font-bold uppercase tracking-wider">Completado</span>
                            </div>
                        </div>
                        <div className="rounded-full bg-muted h-3 overflow-hidden">
                            <div className="h-full bg-success" style={{ width: '100%' }}></div>
                        </div>
                    </div>
                </div>

                <div className="text-center mb-12 no-print">
                    <h1 className="tracking-tight text-4xl md:text-5xl font-extrabold pb-2">¡Venta Exitosa!</h1>
                    <p className="text-muted-foreground text-lg">El ticket ha sido generado correctamente y está listo para entregarse.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-7 flex justify-center">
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
                                
                                <div className="mt-8 p-4 bg-muted/50 rounded-lg w-full h-32 flex items-center justify-center">
                                    {publicReceiptUrl ? (
                                        <QRCode value={publicReceiptUrl} size={110} />
                                    ) : (
                                        <div className="h-28 w-28 bg-gray-200 animate-pulse rounded-lg mx-auto" />
                                    )}
                                </div>

                                <div className="mt-8">
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Gracias por elegir nuestra florería</p>
                                    <p className="text-[9px] text-muted-foreground/50 mt-1 italic">Este no es un comprobante fiscal oficial</p>
                                </div>
                            </div>
                            <div className="h-4 w-full ticket-edge absolute -bottom-1"></div>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-5 flex flex-col gap-6 no-print">
                        <Button onClick={handlePrint} variant="default" size="xl" className="h-auto p-8 justify-between group touch-button bg-primary hover:bg-primary/90 text-primary-foreground">
                            <div className="flex items-center gap-6">
                                <div className="bg-white/20 p-4 rounded-lg flex items-center justify-center">
                                    <Printer className="text-4xl"/>
                                </div>
                                <div className="text-left">
                                    <p className="text-2xl font-black uppercase tracking-tight">Imprimir Ticket</p>
                                    <p className="text-sm font-medium opacity-80 mt-1">Enviar a impresora térmica</p>
                                </div>
                            </div>
                            <ChevronRight className="text-3xl opacity-50 group-hover:translate-x-1 transition-transform" />
                        </Button>
                         <Button onClick={() => handleShareClick('whatsapp')} variant="secondary" size="xl" className="h-auto p-8 justify-between group touch-button bg-green-100 hover:bg-green-200 text-green-800 dark:bg-green-900/50 dark:text-green-200 dark:hover:bg-green-800">
                            <div className="flex items-center gap-6">
                                 <div className="bg-black/5 dark:bg-white/10 p-4 rounded-lg"><MessageSquare className="text-4xl text-green-700 dark:text-green-300"/></div>
                                <div className="text-left">
                                    <p className="text-2xl font-black uppercase tracking-tight">Enviar WhatsApp</p>
                                    <p className="text-sm font-medium opacity-70 mt-1">Compartir ticket digital</p>
                                </div>
                            </div>
                            <ChevronRight className="text-3xl opacity-50 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button onClick={handleNewSale} variant="secondary" size="xl" className="h-auto p-8 justify-between group touch-button bg-purple-100 hover:bg-purple-200 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200 dark:hover:bg-purple-800">
                             <div className="flex items-center gap-6">
                                <div className="bg-black/5 dark:bg-white/10 p-4 rounded-lg"><ShoppingCart className="text-4xl text-purple-700 dark:text-purple-300"/></div>
                                <div className="text-left">
                                    <p className="text-2xl font-black uppercase tracking-tight">Nueva Venta</p>
                                    <p className="text-sm font-medium opacity-70 mt-1">Regresar al mostrador</p>
                                </div>
                            </div>
                            <ChevronRight className="text-3xl opacity-50 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        
                        <div className="mt-4 p-6 bg-card border rounded-xl">
                            <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest mb-4">Otras Opciones</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button onClick={() => handleShareClick('email')} variant="outline" className="flex-1 flex flex-col items-center justify-center p-4 h-auto text-muted-foreground hover:text-primary">
                                    <Mail className="mb-1" />
                                    <span className="text-xs font-semibold">Email</span>
                                </Button>
                                 <Button onClick={handleDownloadPDF} variant="outline" className="flex-1 flex flex-col items-center justify-center p-4 h-auto text-muted-foreground hover:text-primary">
                                    <Download className="mb-1" />
                                    <span className="text-xs font-semibold">PDF</span>
                                </Button>
                                 <Button variant="outline" className="flex-1 flex flex-col items-center justify-center p-4 h-auto text-muted-foreground hover:text-primary" disabled>
                                    <FileText className="mb-1" />
                                    <span className="text-xs font-semibold">Facturar</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function ReceiptPage() {
    return (
        <div className="min-h-screen">
             <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3 shadow-sm no-print">
                <div className="flex items-center gap-4 text-foreground">
                    <Flower2 className="size-8 text-primary"/>
                    <h2 className="text-lg font-bold">FloraPOS</h2>
                </div>
                {/* Potentially add a dark mode toggle or user menu here if needed */}
            </header>
            <Suspense fallback={
                <div className="flex h-[80vh] w-full flex-col items-center justify-center bg-background text-center">
                    <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">Generando ticket...</p>
                </div>
            }>
                <ReceiptContent />
            </Suspense>
             <footer className="mt-auto py-10 text-center border-t text-muted-foreground text-xs no-print">
                <p>© {new Date().getFullYear()} FloraPOS. Sistema POS v2.4.0</p>
            </footer>
        </div>
    )
}
