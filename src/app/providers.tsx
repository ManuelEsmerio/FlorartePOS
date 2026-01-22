'use client';

import { AuthProvider } from '@/lib/auth-provider';
import { CartProvider } from '@/lib/cart-provider';
import { DataProvider } from '@/lib/data-provider';
import { ThemeProvider } from '@/components/shared/theme-provider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AuthProvider>
        <DataProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
