'use client';

import { KpiCard } from '@/components/admin/kpi-card';
import { SalesChart } from '@/components/admin/sales-chart';
import { RecentSales } from '@/components/admin/recent-sales';
import { useData } from '@/lib/data-provider';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, Users, CreditCard, Wallet, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useMemo } from 'react';

export default function AdminDashboardPage() {
    const { sales, staff } = useData();

    const now = useMemo(() => new Date(), []);

    const processSalesData = (sales: any[], startDate: Date, endDate: Date, unit: 'day' | 'month' | 'week') => {
        const filteredSales = sales.filter(s => {
            const saleDate = new Date(s.date);
            return saleDate >= startDate && saleDate <= endDate;
        });

        if (unit === 'week') {
            const dailyTotals = eachDayOfInterval({ start: startDate, end: endDate }).map(day => {
                const daySales = filteredSales.filter(s => new Date(s.date).toDateString() === day.toDateString());
                const total = daySales.reduce((sum, s) => sum + s.total, 0);
                return { name: format(day, 'EEE', { locale: es }), total };
            });
            return dailyTotals;
        }
        
        // This is a simplified view for month - could be expanded to group by week
        if (unit === 'month') {
             const weeklyTotals = [
                { name: 'Sem 1', total: 0 }, { name: 'Sem 2', total: 0 }, { name: 'Sem 3', total: 0 }, { name: 'Sem 4', total: 0 }
            ];
            filteredSales.forEach(sale => {
                const weekOfMonth = Math.floor((new Date(sale.date).getDate() - 1) / 7);
                if(weeklyTotals[weekOfMonth]) {
                    weeklyTotals[weekOfMonth].total += sale.total;
                }
            });
            return weeklyTotals;
        }

        return []; // Default for 'day' or other cases
    };

    const salesToday = useMemo(() => sales.filter(s => new Date(s.date).toDateString() === now.toDateString()), [sales, now]);
    const salesThisWeek = useMemo(() => sales.filter(s => {
        const saleDate = new Date(s.date);
        return saleDate >= startOfWeek(now) && saleDate <= endOfWeek(now);
    }), [sales, now]);
    const salesThisMonth = useMemo(() => sales.filter(s => {
        const saleDate = new Date(s.date);
        return saleDate >= startOfMonth(now) && saleDate <= endOfMonth(now);
    }), [sales, now]);

    const totalSalesToday = useMemo(() => salesToday.reduce((sum, s) => sum + s.total, 0), [salesToday]);
    const totalSalesWeek = useMemo(() => salesThisWeek.reduce((sum, s) => sum + s.total, 0), [salesThisWeek]);
    const totalSalesMonth = useMemo(() => salesThisMonth.reduce((sum, s) => sum + s.total, 0), [salesThisMonth]);

    const salesChartDataWeek = useMemo(() => processSalesData(sales, startOfWeek(now), endOfWeek(now), 'week'), [sales, now]);
    const salesChartDataMonth = useMemo(() => processSalesData(sales, startOfMonth(now), endOfMonth(now), 'month'), [sales, now]);

    const recentSales = useMemo(() => sales.slice(-5).reverse(), [sales]);

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        </div>
        <Tabs defaultValue="week" className="space-y-4">
            <TabsList>
                <TabsTrigger value="week">Semana</TabsTrigger>
                <TabsTrigger value="month">Mes</TabsTrigger>
                <TabsTrigger value="day" disabled>Día</TabsTrigger>
            </TabsList>
            <TabsContent value="week" className="space-y-4">
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <KpiCard title="Ventas (Semana)" value={formatCurrency(totalSalesWeek)} icon={DollarSign} description={`${salesThisWeek.length} ventas esta semana`} />
                    <KpiCard title="Ventas (Hoy)" value={formatCurrency(totalSalesToday)} icon={Wallet} description={`${salesToday.length} ventas hoy`} />
                    <KpiCard title="Promedio Semanal" value={formatCurrency(salesThisWeek.length > 0 ? totalSalesWeek / salesThisWeek.length : 0)} icon={Activity} description="Venta promedio por ticket" />
                    <KpiCard title="Personal Activo" value={`+${staff.filter(s => s.status === 'active').length}`} icon={Users} description={`${staff.length} miembros en total`} />
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Resumen Semanal</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                           <SalesChart data={salesChartDataWeek} />
                        </CardContent>
                    </Card>
                     <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Ventas Recientes</CardTitle>
                            <CardDescription>Las últimas 5 ventas procesadas.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RecentSales sales={recentSales} />
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>
            <TabsContent value="month" className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <KpiCard title="Ventas (Mes)" value={formatCurrency(totalSalesMonth)} icon={DollarSign} description={`${salesThisMonth.length} ventas este mes`} />
                    <KpiCard title="Ventas (Hoy)" value={formatCurrency(totalSalesToday)} icon={Wallet} description={`${salesToday.length} ventas hoy`} />
                    <KpiCard title="Promedio Mensual" value={formatCurrency(salesThisMonth.length > 0 ? totalSalesMonth / salesThisMonth.length : 0)} icon={Activity} description="Venta promedio por ticket" />
                    <KpiCard title="Personal Activo" value={`+${staff.filter(s => s.status === 'active').length}`} icon={Users} description={`${staff.length} miembros en total`} />
                </div>
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Resumen Mensual</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                           <SalesChart data={salesChartDataMonth} />
                        </CardContent>
                    </Card>
                     <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Ventas Recientes</CardTitle>
                            <CardDescription>Las últimas 5 ventas procesadas.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RecentSales sales={recentSales} />
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>
        </Tabs>
    </div>
  );
}
