'use client';

import { useAuth } from '@/lib/auth-provider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { LogOut, UserCircle, Bell, Settings, LifeBuoy } from 'lucide-react';
import { TERMINAL_ID, CATEGORIES } from '@/lib/constants';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface PosHeaderProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export function PosHeader({ activeCategory, setActiveCategory }: PosHeaderProps) {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-6 py-3 bg-white shrink-0 shadow-sm z-10">
      <div className="flex items-center gap-8">
        <Link href="/pos" className="flex items-center gap-3">
          <div className="text-rose-deep bg-neutral-bg p-2 rounded-2xl">
            <span className="material-symbols-outlined text-3xl">local_florist</span>
          </div>
          <h2 className="text-xl font-black tracking-tight text-charcoal">FloraPOS</h2>
        </Link>
        <div className="hidden md:flex items-center gap-2">
           <button 
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${activeCategory === 'Todos' ? 'bg-rose-deep text-white shadow-md shadow-rose-deep/20' : 'bg-white border border-slate-200 text-charcoal hover:bg-sage/10 hover:border-sage/40'}`}
              onClick={() => setActiveCategory('Todos')}
            >
              Todos
            </button>
          {CATEGORIES.map(category => (
            <button 
              key={category}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${activeCategory === category ? 'bg-rose-deep text-white shadow-md shadow-rose-deep/20' : 'bg-white border border-slate-200 text-charcoal hover:bg-sage/10 hover:border-sage/40'}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-neutral-bg hover:bg-slate-200 transition-all">
            <span className="material-symbols-outlined text-slate-500">notifications</span>
          </button>
          <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-neutral-bg hover:bg-slate-200 transition-all">
            <span className="material-symbols-outlined text-slate-500">settings</span>
          </button>
        </div>
        <div className="flex items-center gap-3 bg-neutral-bg px-3 py-1.5 rounded-2xl border border-slate-200">
            <div className="text-right">
                <p className="text-[10px] font-bold text-slate-500 leading-none">{TERMINAL_ID}</p>
                <p className="text-xs font-black text-charcoal">{user?.name}</p>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="h-9 w-9 rounded-xl bg-cover bg-center shadow-inner cursor-pointer" style={{backgroundImage: `url(${user?.avatarUrl})`}} data-ai-hint={user?.imageHint}></div>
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
