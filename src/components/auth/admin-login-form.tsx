'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, BarChart2, Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function AdminLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Portal de Gestión</p>
          <h2 className="font-headline text-5xl">Bienvenido de nuevo a la Oficina.</h2>
        </div>
        <Card className="bg-card/60">
            <CardContent className="p-4 flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg"><BarChart2 className="h-6 w-6 text-primary"/></div>
                <div>
                    <p className="font-semibold">Análisis en Tiempo Real</p>
                    <p className="text-sm text-muted-foreground">Ver tendencias de ventas y rendimiento de la tienda.</p>
                </div>
            </CardContent>
        </Card>
        <Alert className="bg-green-50 border-green-200 text-green-800 dark:bg-green-900/30 dark:border-green-500/30 dark:text-green-300">
            <AlertCircle className="h-4 w-4 !text-green-500" />
            <AlertDescription>
              El acceso de administrador otorga control total sobre el inventario, los precios y los horarios del personal. Por favor, asegúrese de que sus credenciales de inicio de sesión se mantengan seguras.
            </AlertDescription>
        </Alert>
      </div>

      <div>
        <Card className="w-full max-w-md mx-auto bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl">Acceso de Admin</CardTitle>
                <CardDescription>Ingresa tus credenciales para gestionar FloraPOS.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs uppercase font-semibold text-muted-foreground">ID de Usuario o Email</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="admin@florarte.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="pl-10 h-12"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-10 h-12"
                            />
                            <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </Button>
                        </div>
                         <div className="text-right">
                            <Button variant="link" type="button" className="text-xs h-auto p-0">¿Olvidaste tu contraseña?</Button>
                        </div>
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                        <LogIn className="mr-2 h-5 w-5"/>
                        Inicio de Sesión Seguro
                    </Button>
                </form>
            </CardContent>
        </Card>
    </div>
    </div>
  );
}
