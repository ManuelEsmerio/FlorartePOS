'use client';

import { useAuth } from '@/lib/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LoaderCircle } from 'lucide-react';

type Role = 'staff' | 'admin';

interface ProtectedPageProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

export function ProtectedPage({ children, allowedRoles }: ProtectedPageProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/auth');
      return;
    }

    if (!allowedRoles.includes(user.type)) {
      // Redirect to a safe default page if role is not allowed
      router.replace(user.type === 'admin' ? '/admin' : '/pos');
    }
  }, [user, loading, router, allowedRoles]);

  if (loading || !user || !allowedRoles.includes(user.type)) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-center">
        <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
        <p className="text-muted-foreground">Verificando acceso...</p>
      </div>
    );
  }

  return <>{children}</>;
}
