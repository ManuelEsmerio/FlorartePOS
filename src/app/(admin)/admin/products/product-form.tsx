'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { FlowerStem } from '@/lib/types';
import { STEM_CATEGORIES } from '@/lib/constants';
import { LoaderCircle } from 'lucide-react';

interface ProductFormProps {
  stem?: FlowerStem;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (stem: FlowerStem) => Promise<void>;
}

const defaultStem: Omit<FlowerStem, 'id' | 'imageUrl' | 'imageHint'> = {
  name: '',
  price: 0,
  category: 'Rosa',
  stock: 0,
};

export function ProductForm({ stem, isOpen, onOpenChange, onSave }: ProductFormProps) {
  const [formData, setFormData] = useState<Omit<FlowerStem, 'id' | 'imageUrl' | 'imageHint'>>(stem || defaultStem);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setFormData(stem ? { ...stem } : defaultStem);
    }
  }, [isOpen, stem]);

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    const finalStem: FlowerStem = {
      ...formData,
      id: stem?.id || `stem_${Date.now()}`,
      imageUrl: stem?.imageUrl || 'https://picsum.photos/seed/newstem/400/400',
      imageHint: stem?.imageHint || 'flower stem',
      price: Number(formData.price),
      stock: Number(formData.stock)
    };
    await onSave(finalStem);
    setIsSaving(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{stem ? 'Editar Componente' : 'Nuevo Componente'}</DialogTitle>
          <DialogDescription>
            {stem ? 'Actualiza los detalles del componente.' : 'Completa la información para agregar un nuevo componente para el asistente.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nombre</Label>
            <Input id="name" value={formData.name} onChange={e => handleChange('name', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right">Precio</Label>
            <Input id="price" type="number" value={formData.price} onChange={e => handleChange('price', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="stock" className="text-right">Stock</Label>
            <Input id="stock" type="number" value={formData.stock} onChange={e => handleChange('stock', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">Categoría</Label>
            <Select value={formData.category} onValueChange={value => handleChange('category', value)}>
                <SelectTrigger className="col-span-3"><SelectValue placeholder="Seleccionar..." /></SelectTrigger>
                <SelectContent>{STEM_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
            {isSaving ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
