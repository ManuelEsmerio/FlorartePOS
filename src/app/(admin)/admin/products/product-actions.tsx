'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, LoaderCircle, Trash2 } from 'lucide-react';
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
import { ProductForm } from './product-form';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface ProductActionsProps {
  product?: Product;
  onDelete: (id: string) => Promise<void>;
  onSave: (product: Product) => Promise<void>;
}

export function ProductActions({ product, onDelete, onSave }: ProductActionsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const handleDelete = async () => {
    if (product) {
      setIsDeleting(true);
      await onDelete(product.id);
      setIsDeleting(false);
      setIsAlertOpen(false);
      toast({ title: 'Producto eliminado', description: `"${product.name}" fue eliminado.` });
    }
  };

  if (!product) { // For "Add new product" button
    return (
      <>
        <ProductForm isOpen={isFormOpen} onOpenChange={setIsFormOpen} onSave={onSave} />
        <Button onClick={() => setIsFormOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Agregar Producto
        </Button>
      </>
    );
  }

  return (
    <>
      <ProductForm isOpen={isFormOpen} onOpenChange={setIsFormOpen} product={product} onSave={onSave} />
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
            <AlertDialogHeader className="items-center">
              <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mb-8">
                <Trash2 className="text-destructive text-5xl" />
              </div>
              <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                ¿Eliminar Producto?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
                Esta acción es irreversible y eliminará permanentemente el producto "{product.name}".
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid grid-cols-2 gap-6 w-full">
                <AlertDialogCancel asChild>
                    <Button variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border" disabled={isDeleting}>
                        Cancelar
                    </Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                    <Button onClick={handleDelete} variant="destructive" className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-destructive/30" disabled={isDeleting}>
                        {isDeleting && <LoaderCircle className="mr-4 h-6 w-6 animate-spin" />}
                        {isDeleting ? 'Eliminando' : 'Sí, Eliminar'}
                    </Button>
                </AlertDialogAction>
            </div>
        </AlertDialogContent>
      </AlertDialog>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Abrir menú</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setIsFormOpen(true)}>Editar</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive focus:bg-destructive focus:text-destructive-foreground"
            onClick={() => setIsAlertOpen(true)}
          >
            Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
