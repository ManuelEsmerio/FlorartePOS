'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-provider';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Package, Users, BarChart, LogOut, Flower2, ShoppingCart, UserCircle, Sparkles } from 'lucide-react';
import { ThemeToggle } from '../shared/theme-toggle';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Componentes', icon: Sparkles },
  { href: '/admin/staff', label: 'Personal', icon: Users },
  { href: '/admin/reports', label: 'Reportes', icon: BarChart },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-card">
      <div className="flex h-20 items-center gap-2 px-6">
        <Flower2 className="h-8 w-8 text-primary" />
        <h1 className="font-display text-2xl font-bold">FloraPOS</h1>
      </div>
      <div className="flex flex-col p-4">
        <p className="px-2 text-sm font-semibold text-muted-foreground">Navegación</p>
        <nav className="mt-2 flex-grow space-y-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname.startsWith(item.href) && (item.href !== '/admin' || pathname === '/admin') ? 'secondary' : 'ghost'}
                className="w-full justify-start text-base h-12"
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4">
        <Button variant="outline" className="w-full justify-start text-base h-12 mb-4" onClick={() => router.push('/pos')}>
          <ShoppingCart className="mr-3 h-5 w-5" />
          Ir a POS
        </Button>
        <Separator />
        <div className="flex items-center gap-4 p-4 mt-2">
            <Avatar className="h-10 w-10">
                <AvatarImage src={user?.avatarUrl} alt={user?.name} data-ai-hint={user?.imageHint} />
                <AvatarFallback><UserCircle/></AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{user?.name}</p>
                <p className="text-sm text-muted-foreground">Administrador</p>
            </div>
        </div>
        <div className="flex items-center justify-between">
          <Button variant="ghost" className="w-full justify-start" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar sesión
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
