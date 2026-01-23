'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Delete, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';

interface ClearRecipeModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: () => void;
}

export function ClearRecipeModal({ isOpen, onOpenChange, onConfirm }: ClearRecipeModalProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
        <AlertDialogHeader className="flex flex-col items-center">
          <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Trash2 className="text-destructive text-5xl" />
          </div>
          <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
            ¿Deseas eliminar este arreglo?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
            Esta acción borrará todo el progreso actual y no se puede deshacer.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid grid-cols-2 gap-6 w-full">
          <AlertDialogCancel asChild>
             <Button variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border">
                CANCELAR
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={onConfirm} variant="destructive" className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-destructive/30">
                SÍ, ELIMINAR
            </Button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
