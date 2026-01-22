'use client';

import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DollarSign, Palette, Flower, Calendar, SlidersHorizontal, CheckCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { OCCASIONS } from '@/lib/constants';

const flowerTypes = ["Rosas", "Tulipanes", "Girasoles", "Lirios", "Orquídeas", "Claveles", "Margaritas"];
const colors = [
    { name: 'Red', value: 'bg-red-400', ring: 'ring-red-400' },
    { name: 'Pink', value: 'bg-pink-400', ring: 'ring-pink-400' },
    { name: 'Yellow', value: 'bg-yellow-400', ring: 'ring-yellow-400' },
    { name: 'White', value: 'bg-white border border-slate-200', ring: 'ring-slate-300' },
    { name: 'Purple', value: 'bg-purple-400', ring: 'ring-purple-400' },
    { name: 'Orange', value: 'bg-orange-400', ring: 'ring-orange-400' },
    { name: 'Blue', value: 'bg-blue-400', ring: 'ring-blue-400' },
    { name: 'Green', value: 'bg-green-400', ring: 'ring-green-400' },
    { name: 'Light Pink', value: 'bg-rose-200', ring: 'ring-rose-200' },
    { name: 'Mixed', value: 'bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500', ring: 'ring-purple-500' },
];

export interface Filters {
  priceRange: [number, number];
  occasions: string[];
  flowerTypes: string[];
  colors: string[];
}

interface FilterPanelProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filters: Filters) => void;
  initialState: Filters;
}

export function FilterPanel({ isOpen, onOpenChange, onApply, initialState }: FilterPanelProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>(initialState.priceRange);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(initialState.occasions);
  const [selectedFlowerTypes, setSelectedFlowerTypes] = useState<string[]>(initialState.flowerTypes);
  const [selectedColors, setSelectedColors] = useState<string[]>(initialState.colors);

  const handleApply = () => {
    onApply({
      priceRange,
      occasions: selectedOccasions,
      flowerTypes: selectedFlowerTypes,
      colors: selectedColors,
    });
    onOpenChange(false);
  };

  const handleClear = () => {
    setPriceRange(initialState.priceRange);
    setSelectedOccasions(initialState.occasions);
    setSelectedFlowerTypes(initialState.flowerTypes);
    setSelectedColors(initialState.colors);
    onApply(initialState);
  };

  const toggleSelection = (list: string[], item: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    const newList = list.includes(item) ? list.filter(i => i !== item) : [...list, item];
    setter(newList);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full max-w-lg p-0 flex flex-col" side="right">
        <SheetHeader className="p-6 border-b flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <SlidersHorizontal />
            </div>
            <SheetTitle className="text-2xl">Filtros</SheetTitle>
          </div>
          <Button variant="link" onClick={handleClear} className="text-muted-foreground">Limpiar</Button>
        </SheetHeader>
        <ScrollArea className="flex-1">
          <div className="p-6 space-y-10">
            <section className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2"><DollarSign className="text-primary"/>Rango de Precio</h3>
              <div className="px-2">
                <div className="flex justify-between mb-4 items-center">
                  <span className="font-bold text-muted-foreground">{formatCurrency(0)}</span>
                  <span className="font-bold text-primary bg-primary/10 px-4 py-1 rounded-full text-lg">{formatCurrency(priceRange[1])}{priceRange[1] >= 5000 ? '+' : ''}</span>
                </div>
                <Slider
                  value={[priceRange[1]]}
                  onValueChange={(value) => setPriceRange([0, value[0]])}
                  min={0}
                  max={5000}
                  step={50}
                />
              </div>
            </section>
            
            <section className="space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2"><Palette className="text-primary"/>Color del Arreglo</h3>
                <div className="grid grid-cols-5 gap-4">
                    {colors.map(color => (
                        <Button key={color.name} variant="outline" className={`w-full aspect-square rounded-2xl transition-all hover:scale-110 p-0 ${selectedColors.includes(color.name) ? `ring-2 ring-offset-2 ${color.ring}` : ''}`} onClick={() => toggleSelection(selectedColors, color.name, setSelectedColors)}>
                           <div className={`w-full h-full rounded-2xl ${color.value}`}></div>
                        </Button>
                    ))}
                </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2"><Flower className="text-primary"/>Tipo de Flor</h3>
              <div className="flex flex-wrap gap-2">
                {flowerTypes.map(type => (
                  <Button key={type} variant={selectedFlowerTypes.includes(type) ? 'secondary' : 'outline'} onClick={() => toggleSelection(selectedFlowerTypes, type, setSelectedFlowerTypes)}>{type}</Button>
                ))}
              </div>
            </section>
            
            <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2"><Calendar className="text-primary"/>Ocasión</h3>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map(occasion => (
                  <Button key={occasion} variant={selectedOccasions.includes(occasion) ? 'secondary' : 'outline'} onClick={() => toggleSelection(selectedOccasions, occasion, setSelectedOccasions)}>{occasion}</Button>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
        <SheetFooter className="p-6 border-t bg-card/50">
          <Button size="xl" className="w-full" onClick={handleApply}>
            <CheckCircle className="mr-2"/>
            Aplicar Filtros
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
