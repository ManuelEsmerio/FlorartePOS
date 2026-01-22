'use client';

import { useAuth } from '@/lib/auth-provider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { LogOut, UserCircle, Flower2, Bell, Settings, LifeBuoy } from 'lucide-react';
import { TERMINAL_ID } from '@/lib/constants';
import Link from 'next/link';
import { Separator } from '../ui/separator';
import { useRouter } from 'next/navigation';


export function PosHeader() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <header className="flex h-20 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-3">
        <Link href="/pos" className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
              <Flower2 className="h-7 w-7 text-primary" />
          </div>
          <h1 className="font-headline text-2xl font-bold text-gray-800">FloraPOS</h1>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>

        <Separator orientation="vertical" className="h-8 mx-2" />

        <div className="flex items-center gap-3">
            <div className="text-right">
                <p className="text-xs font-semibold text-muted-foreground">{TERMINAL_ID}</p>
                <p className="text-sm font-bold">{user?.name}</p>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-11 w-11 rounded-full p-0">
                        <Avatar className="h-11 w-11 border-2 border-primary/50">
                            <AvatarImage src={user?.avatarUrl} alt={user?.name} data-ai-hint={user?.imageHint} />
                            <AvatarFallback>
                                <UserCircle className="h-8 w-8" />
                            </AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">{user?.name}</p>
                            <p className="text-xs leading-none text-muted-foreground">
                                {user?.type === 'admin' ? 'Administrador' : (user as any)?.role}
                            </p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                     <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Configuración</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <LifeBuoy className="mr-2 h-4 w-4" />
                        <span>Ayuda</span>
                    </DropdownMenuItem>
                    {user?.type === 'admin' && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => router.push('/admin')}>
                          <span>Panel de Admin</span>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Cerrar Sesión</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
