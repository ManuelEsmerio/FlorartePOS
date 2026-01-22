'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-provider';
import { ProductCard } from './product-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';
import CustomArrangementModal from './custom-arrangement-modal';

export function ProductGrid() {
  const { products } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (activeCategory === 'Todos' || product.category === activeCategory)
  );

  return (
    <>
      <CustomArrangementModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
      <div className="space-y-6">
        <div className="flex items-center gap-4">
            <div className="flex gap-2 flex-wrap">
              <Button 
                variant={activeCategory === 'Todos' ? "default" : "secondary"}
                onClick={() => setActiveCategory('Todos')}
                className="rounded-full h-10 px-6"
              >
                Todos
              </Button>
              {CATEGORIES.map(category => (
                <Button 
                  key={category} 
                  variant={activeCategory === category ? "default" : "secondary"}
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full h-10 px-6"
                >
                  {category}
                </Button>
              ))}
            </div>
        </div>
        
        <div className="flex gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Buscar productos, SKUs o arreglos [F2]"
              className="pl-12 h-12 text-base rounded-full bg-card"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="secondary" size="lg" className="h-12 rounded-full bg-card">
            <SlidersHorizontal className="mr-2 h-5 w-5" />
            Filtros
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <div
            className="col-span-1 row-span-1 flex items-center justify-center bg-card/50 rounded-2xl border-2 border-dashed border-primary/50 text-primary cursor-pointer transition-all hover:bg-primary/10 hover:shadow-lg"
            onClick={() => setIsModalOpen(true)}
          >
            <div className="text-center p-4">
              <Sparkles className="mx-auto h-10 w-10" />
              <p className="mt-2 font-semibold">Personalizado</p>
              <p className="text-xs opacity-70">[F3] CREAR ARREGLO</p>
            </div>
          </div>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
