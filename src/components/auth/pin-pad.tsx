'use client';

import { Button } from '@/components/ui/button';
import { Delete, ArrowRight } from 'lucide-react';

interface PinPadProps {
  onInput: (digit: string) => void;
  onDelete: () => void;
  onEnter: () => void;
  showEnter?: boolean;
}

export function PinPad({ onInput, onDelete, onEnter, showEnter = true }: PinPadProps) {
  const buttons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9'
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {buttons.map((digit) => (
        <Button
          key={digit}
          variant="ghost"
          className="h-20 text-3xl font-bold bg-secondary/50 hover:bg-secondary rounded-2xl"
          onClick={() => onInput(digit)}
        >
          {digit}
        </Button>
      ))}
      <Button
        variant="ghost"
        className="h-20 bg-secondary/50 hover:bg-secondary rounded-2xl"
        onClick={onDelete}
        aria-label="Borrar"
      >
        <Delete className="h-8 w-8" />
      </Button>
      <Button
        variant="ghost"
        className="h-20 text-3xl font-bold bg-secondary/50 hover:bg-secondary rounded-2xl"
        onClick={() => onInput('0')}
      >
        0
      </Button>
      {showEnter ? (
         <Button
            className="h-20 text-xl font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={onEnter}
        >
            <ArrowRight className="h-8 w-8"/>
        </Button>
      ) : <div />}
    </div>
  );
}
