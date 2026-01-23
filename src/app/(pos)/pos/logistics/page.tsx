'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/lib/cart-provider';
import { formatCurrency, cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DeliveryFeeModal } from '@/components/pos/delivery-fee-modal';

import {
  ArrowLeft,
  Receipt,
  Store,
  Truck,
  Zap,
  CheckCircle,
  Calendar as CalendarIcon,
  Sunrise,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type DeliveryMethod = 'immediate' | 'home' | 'pickup';

export default function LogisticsPage() {
  const router = useRouter();
  const { items, subtotal, tax, total, deliveryFee, setDeliveryFee } = useCart();

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('immediate');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('09:00 - 13:00');
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleDeliveryMethodChange = (method: DeliveryMethod) => {
    setDeliveryMethod(method);
    if (method === 'home') {
      setIsFeeModalOpen(true);
    } else {
      setDeliveryFee(0);
    }
  };

  const futureDates = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i);
      return date;
    });
  }, []);

  const singleItem = items.length > 0 ? items[0] : null;

  return (
    <>
      <DeliveryFeeModal
        isOpen={isFeeModalOpen}
        onOpenChange={setIsFeeModalOpen}
        onSave={setDeliveryFee}
        currentFee={deliveryFee}
      />
       <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
        <DialogContent className="max-w-[640px] p-0 rounded-4xl">
            <DialogHeader className="sr-only">
                <DialogTitle>Seleccionar fecha de entrega</DialogTitle>
                <DialogDescription>
                    Elija una fecha del calendario para programar la entrega.
                </DialogDescription>
            </DialogHeader>
            <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                    if (date) setSelectedDate(date);
                    setIsCalendarOpen(false);
                }}
                classNames={{
                    root: "p-10",
                    caption: "flex items-center justify-between mb-8 relative",
                    caption_label: "text-3xl font-black tracking-tight",
                    nav_button_previous: "h-16 w-16 rounded-3xl bg-muted flex items-center justify-center text-muted-foreground",
                    nav_button_next: "h-16 w-16 rounded-3xl bg-muted flex items-center justify-center text-muted-foreground",
                    head_row: "grid grid-cols-7 mb-6",
                    head_cell: "text-center text-[11px] font-black text-slate-400 uppercase",
                    table: "w-full",
                    body: "w-full",
                    row: "grid grid-cols-7 gap-3",
                    cell: "aspect-square",
                    day: "h-full w-full rounded-2xl text-xl font-black border-2 border-slate-100 hover:bg-muted",
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-lg shadow-primary/30 ring-4 ring-primary/10",
                    day_today: "border-primary",
                    day_outside: "text-muted-foreground/30 pointer-events-none",
                    day_disabled: "text-muted-foreground/30 pointer-events-none bg-muted/50",
                }}
                components={{
                    IconLeft: () => <ChevronLeft className="h-8 w-8" />,
                    IconRight: () => <ChevronRight className="h-8 w-8" />,
                }}
            />
            <div className="p-10 pt-0 flex gap-6">
                <Button variant="outline" className="flex-1 py-8 rounded-3xl font-black uppercase tracking-widest text-lg" onClick={() => setIsCalendarOpen(false)}>
                    Cancelar
                </Button>
                <Button className="flex-[1.5] py-8 rounded-3xl font-black uppercase tracking-widest text-lg" onClick={() => setIsCalendarOpen(false)}>
                    Confirmar Fecha
                </Button>
            </div>
        </DialogContent>
      </Dialog>
      <div className="flex h-screen flex-col bg-muted/30">
        <header className="h-24 bg-card border-b flex items-center justify-between px-8 shrink-0 z-20">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="h-14 w-14 rounded-2xl"
              onClick={() => router.push('/pos')}
            >
              <ArrowLeft />
            </Button>
            <h1 className="text-2xl font-black tracking-tight ml-2">
              Logística y Entrega
            </h1>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
              Referencia
            </p>
            <p className="text-lg font-mono font-bold">#ORD-5502</p>
          </div>
        </header>

        <main className="flex flex-col lg:flex-row flex-1 overflow-hidden p-6 gap-6">
          <aside className="w-full lg:w-1/3 flex flex-col h-full">
            <Card className="h-full rounded-3xl flex flex-col overflow-hidden shadow-lg border">
              <div className="bg-accent/30 p-8 text-center border-b-2 border-dashed border-accent">
                <div className="w-20 h-20 bg-card rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Receipt className="text-primary text-4xl" />
                </div>
                <h2 className="text-xl font-black text-accent-foreground uppercase tracking-tighter">
                  Resumen del Pedido
                </h2>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-8 space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 rounded-2xl bg-background border">
                       <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                         <Image
                           alt={item.product.name}
                           className="w-full h-full object-cover"
                           src={item.product.imageUrl}
                           width={64}
                           height={64}
                         />
                       </div>
                       <div className="flex-1">
                         <p className="font-bold text-foreground">{item.product.name}</p>
                         <p className="text-xs text-muted-foreground uppercase font-black">
                           {item.quantity} x {formatCurrency(item.product.price)}
                         </p>
                       </div>
                       <span className="font-black text-foreground">
                         {formatCurrency(item.product.price * item.quantity)}
                       </span>
                     </div>
                  ))}
                  
                  <div className="space-y-4 pt-4 border-t">
                     <div className="flex justify-between text-sm">
                       <span className="text-muted-foreground font-bold uppercase tracking-widest">Subtotal</span>
                       <span className="font-bold text-foreground">{formatCurrency(subtotal)}</span>
                     </div>
                      {deliveryFee > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground font-bold uppercase tracking-widest">Envío</span>
                          <span className="font-bold text-foreground">{formatCurrency(deliveryFee)}</span>
                        </div>
                      )}
                     <div className="flex justify-between text-sm">
                       <span className="text-muted-foreground font-bold uppercase tracking-widest">Impuestos (16%)</span>
                       <span className="font-bold text-foreground">{formatCurrency(tax)}</span>
                     </div>
                     <div className="border-t my-4"></div>
                     <div className="flex justify-between items-end">
                       <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">Total a Pagar</span>
                       <span className="text-4xl font-black tracking-tighter">{formatCurrency(total)}</span>
                     </div>
                  </div>

                </div>
              </ScrollArea>
              <div className="p-8 bg-accent/10 border-t border-accent/20">
                 <div className="flex items-center gap-3 text-accent-foreground/80">
                   <span className="material-symbols-outlined">info</span>
                   <p className="text-xs font-bold leading-tight uppercase tracking-wider">Los tiempos de entrega pueden variar según la zona.</p>
                 </div>
               </div>
            </Card>
          </aside>
          <div className="flex-1 flex flex-col gap-6">
            <Card className="flex-1 rounded-3xl p-10 shadow-sm border flex flex-col space-y-8 overflow-y-auto no-scrollbar">
                <section className="space-y-6">
                    <h3 className="text-xs font-black text-muted-foreground uppercase tracking-[0.25em]">1. Método de Logística</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Button onClick={() => handleDeliveryMethodChange('home')} variant={deliveryMethod === 'home' ? 'default' : 'outline'} className="flex flex-col items-center justify-center gap-3 p-8 rounded-3xl h-auto text-sm transition-all">
                            <Truck className="text-5xl"/>
                            <span className="font-black uppercase tracking-widest text-center leading-tight">A Domicilio</span>
                        </Button>
                        <Button onClick={() => handleDeliveryMethodChange('pickup')} variant={deliveryMethod === 'pickup' ? 'default' : 'outline'} className="flex flex-col items-center justify-center gap-3 p-8 rounded-3xl h-auto text-sm transition-all">
                            <Store className="text-5xl"/>
                            <span className="font-black uppercase tracking-widest text-center leading-tight">Recoge en Tienda</span>
                        </Button>
                        <Button onClick={() => handleDeliveryMethodChange('immediate')} variant={deliveryMethod === 'immediate' ? 'default' : 'outline'} className="flex flex-col items-center justify-center gap-3 p-8 rounded-3xl h-auto text-sm transition-all">
                            <Zap className="text-5xl"/>
                            <span className="font-black uppercase tracking-widest text-center leading-tight">Entrega Inmediata</span>
                        </Button>
                    </div>
                </section>
                 <div className={cn("space-y-8 transition-all duration-300", deliveryMethod === 'immediate' && "opacity-40 grayscale pointer-events-none")}>
                    <section className="space-y-6">
                         <div className="flex justify-between items-center">
                            <h3 className="text-xs font-black text-muted-foreground uppercase tracking-[0.25em]">2. Fecha de Entrega</h3>
                            <span className="text-xs font-bold text-muted-foreground">{selectedDate?.toLocaleDateString('es-ES', { month: 'long', year: 'numeric'})}</span>
                        </div>
                        <div className="flex gap-4 items-center">
                            <div className="flex-1 flex gap-4 overflow-x-auto no-scrollbar pb-2">
                                {futureDates.map(date => (
                                    <Button key={date.toISOString()} onClick={() => setSelectedDate(date)} variant={selectedDate?.toDateString() === date.toDateString() ? 'secondary' : 'outline'} className="min-w-[120px] h-28 flex flex-col items-center justify-center rounded-3xl">
                                        <span className="text-xs font-bold uppercase tracking-widest mb-1">{date.toLocaleDateString('es-ES', { weekday: 'short' })}</span>
                                        <span className="text-4xl font-black">{date.getDate()}</span>
                                    </Button>
                                ))}
                            </div>
                            <Button variant="outline" size="icon" className="h-28 w-28 rounded-3xl flex-col gap-2" onClick={() => setIsCalendarOpen(true)}>
                                <CalendarIcon/>
                                <span className="text-xs font-bold">Más fechas</span>
                            </Button>
                        </div>
                    </section>
                    <section className="space-y-6">
                        <h3 className="text-xs font-black text-muted-foreground uppercase tracking-[0.25em]">3. Franja Horaria</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Button onClick={() => setSelectedTimeSlot('09:00 - 13:00')} variant={selectedTimeSlot === '09:00 - 13:00' ? 'secondary' : 'outline'} className="py-6 px-4 rounded-3xl font-black flex flex-col items-center justify-center gap-2 h-auto">
                                <Sunrise className="text-3xl" />
                                <span className="text-sm">Mañana</span>
                                <span className="text-xs opacity-60">09:00 - 13:00</span>
                            </Button>
                             <Button onClick={() => setSelectedTimeSlot('14:00 - 18:00')} variant={selectedTimeSlot === '14:00 - 18:00' ? 'secondary' : 'outline'} className="py-6 px-4 rounded-3xl font-black flex flex-col items-center justify-center gap-2 h-auto">
                                <Sun className="text-3xl" />
                                <span className="text-sm">Tarde</span>
                                <span className="text-xs opacity-60">14:00 - 18:00</span>
                            </Button>
                             <Button onClick={() => setSelectedTimeSlot('19:00 - 21:00')} variant={selectedTimeSlot === '19:00 - 21:00' ? 'secondary' : 'outline'} className="py-6 px-4 rounded-3xl font-black flex flex-col items-center justify-center gap-2 h-auto">
                                <Moon className="text-3xl" />
                                <span className="text-sm">Noche</span>
                                <span className="text-xs opacity-60">19:00 - 21:00</span>
                            </Button>
                        </div>
                    </section>
                </div>
            </Card>
            <Button size="xl" className="w-full h-auto py-8 rounded-3xl text-2xl font-bold" onClick={() => router.push('/pos/checkout')}>
                <div className="text-left mr-6">
                    <span className="block text-xs font-black uppercase tracking-[0.3em] opacity-80">Confirmación Final</span>
                    <span className="text-2xl font-black uppercase">Ir a Pagar</span>
                </div>
                <CheckCircle className="text-5xl" />
            </Button>
          </div>
        </main>
      </div>
    </>
  );
}
