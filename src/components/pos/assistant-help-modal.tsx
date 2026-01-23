'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  ShoppingBasket,
  Flower,
  Gift,
  CheckCircle,
  Sparkles,
  MoveVertical,
} from 'lucide-react';
import { Button } from '../ui/button';

interface AssistantHelpModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const HelpStep = ({
  icon: Icon,
  step,
  title,
  description,
  children,
  iconBg,
}: {
  icon: React.ElementType;
  step: number;
  title: string;
  description: string;
  children?: React.ReactNode;
  iconBg: string;
}) => (
  <div className="flex flex-col items-center text-center group">
    <div
      className={`w-32 h-32 rounded-[32px] flex items-center justify-center mb-8 shadow-soft border ${iconBg}`}
    >
      <Icon className="text-5xl" />
    </div>
    <div className="mb-4 flex items-center justify-center gap-2">
      <span className="w-6 h-6 bg-foreground text-background rounded-full text-[10px] font-black flex items-center justify-center">
        {step}
      </span>
      <h3 className="font-extrabold text-xl text-foreground">{title}</h3>
    </div>
    <p className="text-sm font-medium text-muted-foreground leading-relaxed px-4 mb-4">
      {description}
    </p>
    {children}
  </div>
);

export function AssistantHelpModal({ isOpen, onOpenChange }: AssistantHelpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogOverlay className="bg-slate-900/40 backdrop-blur-sm" />
      <DialogContent className="max-w-5xl rounded-[40px] p-0 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        <DialogHeader className="sr-only">
          <DialogTitle>Guía Rápida del Asistente</DialogTitle>
          <DialogDescription>
            Un manual de usuario que explica cómo usar el asistente de composición
            floral en tres simples pasos.
          </DialogDescription>
        </DialogHeader>
        <div className="px-12 pt-12 pb-8 flex justify-between items-end border-b bg-gradient-to-b from-secondary/10 to-transparent">
          <div>
            <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              Manual de Usuario
            </span>
            <h2 className="text-4xl font-black text-foreground tracking-tight">
              Guía Rápida del Asistente
            </h2>
          </div>
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center">
            <Sparkles className="text-primary text-5xl" />
          </div>
        </div>
        <div className="flex-grow p-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <HelpStep
            icon={ShoppingBasket}
            step={1}
            title="Elige tu base"
            description="Comienza seleccionando el recipiente ideal para tu arreglo premium."
            iconBg="bg-secondary/30 border-secondary/20 text-secondary-foreground"
          />
          <HelpStep
            icon={Flower}
            step={2}
            title="Selecciona flores"
            description="Usa los botones +1, +5, +10 para añadir cantidades con un solo toque."
            iconBg="bg-primary/20 border-primary/20 text-primary"
          >
            <div className="bg-accent/20 px-4 py-2 rounded-xl flex items-center gap-2 text-accent-foreground/80">
              <MoveVertical className="text-sm" />
              <span className="text-[10px] font-black uppercase tracking-wider">
                Desliza para ver más
              </span>
            </div>
          </HelpStep>
          <HelpStep
            icon={Gift}
            step={3}
            title="Agrega extras"
            description="Finaliza con follaje, tarjetas o envoltorios especiales para tu cliente."
            iconBg="bg-accent/30 border-accent/20 text-accent-foreground"
          />
        </div>
        <div className="px-12 pb-12 pt-4">
          <Button
            onClick={() => onOpenChange(false)}
            className="w-full h-24 rounded-[32px] text-xl font-black shadow-2xl shadow-primary/40 uppercase tracking-[0.2em] flex items-center justify-center gap-4"
          >
            <span>¡ENTENDIDO!</span>
            <CheckCircle className="text-3xl" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
