'use client';
import { useData } from '@/lib/data-provider';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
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
import { ProductActions } from './product-actions';
import { useToast } from '@/hooks/use-toast';

export default function AdminProductsPage() {
  const { products, setProducts } = useData();
  const { toast } = useToast();

  const handleSave = async (productToSave: Product) => {
    // Simulate async operation
    await new Promise(res => setTimeout(res, 500));
    const exists = products.some(p => p.id === productToSave.id);
    setProducts(
      exists
        ? products.map(p => (p.id === productToSave.id ? productToSave : p))
        : [...products, productToSave]
    );
    toast({ title: 'Producto guardado', description: `"${productToSave.name}" ha sido guardado.` });
  };

  const handleDelete = async (id: string) => {
    // Simulate async operation
    await new Promise(res => setTimeout(res, 500));
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl">Gestión de Productos</h1>
        <ProductActions onSave={handleSave} onDelete={() => {}} />
      </div>

      <div className="bg-card border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Imagen</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-[50px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map(product => (
              <TableRow key={product.id}>
                <TableCell>
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={48}
                    height={48}
                    className="rounded-md object-cover"
                    data-ai-hint={product.imageHint}
                  />
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{formatCurrency(product.price)}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  <Badge variant={product.status === 'active' ? 'success' : 'destructive'}>
                    {product.status === 'active' ? 'Activo' : 'Inactivo'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <ProductActions product={product} onSave={handleSave} onDelete={handleDelete} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
