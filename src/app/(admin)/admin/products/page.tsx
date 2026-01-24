'use client';
import { useCallback } from 'react';
import { useData } from '@/lib/data-provider';
import type { FlowerStem } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Image from 'next/image';
import { ProductActions } from './product-actions';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminProductsPage() {
  const { stems, setStems } = useData();
  const { toast } = useToast();

  const handleSave = useCallback(async (stemToSave: FlowerStem) => {
    // Simulate async operation
    await new Promise(res => setTimeout(res, 500));
    const exists = stems.some(p => p.id === stemToSave.id);
    setStems(
      exists
        ? stems.map(p => (p.id === stemToSave.id ? stemToSave : p))
        : [...stems, stemToSave]
    );
    toast({ title: 'Componente guardado', description: `"${stemToSave.name}" ha sido guardado.` });
  }, [stems, setStems, toast]);

  const handleDelete = useCallback(async (id: string) => {
    // Simulate async operation
    await new Promise(res => setTimeout(res, 500));
    setStems(stems.filter(p => p.id !== id));
  }, [stems, setStems]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl">Gestión de Componentes</h1>
        <ProductActions onSave={handleSave} onDelete={() => {}} />
      </div>
      <Tabs defaultValue="flowers">
        <TabsList className="mb-4">
          <TabsTrigger value="flowers">Flores y Follaje</TabsTrigger>
          <TabsTrigger value="bases">Bases</TabsTrigger>
          <TabsTrigger value="extras">Extras</TabsTrigger>
        </TabsList>
        <TabsContent value="flowers">
            <Card className="bg-card border rounded-lg">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[80px]">Imagen</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Precio</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead className="w-[50px]">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {stems.map(stem => (
                    <TableRow key={stem.id}>
                        <TableCell>
                        <Image
                            src={stem.imageUrl}
                            alt={stem.name}
                            width={48}
                            height={48}
                            className="rounded-md object-cover"
                            data-ai-hint={stem.imageHint}
                        />
                        </TableCell>
                        <TableCell className="font-medium">{stem.name}</TableCell>
                        <TableCell>{stem.category}</TableCell>
                        <TableCell>{formatCurrency(stem.price)}</TableCell>
                        <TableCell>{stem.stock}</TableCell>
                        <TableCell>
                        <ProductActions stem={stem} onSave={handleSave} onDelete={handleDelete} />
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </Card>
        </TabsContent>
        <TabsContent value="bases">
             <Card>
                <CardHeader><CardTitle>Gestión de Bases</CardTitle></CardHeader>
                <CardContent><p className="text-muted-foreground">Próximamente: Administra las bases para tus arreglos aquí.</p></CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="extras">
            <Card>
                <CardHeader><CardTitle>Gestión de Extras</CardTitle></CardHeader>
                <CardContent><p className="text-muted-foreground">Próximamente: Administra los complementos como tarjetas y globos aquí.</p></CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
