'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-provider';
import { ProductCard } from './product-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CATEGORIES, OCCASIONS } from '@/lib/constants';
import CustomArrangementModal from './custom-arrangement-modal';
import { Card } from '@/components/ui/card';

export function ProductGrid() {
  const { products } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (!activeCategory || product.category === activeCategory)
  );

  return (
    <>
      <CustomArrangementModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Buscar productos..."
              className="pl-12 h-14 text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="lg" className="h-14">
            <SlidersHorizontal className="mr-2 h-5 w-5" />
            Filtros
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button 
            variant={activeCategory === null ? "default" : "secondary"}
            onClick={() => setActiveCategory(null)}
          >
            Todos
          </Button>
          {CATEGORIES.map(category => (
            <Button 
              key={category} 
              variant={activeCategory === category ? "default" : "secondary"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <Card
            className="col-span-1 row-span-1 flex items-center justify-center bg-secondary cursor-pointer transition-all hover:ring-2 hover:ring-primary hover:shadow-lg"
            onClick={() => setIsModalOpen(true)}
          >
            <div className="text-center">
              <Sparkles className="mx-auto h-12 w-12 text-primary" />
              <p className="mt-2 text-lg font-semibold">Personalizado</p>
            </div>
          </Card>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
