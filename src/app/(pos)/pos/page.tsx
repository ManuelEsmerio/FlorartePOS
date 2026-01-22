import { PosHeader } from '@/components/pos/pos-header';
import { ProductGrid } from '@/components/pos/product-grid';
import { PosSidebar } from '@/components/pos/pos-sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PosFooter } from '@/components/pos/pos-footer';

export default function PosPage() {
  return (
    <div className="flex h-screen flex-col">
      <PosHeader />
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1">
          <ScrollArea className="h-full">
              <div className="p-6">
                  <ProductGrid />
              </div>
          </ScrollArea>
        </main>
        <PosSidebar />
      </div>
      <PosFooter />
    </div>
  );
}
