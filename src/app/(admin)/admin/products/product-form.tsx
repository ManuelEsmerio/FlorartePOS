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
import { Switch } from '@/components/ui/switch';
import type { Product } from '@/lib/types';
import { CATEGORIES, OCCASIONS } from '@/lib/constants';
import { LoaderCircle } from 'lucide-react';

interface ProductFormProps {
  product?: Product;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (product: Product) => Promise<void>;
}

const defaultProduct: Omit<Product, 'id' | 'imageUrl' | 'imageHint'> = {
  name: '',
  price: 0,
  category: '',
  stock: 0,
  status: 'active',
  occasion: undefined,
};

export function ProductForm({ product, isOpen, onOpenChange, onSave }: ProductFormProps) {
  const [formData, setFormData] = useState<Omit<Product, 'id' | 'imageUrl' | 'imageHint'>>(product || defaultProduct);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setFormData(product ? { ...product } : defaultProduct);
    }
  }, [isOpen, product]);

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    const finalProduct: Product = {
      ...formData,
      id: product?.id || `prod_${Date.now()}`,
      imageUrl: product?.imageUrl || 'https://picsum.photos/seed/newproduct/400/400',
      imageHint: product?.imageHint || 'flower arrangement',
      price: Number(formData.price),
      stock: Number(formData.stock)
    };
    await onSave(finalProduct);
    setIsSaving(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{product ? 'Editar Producto' : 'Nuevo Producto'}</DialogTitle>
          <DialogDescription>
            {product ? 'Actualiza los detalles del producto.' : 'Completa la información para agregar un nuevo producto.'}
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
                <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="occasion" className="text-right">Ocasión</Label>
            <Select value={formData.occasion} onValueChange={value => handleChange('occasion', value)}>
                <SelectTrigger className="col-span-3"><SelectValue placeholder="Opcional..." /></SelectTrigger>
                <SelectContent>{OCCASIONS.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Activo</Label>
            <Switch id="status" checked={formData.status === 'active'} onCheckedChange={c => handleChange('status', c ? 'active' : 'inactive')} />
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
