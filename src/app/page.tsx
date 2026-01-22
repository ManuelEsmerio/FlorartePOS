'use client';

import { useAuth } from '@/lib/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LoaderCircle } from 'lucide-react';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!user) {
      router.replace('/auth');
    } else if (user.type === 'admin') {
      router.replace('/admin');
    } else {
      router.replace('/pos');
    }
  }, [user, loading, router]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-center">
      <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
      <h1 className="font-headline text-2xl font-bold text-primary">FloraPOS</h1>
      <p className="text-muted-foreground">Cargando...</p>
    </div>
  );
}
