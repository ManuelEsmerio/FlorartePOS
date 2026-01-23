'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/lib/auth-provider';
import type { PettyCashItem } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import { Flower2, SprayCan, Utensils, Truck, MoreHorizontal, Delete, UserCircle, X, Briefcase } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface PettyCashFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (item: PettyCashItem) => void;
}

const expenseCategories = [
  { name: 'Insumos', icon: Flower2 },
  { name: 'Limpieza', icon: SprayCan },
  { name: 'Proveedor', icon: Briefcase },
  { name: 'Comida', icon: Utensils },
  { name: 'Transporte', icon: Truck },
  { name: 'Otro', icon: MoreHorizontal },
];

const frequentConcepts = [
  'Pago a proveedor',
  'Pago a empleado',
  'Productos de limpieza',
  'Papelería',
  'Insumos florales',
  'Transporte',
];

export function PettyCashForm({ isOpen, onOpenChange, onSave }: PettyCashFormProps) {
  const { user } = useAuth();
  const [category, setCategory] = useState('Insumos');
  const [concept, setConcept] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setCategory('Insumos');
      setConcept('');
      setAmount('');
    }
  }, [isOpen]);

  const handleNumpad = (value: string) => {
    setAmount(prev => prev + value);
  };

  const handleDecimal = () => {
    if (!amount.includes('.')) {
      setAmount(amount + '.');
    }
  };

  const handleBackspace = () => {
    setAmount(prev => prev.slice(0, -1));
  };

  const handleSave = () => {
    const numericAmount = parseFloat(amount);
    if (!category || !concept || !numericAmount || numericAmount <= 0 || !user) {
      console.error("Invalid petty cash item");
      return;
    }

    onSave({
      id: `pc_${Date.now()}`,
      category,
      concept,
      authorizedBy: user.name,
      amount: numericAmount,
      date: new Date().toISOString(),
    });
    
    onOpenChange(false);
  };
  
  const amountAsNumber = parseFloat(amount) || 0;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0" onPointerDownOutside={(e) => e.preventDefault()}>
        <div className="flex flex-col md:flex-row">
            <div className="flex-1 p-8 overflow-y-auto">
                <DialogHeader className="mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <DialogTitle className="text-3xl font-bold">Nueva Salida de Caja</DialogTitle>
                            <DialogDescription className="mt-1">Registra un gasto de forma rápida y táctil</DialogDescription>
                        </div>
                        <DialogClose asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground">
                                <X className="h-6 w-6"/>
                            </Button>
                        </DialogClose>
                    </div>
                </DialogHeader>

                <section className="mb-8">
                    <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Categoría</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {expenseCategories.map(({ name, icon: Icon }) => (
                            <Button 
                                key={name}
                                variant={category === name ? 'secondary' : 'outline'}
                                className={cn(
                                    "h-auto p-4 flex flex-col items-center gap-2 border-2",
                                    category === name && "border-secondary-foreground/20"
                                )}
                                onClick={() => setCategory(name)}
                            >
                                <Icon className={cn("h-7 w-7", category === name ? 'text-secondary-foreground' : 'text-muted-foreground')} />
                                <span className="font-medium">{name}</span>
                            </Button>
                        ))}
                    </div>
                </section>
                
                <section className="mb-8">
                    <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Concepto</label>
                    <div className="mb-4">
                        <Input 
                            placeholder="Describe el gasto..." 
                            value={concept} 
                            onChange={(e) => setConcept(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {frequentConcepts.map(c => (
                            <Button key={c} variant={concept === c ? 'default' : 'outline'} size="sm" onClick={() => setConcept(c)}>{c}</Button>
                        ))}
                    </div>
                </section>

                <section>
                    <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Autorizado por</label>
                     <Button variant="secondary" className="h-auto p-2 pr-5 border-2 border-secondary-foreground/20">
                        <Avatar className="h-10 w-10 mr-3">
                           <AvatarImage src={user?.avatarUrl} alt={user?.name} data-ai-hint={user?.imageHint} />
                           <AvatarFallback><UserCircle /></AvatarFallback>
                        </Avatar>
                        <span className="font-semibold text-secondary-foreground">{user?.name}</span>
                    </Button>
                </section>
            </div>

            <div className="w-full md:w-[380px] bg-muted/50 p-8 border-l flex flex-col">
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Monto Total</label>
                    <div className="bg-background p-6 rounded-2xl border text-right">
                        <span className="text-4xl font-bold">{formatCurrency(amountAsNumber)}</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 flex-1">
                    {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map(digit => (
                        <Button key={digit} onClick={() => handleNumpad(digit)} variant="outline" className="h-16 sm:h-20 bg-card text-2xl font-bold">{digit}</Button>
                    ))}
                    <Button onClick={handleDecimal} variant="outline" className="h-16 sm:h-20 bg-card text-2xl font-bold">.</Button>
                    <Button onClick={() => handleNumpad('0')} variant="outline" className="h-16 sm:h-20 bg-card text-2xl font-bold">0</Button>
                    <Button onClick={() => handleNumpad('00')} variant="outline" className="h-16 sm:h-20 bg-card text-xl font-bold">00</Button>
                    <Button onClick={handleBackspace} variant="outline" className="h-16 sm:h-20 bg-card flex items-center justify-center col-span-3">
                        <Delete />
                    </Button>
                </div>
                
                <div className="mt-8 flex flex-col gap-3">
                    <Button onClick={handleSave} size="lg" className="h-14 text-lg">Confirmar Salida</Button>
                    <Button onClick={() => onOpenChange(false)} variant="ghost">Cancelar</Button>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
