'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-provider';
import { mockStems } from '@/lib/mock-data';
import type { FlowerStem, RecipeItem, CustomOrderItem } from '@/lib/types';
import { formatCurrency, generateFolio } from '@/lib/utils';
import { TAX_RATE } from '@/lib/constants';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Package, Search, X, ShoppingCart, Info, Minus, Plus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const stemCategories = ['Todos', 'Base', 'Rosa', 'Peonia', 'Lirio', 'Hortensia', 'Follaje'];

function AssistantProductCard({ item, onAdd }: { item: FlowerStem; onAdd: (item: FlowerStem, quantity: number) => void; }) {
    const getStockVariant = () => {
        if (item.stock < 10) return "destructive";
        if (item.stock < 50) return "secondary";
        return "default"
    }
    const getStockText = () => {
        if (item.stock < 10) return `STOCK BAJO: ${item.stock}`;
        return `STOCK: ${item.stock}`;
    }

    return (
        <Card className="overflow-hidden group">
            <CardContent className="p-0">
                <div className="relative aspect-[4/3]">
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={item.imageHint} />
                    <Badge variant={getStockVariant()} className="absolute top-2 right-2">{getStockText()}</Badge>
                </div>
                <div className="p-4 space-y-3">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold">{item.name}</h4>
                        <p className="font-bold text-primary">{formatCurrency(item.price)}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        <Button variant="outline" size="sm" onClick={() => onAdd(item, 1)}>+1</Button>
                        <Button variant="outline" size="sm" onClick={() => onAdd(item, 5)}>+5</Button>
                        <Button variant="outline" size="sm" onClick={() => onAdd(item, 10)}>+10</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function RecipeListItem({ item, onUpdate, onRemove }: { item: RecipeItem, onUpdate: (id: string, quantity: number) => void, onRemove: (id: string) => void }) {
    return (
        <div className="flex items-center gap-3 p-2 rounded-lg bg-background">
            <Image src={item.imageUrl} alt={item.name} width={40} height={40} className="rounded-md object-cover" data-ai-hint={item.imageHint} />
            <div className="flex-1">
                <p className="text-sm font-bold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.quantity} Tallos x {formatCurrency(item.price)}</p>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onUpdate(item.id, item.quantity-1)}><Minus size={14}/></Button>
                 <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onUpdate(item.id, item.quantity+1)}><Plus size={14}/></Button>
            </div>
            <p className="font-bold text-sm">{formatCurrency(item.quantity * item.price)}</p>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => onRemove(item.id)}><X size={14}/></Button>
        </div>
    )
}

