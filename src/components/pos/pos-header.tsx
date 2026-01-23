'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-provider';
import { useData } from '@/lib/data-provider';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  LogOut,
  Settings,
  LifeBuoy,
  Flower2,
  PanelLeft,
  Receipt,
  Calculator,
  AlertTriangle,
} from 'lucide-react';
import { TERMINAL_ID, CATEGORIES } from '@/lib/constants';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ThemeToggle } from '../shared/theme-toggle';
import { CalculatorModal } from './calculator-modal';

interface PosHeaderProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export function PosHeader({ activeCategory, setActiveCategory }: PosHeaderProps) {
  const { user, logout } = useAuth();
  const { cashouts } = useData();
  const router = useRouter();
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  const handleLogoutClick = () => {
    if (!user) {
        logout();
        return;
    }
    // Admin users don't do cashouts from the POS, so they can log out directly.
    if (user.type === 'admin') {
        logout();
        return;
    }

    const today = new Date().toDateString();
    const hasMadeCashoutToday = cashouts.some(
        co => co.staffId === user.id && new Date(co.date).toDateString() === today
    );

    if (hasMadeCashoutToday) {
        logout();
    } else {
        setIsLogoutConfirmOpen(true);
    }
  };


  return (
    <>
      <CalculatorModal
        isOpen={isCalculatorOpen}
        onOpenChange={setIsCalculatorOpen}
      />
      <AlertDialog open={isLogoutConfirmOpen} onOpenChange={setIsLogoutConfirmOpen}>
        <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
            <AlertDialogHeader className="items-center">
                <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mb-8">
                    <AlertTriangle className="text-destructive text-5xl" />
                </div>
                <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                    ¿Cerrar Sesión sin Corte de Caja?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
                    Es muy importante realizar tu corte de caja antes de terminar el turno. Cerrar sesión sin hacerlo podría llevar a <strong>sanciones administrativas</strong>.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid grid-cols-2 gap-6 w-full">
                <AlertDialogCancel asChild>
                    <Button variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border">
                        Cancelar
                    </Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                    <Button onClick={logout} variant="destructive" className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-destructive/30">
                        Sí, Cerrar Sesión
                    </Button>
                </AlertDialogAction>
            </div>
        </AlertDialogContent>
      </AlertDialog>

      <header className="flex items-center justify-between border-b px-6 py-3 bg-card shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-8">
          <Link href="/pos" className="flex items-center gap-3">
            <div className="text-primary bg-primary/10 p-2 rounded-2xl">
              <Flower2 className="text-3xl" />
            </div>
            <h2 className="text-xl font-black tracking-tight">FloraPOS</h2>
          </Link>
          <div className="hidden md:flex items-center gap-2 flex-wrap">
            <Button
              variant={activeCategory === 'Todos' ? 'default' : 'outline'}
              className="rounded-full text-xs font-bold"
              onClick={() => setActiveCategory('Todos')}
            >
              Todos
            </Button>
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                className="rounded-full text-xs font-bold"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCalculatorOpen(true)}
            >
              <Calculator />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/pos/cashout')}
            >
              <Receipt />
            </Button>
          </div>
          <div className="flex items-center gap-3 bg-muted px-3 py-1.5 rounded-2xl border">
            <div className="text-right">
              <p className="text-[10px] font-bold text-muted-foreground leading-none">
                {TERMINAL_ID}
              </p>
              <p className="text-xs font-black">{user?.name}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div
                  className="h-9 w-9 rounded-xl bg-cover bg-center shadow-inner cursor-pointer"
                  style={{ backgroundImage: `url(${user?.avatarUrl})` }}
                  data-ai-hint={user?.imageHint}
                ></div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.type === 'admin'
                        ? 'Administrador'
                        : (user as any)?.role}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/pos/cashout')}>
                  <Receipt className="mr-2 h-4 w-4" />
                  <span>Corte de Caja</span>
                </DropdownMenuItem>
                <DropdownMenuItem disabled>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Configuración</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/pos/help')}>
                  <LifeBuoy className="mr-2 h-4 w-4" />
                  <span>Ayuda</span>
                </DropdownMenuItem>
                {user?.type === 'admin' && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => router.push('/admin')}>
                      <PanelLeft className="mr-2 h-4 w-4" />
                      <span>Panel de Admin</span>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogoutClick}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
    </>
  );
}
