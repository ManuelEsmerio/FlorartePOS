'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CheckCircle, ShoppingCart, PauseCircle } from 'lucide-react';

interface SaveDraftModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function SaveDraftModal({ isOpen, onOpenChange }: SaveDraftModalProps) {
  const router = useRouter();

  const handleContinue = () => {
    onOpenChange(false);
    router.push('/pos');
  };

  const handlePause = () => {
    onOpenChange(false);
    router.push('/pos');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl rounded-[32px] p-12 text-center relative overflow-hidden shadow-modal">
        <DialogHeader className="sr-only">
          <DialogTitle>Pedido Guardado con Éxito</DialogTitle>
          <DialogDescription>
            Tu progreso ha sido asegurado. Elige qué deseas hacer ahora.
          </DialogDescription>
        </DialogHeader>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/30 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="w-32 h-32 bg-accent/80 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-accent/20">
            <CheckCircle className="text-white text-6xl font-bold" />
          </div>
          <h2 className="text-4xl font-extrabold text-foreground mb-4 tracking-tight uppercase">
            ¡Pedido Guardado con Éxito!
          </h2>
          <p className="text-muted-foreground font-medium mb-12 text-lg">
            Tu progreso ha sido asegurado. ¿Qué deseas hacer ahora?
          </p>
          <div className="flex flex-col gap-5">
            <Button
              onClick={handleContinue}
              className="w-full py-8 h-auto rounded-large shadow-xl shadow-primary/30 flex items-center justify-center gap-4 text-xl font-extrabold uppercase tracking-widest"
              size="lg"
            >
              <ShoppingCart className="text-3xl font-bold" />
              Continuar Vendiendo
            </Button>
            <Button
              onClick={handlePause}
              variant="secondary"
              className="w-full py-8 h-auto bg-secondary/40 text-secondary-foreground border-2 border-secondary/20 rounded-large flex items-center justify-center gap-4 text-xl font-extrabold uppercase tracking-widest"
              size="lg"
            >
              <PauseCircle className="text-3xl font-bold" />
              Retomar Luego
            </Button>
          </div>
          <p className="mt-8 text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
            El pedido se encuentra en la sección 'Pendientes'
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
