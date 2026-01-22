'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';

export function AdminLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginAdmin } = useAuth();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(email, password);
    if (!success) {
      toast({
        variant: 'destructive',
        title: 'Error de autenticación',
        description: 'El correo o la contraseña son incorrectos.',
      });
    }
  };

  return (
    <div className="flex justify-center">
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Acceso de Administrador</CardTitle>
                <CardDescription>Ingresa tus credenciales para administrar el sistema.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                        id="email"
                        type="email"
                        placeholder="admin@florarte.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <Input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                        Iniciar sesión
                    </Button>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