export default function AssistantPage() {
    const router = useRouter();
    const { addToCart: addArrangementToCart } = useCart();

    const [budget, setBudget] = useState(120);
    const [recipe, setRecipe] = useState<RecipeItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Todos');

    const handleAddToRecipe = useCallback((stem: FlowerStem, quantity: number) => {
        setRecipe(prev => {
            const existing = prev.find(i => i.id === stem.id);
            if (existing) {
                return prev.map(i => i.id === stem.id ? { ...i, quantity: i.quantity + quantity } : i);
            }
            return [...prev, { id: stem.id, name: stem.name, price: stem.price, quantity, imageUrl: stem.imageUrl, imageHint: stem.imageHint }];
        });
    }, []);

    const handleUpdateRecipeQuantity = useCallback((id: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            setRecipe(prev => prev.filter(i => i.id !== id));
        } else {
            setRecipe(prev => prev.map(i => i.id === id ? { ...i, quantity: newQuantity } : i));
        }
    }, []);

    const handleRemoveFromRecipe = useCallback((id: string) => {
        setRecipe(prev => prev.filter(i => i.id !== id));
    }, []);
    
    const handleClearRecipe = () => setRecipe([]);

    const { totalCost, totalStems, estimatedTax } = useMemo(() => {
        const cost = recipe.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const stems = recipe.reduce((sum, item) => sum + item.quantity, 0);
        const tax = cost * TAX_RATE;
        return { totalCost: cost, totalStems: stems, estimatedTax: tax };
    }, [recipe]);

    const budgetUsage = useMemo(() => (totalCost / budget) * 100, [totalCost, budget]);
    
    const filteredStems = useMemo(() => {
        return mockStems.filter(stem => 
            stem.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (activeCategory === 'Todos' || stem.category === activeCategory)
        )
    }, [searchTerm, activeCategory]);

    const handleAddToCart = () => {
        if (recipe.length === 0) return;

        const customImage = PlaceHolderImages.find(img => img.id === 'custom_arrangement')!;

        const customItem: CustomOrderItem = {
            id: `custom_${Date.now()}`,
            name: `Arreglo Personalizado`,
            price: totalCost,
            components: recipe,
            notes: `${totalStems} tallos`,
            imageUrl: customImage.imageUrl,
            imageHint: customImage.imageHint,
            isCustom: true,
        };

        addArrangementToCart(customItem);
        router.push('/pos');
    }

    return (
        <div className="h-screen w-full bg-background flex flex-col">
            <header className="flex items-center justify-between p-4 border-b shrink-0">
                <div className="flex items-center gap-4">
                    <Sparkles className="text-primary"/>
                    <h1 className="text-xl font-bold">Asistente de Arreglo</h1>
                </div>
                <div className="flex items-center gap-4 text-sm font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                        <span>TIPO DE ARREGLO</span>
                    </div>
                     <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/10 text-primary">
                        <span className="font-bold">2</span>
                        <span>FLORES Y FOLLAJE</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-mono bg-muted px-2 py-1 rounded-md">ID: #{generateFolio().split('-')[2]}</span>
                    <Button variant="ghost" size="icon" onClick={() => router.push('/pos')}><X/></Button>
                </div>
            </header>
            <main className="flex-1 flex overflow-hidden">
                <aside className="w-[450px] bg-accent/20 flex flex-col border-r">
                    <div className="p-6 space-y-6">
                        <div>
                            <label className="text-sm font-bold text-muted-foreground">PRESUPUESTO DEL CLIENTE</label>
                            <div className="relative mt-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">$</span>
                                <Input 
                                    type="number" 
                                    value={budget} 
                                    onChange={e => setBudget(Number(e.target.value))}
                                    className="pl-7 h-12 text-lg font-bold"
                                />
                            </div>
                        </div>
                        <div>
                             <label className="text-sm font-bold text-muted-foreground">USO DEL PRESUPUESTO</label>
                             <div className="flex items-center gap-4 mt-1">
                                 <Progress value={budgetUsage} className="h-3"/>
                                 <span className="font-bold text-primary">{Math.round(budgetUsage)}%</span>
                             </div>
                             <p className="text-xs text-muted-foreground mt-1">{formatCurrency(totalCost)} de {formatCurrency(budget)} utilizados</p>
                        </div>
                    </div>
                     <div className="p-6 pt-0 flex-1 flex flex-col min-h-0">
                        <label className="text-sm font-bold text-muted-foreground mb-2">TU RECETA</label>
                        <ScrollArea className="flex-1 -mx-6 px-6">
                            {recipe.length === 0 ? (
                                <div className="text-center text-muted-foreground py-10">
                                    <Package size={40} className="mx-auto mb-2"/>
                                    <p>Tu receta está vacía.</p>
                                    <p className="text-xs">Añade flores del catálogo.</p>
                                </div>
                            ) : (
                               <div className="space-y-2">
                                  {recipe.map(item => <RecipeListItem key={item.id} item={item} onUpdate={handleUpdateRecipeQuantity} onRemove={handleRemoveFromRecipe}/>)}
                               </div>
                            )}
                        </ScrollArea>
                    </div>
                    <div className="p-6 border-t mt-auto space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="font-bold">COSTO TOTAL</span>
                            <span className="text-3xl font-bold text-primary">{formatCurrency(totalCost)}</span>
                        </div>
                        <Button size="xl" className="w-full" onClick={handleAddToCart} disabled={recipe.length === 0}>
                            <ShoppingCart className="mr-2"/>
                            Añadir al Carrito
                        </Button>
                    </div>
                </aside>
                <section className="flex-1 flex flex-col overflow-hidden">
                    <div className="p-4 border-b flex items-center gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
                            <Input placeholder="Buscar flores (ej. 'Rosa', 'Lirio')" className="pl-10 h-10" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                        </div>
                        <div className="flex items-center gap-2">
                           {stemCategories.map(cat => (
                             <Button key={cat} variant={activeCategory === cat ? 'default' : 'ghost'} onClick={() => setActiveCategory(cat)}>{cat}</Button>
                           ))}
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                            {filteredStems.map(stem => (
                                <AssistantProductCard key={stem.id} item={stem} onAdd={handleAddToRecipe} />
                            ))}
                            <Card className="flex flex-col items-center justify-center border-2 border-dashed aspect-square">
                                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                                    <Plus/>
                                </div>
                                <p className="font-bold">Item Personalizado</p>
                                <p className="text-xs text-muted-foreground">Añadir un producto único</p>
                            </Card>
                        </div>
                    </ScrollArea>
                    <footer className="p-4 border-t bg-card flex justify-between items-center">
                        <div className="flex gap-6">
                            <div>
                                <p className="text-xs text-muted-foreground font-bold">TOTAL ITEMS</p>
                                <p className="text-lg font-bold">{totalStems} Tallos</p>
                            </div>
                             <div>
                                <p className="text-xs text-muted-foreground font-bold">IVA ESTIMADO</p>
                                <p className="text-lg font-bold">{formatCurrency(estimatedTax)}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost">Limpiar Receta</Button>
                            <Button variant="outline">Guardar Plantilla</Button>
                        </div>
                    </footer>
                </section>
            </main>
        </div>
    );
}
