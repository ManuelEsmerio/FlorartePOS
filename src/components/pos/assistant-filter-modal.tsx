'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Check, Filter, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AssistantFilterModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  categories: string[];
  activeFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

export function AssistantFilterModal({
  isOpen,
  onOpenChange,
  categories,
  activeFilters,
  onFilterChange,
}: AssistantFilterModalProps) {
  const [localFilters, setLocalFilters] = useState<string[]>(activeFilters);

  useEffect(() => {
    if (isOpen) {
      setLocalFilters(activeFilters);
    }
  }, [isOpen, activeFilters]);

  const handleToggleFilter = (category: string) => {
    setLocalFilters(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleApplyFilters = () => {
    onFilterChange(localFilters);
    onOpenChange(false);
  };
  
  const handleClearFilters = () => {
    setLocalFilters([]);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 rounded-[40px] shadow-modal">
        <DialogHeader className="p-10 pb-6">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center">
                        <Filter className="text-primary text-4xl"/>
                    </div>
                    <div>
                        <DialogTitle className="text-3xl font-black text-foreground tracking-tight">Filtrar Flores</DialogTitle>
                        <DialogDescription className="text-base text-muted-foreground font-medium">
                            Selecciona una o más categorías para refinar tu búsqueda.
                        </DialogDescription>
                    </div>
                </div>
                 <DialogClose asChild>
                    <Button variant="ghost" size="icon" className="h-14 w-14 rounded-2xl"><X className="h-7 w-7"/></Button>
                 </DialogClose>
            </div>
        </DialogHeader>

        <div className="px-10 py-8 border-y">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {categories.map(category => (
                    <Button
                        key={category}
                        variant={localFilters.includes(category) ? 'secondary' : 'outline'}
                        className="h-24 rounded-2xl text-base font-bold flex flex-col gap-1 transition-all"
                        onClick={() => handleToggleFilter(category)}
                    >
                         {localFilters.includes(category) && <Check className="absolute top-3 right-3 h-5 w-5"/>}
                        <span>{category}</span>
                    </Button>
                ))}
            </div>
        </div>
        
        <DialogFooter className="p-10 flex sm:justify-between">
            <Button
                variant="outline"
                onClick={handleClearFilters}
                className="h-20 rounded-2xl text-lg font-extrabold uppercase tracking-widest"
            >
                Mostrar Todos
            </Button>
            <Button
                onClick={handleApplyFilters}
                className="h-20 rounded-2xl text-lg font-extrabold uppercase tracking-widest"
            >
                Aplicar Filtros ({localFilters.length})
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
