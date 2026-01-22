'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Delete } from 'lucide-react';

interface BudgetModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (newBudget: number) => void;
  currentBudget: number;
}

export function BudgetModal({ isOpen, onOpenChange, onSave, currentBudget }: BudgetModalProps) {
  const [value, setValue] = useState(currentBudget.toString());

  useEffect(() => {
    if (isOpen) {
      setValue(currentBudget > 0 ? currentBudget.toString() : '');
    }
  }, [isOpen, currentBudget]);

  const handleInput = (digit: string) => {
    if (digit === '.' && value.includes('.')) return;
    setValue(value + digit);
  };

  const handleDelete = () => {
    setValue(value.slice(0, -1));
  };

  const handleSave = () => {
    onSave(parseFloat(value) || 0);
    onOpenChange(false);
  };

  const displayValue = () => {
    if (value === '') return '0';
    if (value.endsWith('.') || value === '0.') return value;
    return parseFloat(value).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] p-8 rounded-[40px]">
        <DialogHeader className="text-center mb-8">
          <DialogTitle className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">
            Editar Presupuesto
          </DialogTitle>
          <div className="text-5xl font-black text-foreground flex items-center justify-center gap-1">
            <span className="text-primary text-4xl">$</span>
            <span>{displayValue()}</span>
            <span className="w-1 h-10 bg-primary ml-1 animate-pulse rounded-full"></span>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <Button
              key={digit}
              onClick={() => handleInput(digit)}
              variant="outline"
              className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all"
            >
              {digit}
            </Button>
          ))}
          <Button
            onClick={() => handleInput('.')}
            variant="outline"
            className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all"
          >
            .
          </Button>
          <Button
            onClick={() => handleInput('0')}
            variant="outline"
            className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all"
          >
            0
          </Button>
          <Button
            onClick={handleDelete}
            variant="outline"
            className="h-20 bg-muted border-border rounded-2xl shadow-sm text-muted-foreground flex items-center justify-center active:bg-background active:scale-95 transition-all"
          >
            <Delete className="h-8 w-8" />
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="py-5 bg-muted text-muted-foreground rounded-2xl font-black uppercase tracking-widest active:scale-95 transition-all"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            className="py-5 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all"
          >
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
