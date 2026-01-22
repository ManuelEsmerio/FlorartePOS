'use client';

import { useState } from 'react';
import { PosHeader } from '@/components/pos/pos-header';
import { ProductGrid } from '@/components/pos/product-grid';
import { PosSidebar } from '@/components/pos/pos-sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PosFooter } from '@/components/pos/pos-footer';

export default function PosPage() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  return (
    <div className="flex h-screen flex-col">
      <PosHeader activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 flex flex-col overflow-hidden">
           <ScrollArea className="flex-1">
             <ProductGrid activeCategory={activeCategory} />
           </ScrollArea>
        </main>
        <PosSidebar />
      </div>
      <PosFooter />
    </div>
  );
}
