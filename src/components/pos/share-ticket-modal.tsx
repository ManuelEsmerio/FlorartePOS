'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MessageSquare, Mail, Send, X, Delete } from 'lucide-react';

interface ShareTicketModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  mode: 'whatsapp' | 'email';
  onSend: (value: string) => void;
}

export function ShareTicketModal({ isOpen, onOpenChange, mode, onSend }: ShareTicketModalProps) {
  const [value, setValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('52');

  useEffect(() => {
    if (isOpen) {
      // Reset values when modal opens
      setValue('');
      setPhoneValue('52');
    }
  }, [isOpen]);

  // Keypad logic
  const handleAppend = (num: string) => {
    if (phoneValue.length < 15) {
      setPhoneValue(prev => prev + num);
    }
  };
  const handleBackspace = () => {
    setPhoneValue(prev => prev.slice(0, -1));
  };
  const handleClear = () => {
    setPhoneValue('');
  };

  const handleSend = () => {
    const finalValue = mode === 'whatsapp' ? phoneValue : value;
    if (finalValue) {
      onSend(finalValue);
      onOpenChange(false);
    }
  };

  if (mode === 'email') {
    // Original simple modal for email
    const config = {
      Icon: Mail,
      title: 'Enviar Ticket por Email',
      description: 'Ingresa la dirección de correo electrónico del cliente.',
      label: 'Correo Electrónico',
      placeholder: 'cliente@ejemplo.com',
      inputType: 'email',
    };

    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <config.Icon className="h-6 w-6 text-primary" />
              {config.title}
            </DialogTitle>
            <DialogDescription>{config.description}</DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-4">
            <Label htmlFor="share-input">{config.label}</Label>
            <Input
              id="share-input"
              value={value}
              onChange={e => setValue(e.target.value)}
              placeholder={config.placeholder}
              type={config.inputType as any}
            />
          </div>
          <Button onClick={handleSend} className="w-full" disabled={!value}>
            <Send className="mr-2" />
            Enviar
          </Button>
        </DialogContent>
      </Dialog>
    );
  }

  // New full-touch modal for WhatsApp
  const keypadButtons = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 rounded-[32px] border-none shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Enviar Ticket por WhatsApp</DialogTitle>
          <DialogDescription>
            Ingresa el número de teléfono del cliente para enviar el ticket de compra a través de WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <div className="p-8 pb-4 flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
              <MessageSquare className="text-primary text-3xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Enviar Ticket</h1>
              <p className="text-sm text-muted-foreground">por WhatsApp</p>
            </div>
          </div>
          <DialogClose asChild>
            <Button variant="ghost" className="p-2 hover:bg-muted rounded-full transition-colors">
              <X className="text-muted-foreground text-3xl" />
            </Button>
          </DialogClose>
        </div>
        <div className="px-8 py-4">
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Ingresa el número de teléfono del cliente (incluyendo código de país, ej:{' '}
            <span className="font-mono font-medium text-foreground/80">521234567890</span>).
          </p>
          <div className="relative mb-8">
            <Label className="absolute -top-3 left-4 px-2 bg-card text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Número de WhatsApp
            </Label>
            <div className="w-full h-20 flex items-center px-6 rounded-2xl border-2 border-muted/50 bg-muted/30 text-3xl font-medium tracking-widest text-foreground overflow-hidden">
              <span>{phoneValue}</span>
              <span className="w-[2px] h-8 bg-primary ml-1 animate-pulse"></span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {keypadButtons.map(num => (
              <Button
                key={num}
                onClick={() => handleAppend(num)}
                variant="outline"
                className="keypad-button h-16 text-2xl font-semibold bg-card hover:bg-muted border-muted/50 rounded-2xl active:scale-95 active:bg-muted"
              >
                {num}
              </Button>
            ))}
            <Button
              onClick={handleClear}
              variant="ghost"
              className="keypad-button h-16 text-sm font-bold bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl text-rose-500 uppercase tracking-tighter active:scale-95 active:bg-rose-100"
            >
              Limpiar
            </Button>
            <Button
              onClick={() => handleAppend('0')}
              variant="outline"
              className="keypad-button h-16 text-2xl font-semibold bg-card hover:bg-muted border-muted/50 rounded-2xl active:scale-95 active:bg-muted"
            >
              0
            </Button>
            <Button
              onClick={handleBackspace}
              variant="outline"
              className="keypad-button h-16 bg-muted/50 hover:bg-muted border-muted/50 rounded-2xl active:scale-95 active:bg-muted"
            >
              <Delete className="text-2xl" />
            </Button>
          </div>
          <Button
            onClick={handleSend}
            className="group w-full bg-primary hover:bg-primary/90 text-primary-foreground h-16 rounded-[20px] font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
          >
            <Send className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            Enviar Ticket
          </Button>
        </div>
        <div className="h-6"></div>
      </DialogContent>
    </Dialog>
  );
}
