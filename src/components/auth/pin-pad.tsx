'use client';

import { Button } from '@/components/ui/button';
import { Backspace } from 'lucide-react';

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
    <div className="grid grid-cols-3 gap-3">
      {buttons.map((digit) => (
        <Button
          key={digit}
          variant="secondary"
          size="xl"
          className="h-20 text-3xl font-bold"
          onClick={() => onInput(digit)}
        >
          {digit}
        </Button>
      ))}
      <Button
        variant="secondary"
        size="xl"
        className="h-20"
        onClick={onDelete}
        aria-label="Borrar"
      >
        <Backspace className="h-8 w-8" />
      </Button>
      <Button
        variant="secondary"
        size="xl"
        className="h-20 text-3xl font-bold"
        onClick={() => onInput('0')}
      >
        0
      </Button>
      {showEnter ? (
         <Button
            size="xl"
            className="h-20 text-xl font-bold"
            onClick={onEnter}
        >
            Entrar
        </Button>
      ) : <div />}
    </div>
  );
}
