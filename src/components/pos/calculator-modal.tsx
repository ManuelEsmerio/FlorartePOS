'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface CalculatorModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function CalculatorModal({ isOpen, onOpenChange }: CalculatorModalProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (value: string) => {
    if (result) {
        setInput(result + value);
        setResult('');
    } else {
        setInput(input + value);
    }
  };

  const handleClear = () => {
    setInput('');
    setResult('');
  };

  const handleCalculate = () => {
    if (!input) return;
    try {
      // Using eval is generally unsafe, but for this simple calculator prototype it's acceptable.
      // A production app should use a proper math expression parser.
      // eslint-disable-next-line no-eval
      const evalResult = eval(input.replace(/x/g, '*').replace(/÷/g, '/'));
      setResult(String(evalResult));
    } catch (error) {
      setResult('Error');
    }
  };
  
  const handleBackspace = () => {
    if (result) {
        setInput('');
        setResult('');
    } else {
        setInput(input.slice(0, -1));
    }
  };

  const buttonGrid = [
    '7', '8', '9', '÷',
    '4', '5', '6', 'x',
    '1', '2', '3', '-',
    '0', '.', '=', '+',
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs">
        <DialogHeader>
          <DialogTitle>Calculadora Rápida</DialogTitle>
          <DialogDescription>
            Realiza cálculos rápidos sin salir de la pantalla de venta.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="p-4 bg-muted rounded-md text-right min-h-[80px]">
                <p className="text-sm text-muted-foreground h-6 truncate">{input || ' '}</p>
                <p className="text-3xl font-bold truncate">{result || '0'}</p>
            </div>
            <div className="grid grid-cols-4 gap-2">
                <Button variant="destructive" className="col-span-2" onClick={handleClear}>AC</Button>
                <Button variant="outline" onClick={handleBackspace}>C</Button>
                {buttonGrid.map((btn) => (
                <Button
                    key={btn}
                    variant={['÷', 'x', '-', '+', '='].includes(btn) ? 'default' : 'outline'}
                    className={btn === '=' ? 'col-span-2' : ''}
                    onClick={() => {
                    if (btn === '=') {
                        handleCalculate();
                    } else {
                        handleButtonClick(btn);
                    }
                    }}
                >
                    {btn}
                </Button>
                ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
