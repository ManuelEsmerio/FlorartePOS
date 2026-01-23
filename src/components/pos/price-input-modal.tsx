'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Delete } from 'lucide-react';

interface PriceInputModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (newPrice: number) => void;
  itemName?: string;
}

export function PriceInputModal({ isOpen, onOpenChange, onSave, itemName }: PriceInputModalProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (isOpen) {
      setValue('');
    }
  }, [isOpen]);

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
        <DialogHeader className="text-center mb-6">
          <DialogTitle className="text-2xl font-black text-foreground mb-2">{itemName || 'Establecer Precio'}</DialogTitle>
          <DialogDescription className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">Introduce el Precio de Venta</DialogDescription>
          <div className="text-5xl font-black text-foreground flex items-center justify-center gap-1 pt-4">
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
          <Button onClick={() => handleInput('.')} variant="outline" className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all">.</Button>
          <Button onClick={() => handleInput('0')} variant="outline" className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all">0</Button>
          <Button onClick={handleDelete} variant="outline" className="h-20 bg-muted border-border rounded-2xl shadow-sm text-muted-foreground flex items-center justify-center active:bg-background active:scale-95 transition-all">
            <Delete className="h-8 w-8" />
          </Button>
        </div>
        <Button onClick={handleSave} className="w-full py-6 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all">
          Confirmar Precio
        </Button>
      </DialogContent>
    </Dialog>
  );
}
