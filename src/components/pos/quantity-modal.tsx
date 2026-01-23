'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Delete } from 'lucide-react';

interface QuantityModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (quantity: number) => void;
  title: string;
  initialValue?: number;
}

export function QuantityModal({ isOpen, onOpenChange, onSave, title, initialValue = 0 }: QuantityModalProps) {
  const [value, setValue] = useState(initialValue.toString());

  useEffect(() => {
    if (isOpen) {
      setValue(initialValue > 0 ? initialValue.toString() : '');
    }
  }, [isOpen, initialValue]);

  const handleInput = (digit: string) => {
    // Prevent leading zeros unless it's the only digit
    if (value === '0' && digit !== '0') {
      setValue(digit);
    } else if (value !== '0' || digit !== '0') { // allow first digit to be non-zero
        if (value.length < 5) { // Limit to 5 digits
            setValue(value + digit);
        }
    }
  };

  const handleDelete = () => {
    setValue(value.slice(0, -1));
  };
  
  const handleClear = () => {
    setValue('');
  }

  const handleSave = () => {
    onSave(parseInt(value, 10) || 0);
    onOpenChange(false);
  };
  
  const displayValue = value || '0';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] p-8 rounded-[40px]">
        <DialogHeader className="text-center mb-6">
          <DialogTitle className="text-2xl font-black text-foreground mb-2">{title}</DialogTitle>
          <DialogDescription className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">Introduce la cantidad</DialogDescription>
        </DialogHeader>

        <div className="text-7xl font-black text-foreground flex items-center justify-center gap-1 pt-4 mb-8 text-center bg-muted/50 rounded-2xl h-28 border">
            <span>{displayValue}</span>
            <span className="w-1 h-12 bg-primary ml-1 animate-pulse rounded-full"></span>
        </div>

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
            onClick={handleClear}
            variant="outline"
            className="h-20 bg-muted border-border rounded-2xl shadow-sm text-muted-foreground flex items-center justify-center active:bg-background active:scale-95 transition-all text-sm font-bold uppercase"
          >
            Limpiar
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
        <Button onClick={handleSave} className="w-full py-6 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all">
          Confirmar Cantidad
        </Button>
      </DialogContent>
    </Dialog>
  );
}

    