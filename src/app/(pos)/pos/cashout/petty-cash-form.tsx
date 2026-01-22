'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/lib/auth-provider';
import type { PettyCashItem } from '@/lib/types';

interface PettyCashFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (item: PettyCashItem) => void;
}

const expenseCategories = ['Proveedor', 'Transporte', 'Suministros', 'Mantenimiento', 'Otro'];

export function PettyCashForm({ isOpen, onOpenChange, onSave }: PettyCashFormProps) {
  const { user } = useAuth();
  const [category, setCategory] = useState('');
  const [concept, setConcept] = useState('');
  const [amount, setAmount] = useState('');

  const handleSave = () => {
    if (!category || !concept || !amount || parseFloat(amount) <= 0 || !user) {
      // Maybe show a toast?
      return;
    }

    onSave({
      id: `pc_${Date.now()}`,
      category,
      concept,
      authorizedBy: user.name,
      amount: parseFloat(amount),
      date: new Date().toISOString(),
    });

    // Reset form and close
    setCategory('');
    setConcept('');
    setAmount('');
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Nueva Salida de Efectivo</DialogTitle>
          <DialogDescription>
            Registra un gasto o salida de dinero de la caja.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">Categoría</Label>
            <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="col-span-3"><SelectValue placeholder="Seleccionar..." /></SelectTrigger>
                <SelectContent>{expenseCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="concept" className="text-right">Concepto</Label>
            <Input id="concept" value={concept} onChange={e => setConcept(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">Monto</Label>
            <Input id="amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Autorizado</Label>
            <p className="col-span-3 text-sm font-medium text-muted-foreground">{user?.name}</p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleSave}>Guardar Salida</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
