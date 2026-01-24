'use client';
import Link from 'next/link';
import { useData } from '@/lib/data-provider';
import { formatCurrency } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function AdminReportsPage() {
  const { cashouts } = useData();
  
  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="font-display text-3xl">Reportes y Cortes de Caja</h1>
      </div>

      <div className="bg-card border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha y Hora</TableHead>
              <TableHead>Usuario</TableHead>
              <TableHead>Terminal</TableHead>
              <TableHead>Venta Total</TableHead>
              <TableHead>Efectivo Contado</TableHead>
              <TableHead>Diferencia</TableHead>
              <TableHead className="w-[100px] text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cashouts.length === 0 && (
                <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                        No hay registros de cortes de caja.
                    </TableCell>
                </TableRow>
            )}
            {cashouts.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(co => (
              <TableRow key={co.id}>
                <TableCell>
                  {new Date(co.date).toLocaleString('es-ES', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </TableCell>
                <TableCell className="font-medium">{co.staffName}</TableCell>
                <TableCell>{co.terminalId}</TableCell>
                <TableCell>{formatCurrency(co.totalSales)}</TableCell>
                <TableCell>{formatCurrency(co.physicalCount)}</TableCell>
                <TableCell>
                  <Badge variant={co.difference === 0 ? 'success' : 'destructive'}>
                    {formatCurrency(co.difference)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/reports/preview?id=${co.id}`}>
                      <Eye className="mr-2 h-4 w-4" /> Ver
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
