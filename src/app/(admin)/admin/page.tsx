'use client';

import { KpiCard } from '@/components/admin/kpi-card';
import { useData } from '@/lib/data-provider';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, ShoppingCart, Users, CreditCard } from 'lucide-react';

export default function AdminDashboardPage() {
    const { sales } = useData();

    const today = new Date().toDateString();
    const salesToday = sales.filter(s => new Date(s.date).toDateString() === today);

    const totalSales = salesToday.reduce((sum, s) => sum + s.total, 0);
    const totalCash = salesToday.filter(s => s.paymentMethod === 'Efectivo').reduce((sum, s) => sum + s.total, 0);
    const totalCard = salesToday.filter(s => s.paymentMethod === 'Tarjeta').reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="p-8">
      <h1 className="font-headline text-3xl mb-6">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Ventas del Día"
          value={formatCurrency(totalSales)}
          icon={DollarSign}
          description={`${salesToday.length} tickets hoy`}
        />
        <KpiCard
          title="Tickets"
          value={`+${salesToday.length}`}
          icon={ShoppingCart}
          description="Total de tickets procesados"
        />
        <KpiCard
          title="Total Efectivo"
          value={formatCurrency(totalCash)}
          icon={DollarSign}
          description="Ingresos en efectivo"
        />
        <KpiCard
          title="Total Tarjeta"
          value={formatCurrency(totalCard)}
          icon={CreditCard}
          description="Ingresos con tarjeta"
        />
      </div>
      <div className="mt-8">
        {/* Placeholder for future charts and tables */}
        <h2 className="font-headline text-2xl mb-4">Actividad Reciente</h2>
        <div className="p-8 bg-card rounded-lg border">
            <p className="text-muted-foreground">Aquí se mostrarán las ventas y actividades recientes...</p>
        </div>
      </div>
    </div>
  );
}
