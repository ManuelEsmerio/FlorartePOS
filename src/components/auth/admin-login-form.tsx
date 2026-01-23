'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { Info } from 'lucide-react';
import { PinPad } from './pin-pad';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription } from '@/components/ui/alert';

const PinInputDisplay = ({ label, value, length, isActive, onClick, showValue = false }: { label: string, value: string, length: number, isActive: boolean, onClick: () => void, showValue?: boolean }) => {
  const displayChars = Array.from({ length });
  const valueChars = value.split('');

  return (
    <div onClick={onClick} className={cn("cursor-pointer rounded-2xl border-2 p-4 transition-all", isActive ? "border-primary bg-primary/5" : "border-input bg-card hover:bg-muted/50")}>
      <Label className="text-xs uppercase font-semibold text-muted-foreground">{label}</Label>
      <div className="flex items-center justify-center gap-2 h-12">
        {displayChars.map((_, index) => (
          <div key={index} className="flex-1 flex items-center justify-center">
            {index < valueChars.length ? (
              showValue ? (
                <span className="text-3xl font-mono font-bold">{valueChars[index]}</span>
              ) : (
                <div className="h-4 w-4 rounded-full bg-foreground" />
              )
            ) : (
              <div className="h-1 w-4 rounded-full bg-input" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};


export function AdminLoginForm() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [activeField, setActiveField] = useState<'userId' | 'password'>('userId');

  const { loginAdmin } = useAuth();
  const { toast } = useToast();

  const handleInput = (digit: string) => {
    if (activeField === 'userId' && userId.length < 7) {
      setUserId(userId + digit);
    } else if (activeField === 'password' && password.length < 4) {
      setPassword(password + digit);
    }
  };

  const handleDelete = () => {
    if (activeField === 'userId') {
      setUserId(userId.slice(0, -1));
    } else {
      setPassword(password.slice(0, -1));
    }
  };

  const handleSubmit = () => {
    if (userId.length !== 7 || password.length !== 4) {
        toast({
            variant: 'destructive',
            title: 'Datos incompletos',
            description: 'Por favor, introduce un ID y PIN válidos.',
        });
        return;
    }
    const success = loginAdmin(userId, password);
    if (!success) {
      toast({
        variant: 'destructive',
        title: 'Error de autenticación',
        description: 'El ID de usuario o el PIN son incorrectos.',
      });
      setUserId('');
      setPassword('');
      setActiveField('userId');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="hidden md:block space-y-6">
            <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Portal de Gestión</p>
                <h2 className="font-display text-5xl">Bienvenido de nuevo a la Oficina.</h2>
            </div>
             <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                El acceso de administrador otorga control total sobre el inventario, el personal y los reportes. Utiliza el teclado numérico para un acceso seguro.
                </AlertDescription>
            </Alert>
        </div>

      <Card className="w-full max-w-sm mx-auto">
          <CardHeader className="text-center">
              <CardTitle className="font-display text-3xl">Acceso de Admin</CardTitle>
              <CardDescription>Introduce tu ID de usuario y tu PIN.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <PinInputDisplay
                label="ID de Usuario (7 dígitos)"
                value={userId}
                length={7}
                isActive={activeField === 'userId'}
                onClick={() => setActiveField('userId')}
                showValue={true}
              />
              <PinInputDisplay
                label="PIN (4 dígitos)"
                value={password}
                length={4}
                isActive={activeField === 'password'}
                onClick={() => setActiveField('password')}
              />
            </div>

            <PinPad
                onInput={handleInput}
                onDelete={handleDelete}
                onEnter={handleSubmit}
            />
          </CardContent>
      </Card>
    </div>
  );
}
