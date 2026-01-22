'use client';

import { useState, useEffect } from 'react';
import { Flower2, Clock } from 'lucide-react';
import { TERMINAL_ID } from '@/lib/constants';

function LiveClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    return (
        <div className="flex items-center gap-2 text-sm text-foreground/60">
            <Clock className="h-4 w-4" />
            <span>
                {time.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
            </span>
        </div>
    );
}


export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-50 via-white to-purple-50 dark:from-gray-900 dark:to-slate-900">
      <header className="flex h-20 items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <Flower2 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="font-headline text-2xl font-bold text-primary">FloraPOS</h1>
            <p className="text-xs text-muted-foreground -mt-1">Punto de Venta Profesional</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
            <p className="font-semibold text-sm bg-muted px-3 py-1 rounded-full">{TERMINAL_ID}</p>
            <LiveClock />
        </div>
      </header>
      <main className="flex flex-col items-center justify-start pt-8 px-4">
        {children}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 p-6 flex justify-between items-center text-xs text-muted-foreground">
        <div className="flex gap-6 font-medium">
            <p>SOPORTE</p>
            <p>CENTRO DE SEGURIDAD</p>
        </div>
        <p>&copy; 2024 FLORA-POS SYSTEMS</p>
      </footer>
    </div>
  )
}
