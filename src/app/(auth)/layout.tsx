'use client';

import { Flower2 } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/theme-toggle';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen w-full bg-background">
      <header className="flex h-20 items-center justify-between px-8 border-b">
        <div className="flex items-center gap-3">
          <Flower2 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="font-display text-2xl font-bold text-primary">FloraPOS</h1>
            <p className="text-xs text-muted-foreground -mt-1">Punto de Venta Profesional</p>
          </div>
        </div>
        <ThemeToggle />
      </header>
      <main className="flex flex-col items-center justify-start pt-8 px-4">
        {children}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 p-4 flex justify-center items-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} FLORA-POS SYSTEMS</p>
      </footer>
    </div>
  )
}
