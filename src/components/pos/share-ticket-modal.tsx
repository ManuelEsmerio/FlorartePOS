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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MessageSquare, Mail, Send } from 'lucide-react';

interface ShareTicketModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  mode: 'whatsapp' | 'email';
  onSend: (value: string) => void;
}

export function ShareTicketModal({ isOpen, onOpenChange, mode, onSend }: ShareTicketModalProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (isOpen) {
      setValue('');
    }
  }, [isOpen]);

  const config = {
    whatsapp: {
      Icon: MessageSquare,
      title: 'Enviar Ticket por WhatsApp',
      description: 'Ingresa el número de teléfono del cliente (incluyendo código de país, ej: 521234567890).',
      label: 'Número de WhatsApp',
      placeholder: '521234567890',
      inputType: 'tel'
    },
    email: {
      Icon: Mail,
      title: 'Enviar Ticket por Email',
      description: 'Ingresa la dirección de correo electrónico del cliente.',
      label: 'Correo Electrónico',
      placeholder: 'cliente@ejemplo.com',
      inputType: 'email'
    }
  };

  const currentConfig = config[mode];

  const handleSend = () => {
    if (value) {
      onSend(value);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <currentConfig.Icon className="h-6 w-6 text-primary" />
            {currentConfig.title}
          </DialogTitle>
          <DialogDescription>{currentConfig.description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-2 py-4">
          <Label htmlFor="share-input">{currentConfig.label}</Label>
          <Input 
            id="share-input" 
            value={value} 
            onChange={(e) => setValue(e.target.value)} 
            placeholder={currentConfig.placeholder}
            type={currentConfig.inputType as any}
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
