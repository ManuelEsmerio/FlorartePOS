'use client';
import { useData } from '@/lib/data-provider';
import type { Staff } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { StaffActions } from './staff-actions';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserCircle } from 'lucide-react';
import { useCallback } from 'react';

export default function AdminStaffPage() {
  const { staff, setStaff } = useData();
  const { toast } = useToast();

  const handleSave = useCallback(async (staffToSave: Staff) => {
    // Simulate async operation
    await new Promise(res => setTimeout(res, 500));
    const exists = staff.some(p => p.id === staffToSave.id);
    setStaff(
      exists
        ? staff.map(p => (p.id === staffToSave.id ? staffToSave : p))
        : [...staff, staffToSave]
    );
    toast({ title: 'Personal guardado', description: `"${staffToSave.name}" ha sido guardado.` });
  }, [staff, setStaff, toast]);

  const handleDelete = useCallback(async (id: string) => {
    // Simulate async operation
    await new Promise(res => setTimeout(res, 500));
    setStaff(staff.filter(p => p.id !== id));
  }, [staff, setStaff]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl">Gestión de Personal</h1>
        <StaffActions onSave={handleSave} onDelete={() => {}} />
      </div>

      <div className="bg-card border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>PIN</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-[50px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {staff.map(staffMember => (
              <TableRow key={staffMember.id}>
                <TableCell>
                  <Avatar>
                    <AvatarImage src={staffMember.avatarUrl} alt={staffMember.name} data-ai-hint={staffMember.imageHint}/>
                    <AvatarFallback><UserCircle/></AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">{staffMember.name}</TableCell>
                <TableCell>{staffMember.role}</TableCell>
                <TableCell className="font-mono">••••</TableCell>
                <TableCell>
                  <Badge variant={staffMember.status === 'active' ? 'success' : 'destructive'}>
                    {staffMember.status === 'active' ? 'Activo' : 'Inactivo'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <StaffActions staffMember={staffMember} onSave={handleSave} onDelete={handleDelete} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
