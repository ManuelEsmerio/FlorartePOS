'use client';

import { useState } from 'react';
import { PinPad } from './pin-pad';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockStaff } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { ShieldAlert, UserCircle } from 'lucide-react';
import type { Staff } from '@/lib/types';
import { Input } from '@/components/ui/input';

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
  
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div>
        <h3 className="mb-4 text-center font-headline text-2xl">Personal en turno hoy</h3>
        <div className="grid grid-cols-2 gap-4">
          {mockStaff.filter(s => s.status === 'active').map((staff) => (
            <Card
              key={staff.id}
              className={`cursor-pointer transition-all ${selectedStaff?.id === staff.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedStaff(staff)}
            >
              <CardContent className="flex flex-col items-center justify-center p-4">
                <Avatar className="h-20 w-20 border-2 border-secondary">
                  <AvatarImage src={staff.avatarUrl} alt={staff.name} data-ai-hint={staff.imageHint} />
                  <AvatarFallback><UserCircle className="h-12 w-12 text-muted-foreground"/></AvatarFallback>
                </Avatar>
                <p className="mt-2 font-semibold">{staff.name}</p>
                <p className="text-sm text-muted-foreground">{staff.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center">
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="text-center">
                    {selectedStaff ? `Hola, ${selectedStaff.name.split(' ')[0]}` : 'Ingresa tu PIN'}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex justify-center items-center gap-3 mb-6">
                    <Input
                        type="password"
                        readOnly
                        value={pin}
                        className="text-center tracking-[1em] text-2xl w-48"
                        placeholder="••••"
                    />
                </div>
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
