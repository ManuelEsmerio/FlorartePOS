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
import { cn } from '@/lib/utils';

interface CalculatorModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function CalculatorModal({ isOpen, onOpenChange }: CalculatorModalProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (value: string) => {
    if (result && result !== 'Error') {
      if (['/', '×', '-', '+'].includes(value)) {
        setInput(result + value);
        setResult('');
      } else {
        setInput(value);
        setResult('');
      }
    } else {
      if (result === 'Error') {
        setInput(value);
        setResult('');
      } else {
        setInput(input + value);
      }
    }
  };

  const handleClear = () => {
    setInput('');
    setResult('');
  };

  const handleCalculate = () => {
    if (!input || result) return;
    try {
      // Using eval is generally unsafe, but for this simple calculator prototype it's acceptable.
      // A production app should use a proper math expression parser.
      // eslint-disable-next-line no-eval
      const evalResult = eval(input.replace(/×/g, '*'));
      setResult(String(evalResult));
    } catch (error) {
      setResult('Error');
    }
  };

  const calcBtnStyle = "h-20 rounded-2xl text-2xl font-bold duration-100 active:scale-90 active:shadow-inner";
  const operatorBtnStyle = "bg-accent text-primary hover:bg-accent";
  const numberBtnStyle = "bg-card hover:bg-card";

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Calculadora de Venta</DialogTitle>
          <DialogDescription>
            Realiza cálculos rápidos para tu pedido.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="bg-muted rounded-2xl p-6 h-28 flex flex-col justify-end items-end shadow-inner">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Total Calculado</p>
                <p className="text-5xl font-black tracking-tighter text-foreground truncate">{result || input || '0'}</p>
            </div>
          
            <div className="grid grid-cols-4 gap-4">
                <Button variant="destructive" className={cn(calcBtnStyle, "col-span-2 hover:bg-destructive")} onClick={handleClear}>AC</Button>
                <Button variant="outline" className={cn(calcBtnStyle, operatorBtnStyle)} onClick={() => handleButtonClick('/')}>/</Button>
                <Button variant="outline" className={cn(calcBtnStyle, operatorBtnStyle)} onClick={() => handleButtonClick('×')}>×</Button>

                <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('7')}>7</Button>
                <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('8')}>8</Button>
                <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('9')}>9</Button>
                <Button variant="outline" className={cn(calcBtnStyle, operatorBtnStyle)} onClick={() => handleButtonClick('-')}>-</Button>

                <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('4')}>4</Button>
                <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('5')}>5</Button>
                <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('6')}>6</Button>
                <Button variant="outline" className={cn(calcBtnStyle, operatorBtnStyle)} onClick={() => handleButtonClick('+')}>+</Button>

                <div className="grid grid-cols-3 col-span-3 gap-4">
                    <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('1')}>1</Button>
                    <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('2')}>2</Button>
                    <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('3')}>3</Button>
                    <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle, "col-span-2")} onClick={() => handleButtonClick('0')}>0</Button>
                    <Button variant="outline" className={cn(calcBtnStyle, numberBtnStyle)} onClick={() => handleButtonClick('.')}>.</Button>
                </div>
                
                <Button variant="secondary" className={cn(calcBtnStyle, "row-span-2 h-full text-3xl hover:bg-secondary")} onClick={handleCalculate}>=</Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
