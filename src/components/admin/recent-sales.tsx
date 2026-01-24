'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useData } from '@/lib/data-provider';
import { formatCurrency } from '@/lib/utils';
import type { Sale } from '@/lib/types';
import { UserCircle } from 'lucide-react';

interface RecentSalesProps {
    sales: Sale[];
}

export function RecentSales({ sales }: RecentSalesProps) {
  const { staff } = useData();

  const getStaffAvatar = (staffId: string) => {
    const staffMember = staff.find(s => s.id === staffId);
    return {
        src: staffMember?.avatarUrl,
        fallback: staffMember?.name.charAt(0) || <UserCircle />,
        name: staffMember?.name || 'Desconocido',
        email: `ID: ${staffMember?.id.split('_')[1] || 'N/A'}`,
        imageHint: staffMember?.imageHint
    };
  }

  return (
    <div className="space-y-8">
      {sales.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-10">No hay ventas recientes.</p>
      ) : (
        sales.map(sale => {
          const staffInfo = getStaffAvatar(sale.staffId);
          return (
            <div key={sale.id} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarImage src={staffInfo.src} alt={staffInfo.name} data-ai-hint={staffInfo.imageHint} />
                <AvatarFallback>{staffInfo.fallback}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{staffInfo.name}</p>
                <p className="text-sm text-muted-foreground">{staffInfo.email}</p>
              </div>
              <div className="ml-auto font-medium">{formatCurrency(sale.total)}</div>
            </div>
          )
        })
      )}
    </div>
  );
}
