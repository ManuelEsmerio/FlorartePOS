'use client';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/lib/cart-provider';
import type { CustomOrderItem } from '@/lib/types';
import { Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface CustomArrangementModalProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
}

const floralComponents = ["Rosas", "Tulipanes", "Girasoles", "Lirios", "Follaje Verde"];
const extras = ["Globo", "Tarjeta", "Chocolate", "Peluche"];


export default function CustomArrangementModal({ isOpen, onOpenChange }: CustomArrangementModalProps) {
    const [name, setName] = useState('Arreglo Personalizado');
    const [price, setPrice] = useState('');
    const [notes, setNotes] = useState('');
    const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
    const { addToCart } = useCart();
    
    const handleComponentToggle = (component: string) => {
        setSelectedComponents(prev => 
            prev.includes(component) ? prev.filter(c => c !== component) : [...prev, component]
        );
    }

    const handleSubmit = () => {
        if (!price || parseFloat(price) <= 0) {
            // Add toast notification here if needed
            return;
        }

        const customImage = PlaceHolderImages.find(img => img.id === 'custom_arrangement')!;

        const customItem: CustomOrderItem = {
            id: `custom_${Date.now()}`,
            name,
            price: parseFloat(price),
            components: selectedComponents,
            notes,
            imageUrl: customImage.imageUrl,
            imageHint: customImage.imageHint,
            isCustom: true,
        };

        addToCart(customItem);
        onOpenChange(false);
        // Reset form
        setName('Arreglo Personalizado');
        setPrice('');
        setNotes('');
        setSelectedComponents([]);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Crear Arreglo Personalizado
                    </DialogTitle>
                    <DialogDescription>
                        Diseña un arreglo único para tu cliente.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Nombre del Arreglo</Label>
                        <Input id="name" value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    
                    <div>
                        <Label>Componentes</Label>
                        <div className="mt-2 flex flex-wrap gap-2">
                            <p className="w-full text-sm text-muted-foreground">Flores:</p>
                            {floralComponents.map(comp => (
                                <Button key={comp} variant={selectedComponents.includes(comp) ? "default" : "outline"} onClick={() => handleComponentToggle(comp)}>{comp}</Button>
                            ))}
                             <p className="w-full text-sm text-muted-foreground mt-2">Extras:</p>
                            {extras.map(extra => (
                                <Button key={extra} variant={selectedComponents.includes(extra) ? "default" : "outline"} onClick={() => handleComponentToggle(extra)}>{extra}</Button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="grid gap-2">
                        <Label htmlFor="price">Precio Total</Label>
                        <Input id="price" type="number" placeholder="Ej: 950.00" value={price} onChange={e => setPrice(e.target.value)} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="notes">Nota / Dedicatoria (opcional)</Label>
                        <Textarea id="notes" placeholder="Escribe un mensaje..." value={notes} onChange={e => setNotes(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button type="submit" onClick={handleSubmit} disabled={!price}>Agregar al Ticket</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
