import { PosHeader } from '@/components/pos/pos-header';
import { ProductGrid } from '@/components/pos/product-grid';
import { PosSidebar } from '@/components/pos/pos-sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function PosPage() {
  return (
    <div className="flex h-screen">
      <main className="flex flex-1 flex-col">
        <PosHeader />
        <ScrollArea className="flex-1">
            <div className="p-6">
                <ProductGrid />
            </div>
        </ScrollArea>
      </main>
      <PosSidebar />
    </div>
  );
}
