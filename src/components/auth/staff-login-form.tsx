'use client';

import { useState } from 'react';
import { PinPad } from './pin-pad';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockStaff } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { UserCircle } from 'lucide-react';
import type { Staff } from '@/lib/types';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function StaffLoginForm() {
  const [pin, setPin] = useState('');
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const { login } = useAuth();
  const { toast } = useToast();

  const handleInput = (digit: string) => {
    if (pin.length < 4) {
      setPin(pin + digit);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const handleEnter = () => {
    if (pin.length < 4) return;
    
    const loggedInStaff = login(pin);
    if (!loggedInStaff) {
      toast({
        variant: 'destructive',
        title: 'Error de acceso',
        description: 'PIN inválido. Por favor, intenta de nuevo.',
      });
      setPin('');
    } else if (selectedStaff && selectedStaff.id !== loggedInStaff.id) {
        toast({
            variant: 'destructive',
            title: 'PIN no coincide',
            description: `El PIN no corresponde a ${selectedStaff.name}.`,
          });
          setPin('');
    }
  };
  
  const activeStaff = mockStaff.filter(s => s.status === 'active');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">En turno hoy</h3>
        <div className="space-y-3">
          {activeStaff.map((staff) => (
            <Card
              key={staff.id}
              className={`cursor-pointer transition-all p-4 flex items-center gap-4 rounded-2xl ${selectedStaff?.id === staff.id ? 'ring-2 ring-primary bg-primary/10' : 'bg-card'}`}
              onClick={() => setSelectedStaff(staff)}
            >
              <Avatar className="h-12 w-12 border-2 border-secondary">
                <AvatarImage src={staff.avatarUrl} alt={staff.name} data-ai-hint={staff.imageHint} />
                <AvatarFallback><UserCircle className="h-8 w-8 text-muted-foreground"/></AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{staff.name}</p>
                <p className="text-sm text-muted-foreground">{staff.role}</p>
              </div>
            </Card>
          ))}
        </div>
        <Alert className="bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/30 dark:border-blue-500/30 dark:text-blue-300">
            <AlertDescription>
                ¡Bienvenido! Usa el teclado de la derecha para un acceso rápido a tu terminal.
            </AlertDescription>
        </Alert>
      </div>
      <div className="flex flex-col items-center">
        <Card className="w-full max-w-sm bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">Acceso de Personal</CardTitle>
                <div className="flex justify-center items-center gap-2 mt-2">
                    <div className={`h-3 w-3 rounded-full transition-colors ${pin.length > 0 ? 'bg-primary' : 'bg-muted'}`}></div>
                    <div className={`h-3 w-3 rounded-full transition-colors ${pin.length > 1 ? 'bg-primary' : 'bg-muted'}`}></div>
                    <div className={`h-3 w-3 rounded-full transition-colors ${pin.length > 2 ? 'bg-primary' : 'bg-muted'}`}></div>
                    <div className={`h-3 w-3 rounded-full transition-colors ${pin.length > 3 ? 'bg-primary' : 'bg-muted'}`}></div>
                </div>
            </CardHeader>
            <CardContent>
                <PinPad
                    onInput={handleInput}
                    onDelete={handleDelete}
                    onEnter={handleEnter}
                />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
