'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-provider';
import type { CatalogProduct, CustomOrderItem } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Delete, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CustomPriceModalProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    product: CatalogProduct | null;
}

export function CustomPriceModal({ isOpen, onOpenChange, product }: CustomPriceModalProps) {
    const { addToCart } = useCart();
    const { toast } = useToast();
    const [price, setPrice] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setPrice('');
        }
    }, [isOpen]);

    const handleNumpad = (value: string) => {
        if (value === '.' && price.includes('.')) return;
        setPrice(prev => prev + value);
    };
    const handleBackspace = () => setPrice(price.slice(0, -1));

    const handleSave = () => {
        const numericPrice = parseFloat(price);
        if (!product || !price || numericPrice <= 0) {
            toast({
                variant: 'destructive',
                title: 'Precio inválido',
                description: 'Por favor, introduce un precio válido para el producto.',
            });
            return;
        }

        const itemToAdd: CustomOrderItem = {
            id: `custom_${product.id}_${Date.now()}`,
            name: product.name,
            price: numericPrice,
            components: [],
            notes: 'Venta rápida',
            imageUrl: product.imageUrl,
            imageHint: product.imageHint,
            isCustom: true,
        };

        addToCart(itemToAdd);
        toast({
            title: 'Producto añadido',
            description: `${product.name} por ${formatCurrency(numericPrice)} se añadió al ticket.`,
        });
        onOpenChange(false);
    };
    
    const displayValue = () => {
        if (price === '') return '0';
        if (price.endsWith('.') || price === '0.') return price;
        return parseFloat(price).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px] p-8 rounded-[40px]">
                <DialogHeader className="text-center mb-6">
                    <DialogTitle className="text-2xl font-black text-foreground mb-2">{product?.name}</DialogTitle>
                    <DialogDescription className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">Introduce el Precio de Venta</DialogDescription>
                    <div className="text-5xl font-black text-foreground flex items-center justify-center gap-1 pt-4">
                        <span className="text-primary text-4xl">$</span>
                        <span>{displayValue()}</span>
                        <span className="w-1 h-10 bg-primary ml-1 animate-pulse rounded-full"></span>
                    </div>
                </DialogHeader>

                <div className="grid grid-cols-3 gap-3 mb-8">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                        <Button key={digit} onClick={() => handleNumpad(digit)} variant="outline" className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all">
                            {digit}
                        </Button>
                    ))}
                    <Button onClick={() => handleNumpad('.')} variant="outline" className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all">.</Button>
                    <Button onClick={() => handleNumpad('0')} variant="outline" className="h-20 bg-card border-border rounded-2xl shadow-sm text-2xl font-bold text-foreground active:bg-muted active:scale-95 transition-all">0</Button>
                    <Button onClick={handleBackspace} variant="outline" className="h-20 bg-muted border-border rounded-2xl shadow-sm text-muted-foreground flex items-center justify-center active:bg-background active:scale-95 transition-all">
                        <Delete className="h-8 w-8" />
                    </Button>
                </div>
                <Button onClick={handleSave} className="w-full py-6 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all">
                    Añadir al Ticket
                </Button>
            </DialogContent>
        </Dialog>
    );
}
