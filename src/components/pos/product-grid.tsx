'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-provider';
import { ProductCard } from './product-card';
import CustomArrangementModal from './custom-arrangement-modal';

interface ProductGridProps {
    activeCategory: string;
}

export function ProductGrid({ activeCategory }: ProductGridProps) {
  const { products } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (activeCategory === 'Todos' || product.category === activeCategory)
  );

  return (
    <>
      <CustomArrangementModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
      <div className="flex gap-4">
        <div className="flex-1 relative group">
          <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-deep transition-colors">search</span>
          <input 
            className="w-full bg-white border border-slate-200 rounded-2xl h-14 pl-14 pr-6 text-base focus:ring-4 focus:ring-rose-deep/10 focus:border-rose-deep/30 placeholder:text-slate-400 transition-all shadow-modern" 
            placeholder="Buscar productos, SKUs o arreglos [F2]" 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="bg-white px-6 h-14 rounded-2xl border border-slate-200 shadow-modern flex items-center gap-2 font-bold text-slate-600 hover:bg-slate-50 transition-colors">
          <span className="material-symbols-outlined text-xl">tune</span>
          Filtros
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6 overflow-y-auto no-scrollbar content-start flex-1 h-[calc(100vh-180px)]">
        <button
          className="group relative flex flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-dusty-rose bg-white hover:border-dusty-rose/70 transition-all aspect-square gap-3 shadow-modern overflow-hidden"
          onClick={() => setIsModalOpen(true)}
        >
          <div className="w-16 h-16 bg-dusty-rose/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-4xl text-dusty-rose font-bold">auto_awesome</span>
          </div>
          <div className="text-center">
            <p className="text-lg font-black text-charcoal tracking-tight">Personalizado</p>
            <p className="text-[10px] text-dusty-rose font-black uppercase tracking-widest">[F3] Crear Arreglo</p>
          </div>
        </button>
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
