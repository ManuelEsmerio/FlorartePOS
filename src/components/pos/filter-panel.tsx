'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SlidersHorizontal, CheckCircle, Flower, Package, Flower2, Sparkles } from 'lucide-react';
import { catalogItems } from '@/lib/mock-data';
import { CATEGORIES } from '@/lib/constants';

export interface Filters {
  selectedItems: string[];
}

interface FilterPanelProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filters: Filters) => void;
  initialState: Filters;
}

const groupedItems = catalogItems.reduce<Record<string, string[]>>((acc, item) => {
    if (!acc[item.category]) {
        acc[item.category] = [];
    }
    acc[item.category].push(item.name);
    return acc;
}, {});

const categoryIcons: Record<string, React.ElementType> = {
    "Flores": Flower,
    "Funerario": Package,
    "Plantas": Flower2,
    "Extras / Complementos": Sparkles,
};

export function FilterPanel({ isOpen, onOpenChange, onApply, initialState }: FilterPanelProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>(initialState.selectedItems);

  const handleApply = () => {
    onApply({ selectedItems });
    onOpenChange(false);
  };

  const handleClear = () => {
    setSelectedItems([]);
    onApply({ selectedItems: [] });
  };

  const toggleSelection = (item: string) => {
    const newList = selectedItems.includes(item) ? selectedItems.filter(i => i !== item) : [...selectedItems, item];
    setSelectedItems(newList);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0">
        <DialogHeader className="p-6 pb-0">
           <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl flex items-center gap-3">
              <SlidersHorizontal />
              Filtros de Productos
            </DialogTitle>
            <Button variant="link" onClick={handleClear} className="text-muted-foreground">Limpiar</Button>
          </div>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh]">
          <div className="p-6 space-y-10">
            {CATEGORIES.map(category => {
                const Icon = categoryIcons[category] || Package;
                const items = groupedItems[category] || [];
                if (items.length === 0) return null;

                return (
                    <section className="space-y-4" key={category}>
                      <h3 className="text-lg font-bold flex items-center gap-2"><Icon className="text-primary"/>{category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {items.map(item => (
                          <Button key={item} variant={selectedItems.includes(item) ? 'secondary' : 'outline'} onClick={() => toggleSelection(item)}>{item}</Button>
                        ))}
                      </div>
                    </section>
                )
            })}
          </div>
        </ScrollArea>
        <DialogFooter className="p-6 pt-0">
          <Button size="xl" className="w-full" onClick={handleApply}>
            <CheckCircle className="mr-2"/>
            Aplicar Filtros
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
