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
import type { Staff } from '@/lib/types';
import { generatePIN } from '@/lib/utils';
import { RefreshCw, LoaderCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface StaffFormProps {
  staffMember?: Staff;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (staffMember: Staff) => Promise<void>;
}

const defaultStaff: Omit<Staff, 'id' | 'avatarUrl' | 'imageHint'> = {
  name: '',
  pin: generatePIN(),
  role: 'Vendedor',
  status: 'active',
};

export function StaffForm({ staffMember, isOpen, onOpenChange, onSave }: StaffFormProps) {
  const [formData, setFormData] = useState<Omit<Staff, 'id' | 'avatarUrl' | 'imageHint'>>(staffMember || defaultStaff);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setFormData(staffMember ? { ...staffMember } : { ...defaultStaff, pin: generatePIN() });
    }
  }, [isOpen, staffMember]);

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    const avatar = PlaceHolderImages.find(i => i.id === 'avatar_03')!;
    const finalStaff: Staff = {
      ...formData,
      id: staffMember?.id || `staff_${Date.now()}`,
      avatarUrl: staffMember?.avatarUrl || avatar.imageUrl,
      imageHint: staffMember?.imageHint || avatar.imageHint,
    };
    await onSave(finalStaff);
    setIsSaving(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{staffMember ? 'Editar Personal' : 'Nuevo Personal'}</DialogTitle>
          <DialogDescription>
            {staffMember ? 'Actualiza los detalles del miembro del personal.' : 'Completa la información para agregar un nuevo miembro.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nombre</Label>
            <Input id="name" value={formData.name} onChange={e => handleChange('name', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="pin" className="text-right">PIN</Label>
            <div className="col-span-3 flex items-center gap-2">
                <Input id="pin" value={formData.pin} readOnly />
                <Button variant="outline" size="icon" onClick={() => handleChange('pin', generatePIN())}><RefreshCw className="h-4 w-4"/></Button>
            </div>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">Rol</Label>
            <Select value={formData.role} onValueChange={value => handleChange('role', value)}>
                <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="Vendedor">Vendedor</SelectItem><SelectItem value="Gerente">Gerente</SelectItem></SelectContent>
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
