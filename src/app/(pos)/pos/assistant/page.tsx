'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-provider';
import { mockStems } from '@/lib/mock-data';
import type { FlowerStem, RecipeItem, CustomOrderItem } from '@/lib/types';
import { formatCurrency, generateFolio } from '@/lib/utils';
import { TAX_RATE } from '@/lib/constants';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Flower2, Package, Search, X, ShoppingCart, Info, Minus, Plus, List, Wallet, Check, PlusCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const stemCategories = ['Todos', 'Base', 'Rosa', 'Peonia', 'Lirio', 'Hortensia', 'Follaje'];


function AssistantProductCard({ item, onAdd }: { item: FlowerStem; onAdd: (item: FlowerStem, quantity: number) => void; }) {
    const getStockVariant = () => {
        if (item.stock < 10) return "destructive";
        return "default"
    }
    const getStockText = () => {
        if (item.stock < 10) return `Stock Bajo: ${item.stock}`;
        return `Stock: ${item.stock}`;
    }

    return (
        <Card className={cn(
            "overflow-hidden group hover:shadow-xl transition-all flex flex-col border-2",
            item.category === "Follaje" ? "border-secondary/20 hover:shadow-secondary/20" : "border-primary/20 hover:shadow-primary/20"
        )}>
            <div className="relative aspect-square">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={item.imageHint} />
                <Badge variant={getStockVariant()} className="absolute top-2 right-2">{getStockText()}</Badge>
            </div>
            <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm leading-tight">{item.name}</h4>
                    <span className={cn(
                        "text-xs font-mono font-bold",
                        item.category === "Follaje" ? "text-secondary" : "text-primary"
                    )}>{formatCurrency(item.price)}</span>
                </div>
                <div className="mt-auto grid grid-cols-3 gap-1.5">
                    <Button
                        size="sm"
                        variant="outline"
                        className={cn("text-xs font-black transition-all",
                         item.category === "Follaje" ? "bg-secondary/10 border-secondary/20 text-secondary hover:bg-secondary hover:text-secondary-foreground" : "bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
                         )}
                        onClick={() => onAdd(item, 1)}>+1</Button>
                    <Button
                         size="sm"
                         variant="outline"
                         className={cn("text-xs font-black transition-all",
                          item.category === "Follaje" ? "bg-secondary/10 border-secondary/20 text-secondary hover:bg-secondary hover:text-secondary-foreground" : "bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
                          )}
                        onClick={() => onAdd(item, 5)}>+5</Button>
                    <Button
                         size="sm"
                         variant="outline"
                         className={cn("text-xs font-black transition-all",
                          item.category === "Follaje" ? "bg-secondary/10 border-secondary/20 text-secondary hover:bg-secondary hover:text-secondary-foreground" : "bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
                          )}
                        onClick={() => onAdd(item, 10)}>+10</Button>
                </div>
            </div>
        </Card>
    )
}

function RecipeListItem({ item, onRemove }: { item: RecipeItem, onRemove: (id: string) => void }) {
    const isBase = item.name.toLowerCase().includes('florero');
    return (
        <div className={cn(
            "flex items-center justify-between p-3 rounded-xl border",
            isBase ? "bg-card/50 border-card" : "bg-secondary/10 border-secondary/20"
        )}>
            <div className="flex flex-col">
                <span className="text-foreground text-sm font-semibold">{item.name}</span>
                <span className={cn(
                    "text-xs font-bold",
                    isBase ? "text-muted-foreground" : "text-secondary"
                )}>{isBase ? 'Base Seleccionada' : `${item.quantity} Tallos x ${formatCurrency(item.price)}`}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-foreground font-mono text-sm font-bold">{formatCurrency(item.quantity * item.price)}</span>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => onRemove(item.id)}><X size={14}/></Button>
            </div>
        </div>
    )
}

function Step({ number, label, status }: { number?: number, label: string, status: 'complete' | 'active' | 'pending' }) {
    const statusClasses = {
        complete: 'bg-secondary/20 border-secondary text-secondary',
        active: 'bg-primary/20 border-primary text-primary',
        pending: 'bg-background border-border text-muted-foreground'
    };
    return (
        <div className="flex flex-col items-center gap-1">
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2", statusClasses[status])}>
                {status === 'complete' ? <Check/> : number}
            </div>
            <span className={cn("text-[10px] font-bold uppercase tracking-wider", status === 'pending' ? 'text-muted-foreground' : status === 'active' ? 'text-primary' : 'text-secondary')}>{label}</span>
        </div>
    );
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

    const budgetUsage = useMemo(() => totalCost > 0 ? (totalCost / budget) * 100 : 0, [totalCost, budget]);
    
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
        <div className="h-screen w-full bg-background flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-slate-400/30 backdrop-blur-sm z-0"></div>
            <div className="relative z-10 w-full max-w-7xl h-[85vh] bg-card rounded-xl shadow-2xl flex flex-col overflow-hidden">
                <header className="flex items-center justify-between border-b px-8 py-6 bg-card shrink-0">
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-3">
                            <Flower2 className="text-primary text-3xl"/>
                            <h2 className="text-foreground text-xl font-bold tracking-tight">Asistente de Arreglo</h2>
                        </div>
                        <nav className="flex items-center gap-4">
                            <Step label="Tipo de Arreglo" status="complete"/>
                            <div className="w-8 h-0.5 bg-border mb-4"></div>
                            <Step number={2} label="Flores y Follaje" status="active"/>
                            <div className="w-8 h-0.5 bg-border mb-4"></div>
                            <Step number={3} label="Extras" status="pending"/>
                            <div className="w-8 h-0.5 bg-border mb-4"></div>
                            <Step number={4} label="Precio y Logística" status="pending"/>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                         <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border">
                            <span className="text-muted-foreground text-xs font-medium uppercase tracking-widest">ID:</span>
                            <span className="text-foreground text-xs font-mono font-bold">#{generateFolio().split('-')[2]}</span>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => router.push('/pos')}><X/></Button>
                    </div>
                </header>

                <div className="flex flex-1 overflow-hidden">
                    <aside className="w-80 bg-accent/30 border-r flex flex-col">
                        <div className="p-6 flex flex-col gap-6 h-full">
                            <div className="flex flex-col gap-2">
                                <label className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">Presupuesto del Cliente</label>
                                <div className="relative flex items-center">
                                    <Wallet className="absolute left-4 text-primary" size={18}/>
                                    <Input 
                                        type="number" 
                                        value={budget} 
                                        onChange={e => setBudget(Number(e.target.value))}
                                        className="pl-11 h-12 text-lg font-bold bg-card/60"
                                    />
                                </div>
                            </div>

                            <div className="bg-card/40 p-4 rounded-xl border">
                               <div className="flex justify-between items-end mb-2">
                                    <p className="text-muted-foreground text-xs font-semibold">Uso del Presupuesto</p>
                                    <p className="text-primary text-sm font-bold">{Math.round(budgetUsage)}%</p>
                                </div>
                                <Progress value={budgetUsage} className="h-2.5"/>
                                <p className="text-muted-foreground text-[10px] mt-2 italic">{formatCurrency(totalCost)} de {formatCurrency(budget)} utilizados</p>
                            </div>

                            <div className="flex-1 flex flex-col gap-4 overflow-hidden min-h-0">
                                <h3 className="text-muted-foreground text-xs font-bold flex items-center gap-2 uppercase tracking-widest">
                                    <List className="text-primary" size={16}/>
                                    Tu Receta
                                </h3>
                                <ScrollArea className="flex-1 -mx-2 px-2">
                                     {recipe.length === 0 ? (
                                        <div className="text-center text-muted-foreground py-10">
                                            <Package size={32} className="mx-auto mb-2"/>
                                            <p className="text-sm">Tu receta está vacía.</p>
                                            <p className="text-xs">Añade flores del catálogo.</p>
                                        </div>
                                    ) : (
                                       <div className="space-y-2">
                                          {recipe.sort((a,b) => a.name.includes('Florero') ? -1 : 1).map(item => <RecipeListItem key={item.id} item={item} onRemove={handleRemoveFromRecipe}/>)}
                                       </div>
                                    )}
                                </ScrollArea>
                            </div>

                            <div className="pt-4 border-t">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-muted-foreground font-semibold uppercase text-xs tracking-widest">Costo Total</span>
                                    <span className="text-primary text-3xl font-black">{formatCurrency(totalCost)}</span>
                                </div>
                                <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={recipe.length === 0}>
                                    <ShoppingCart className="mr-2"/>
                                    Añadir al Carrito
                                </Button>
                            </div>

                        </div>
                    </aside>

                    <main className="flex-1 flex flex-col bg-muted/30">
                        <div className="p-6 flex items-center justify-between gap-4 border-b bg-card/50">
                             <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"/>
                                <Input placeholder="Buscar flores (ej. 'Rosa', 'Lirio')" className="pl-11 h-11" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                            </div>
                            <div className="flex gap-2">
                               {stemCategories.slice(1).map(cat => (
                                 <Button key={cat} variant={activeCategory === cat ? 'default' : 'outline'} onClick={() => setActiveCategory(cat)} className="text-xs font-bold uppercase tracking-widest">{cat}</Button>
                               ))}
                            </div>
                        </div>

                        <ScrollArea className="flex-1">
                             <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                                {filteredStems.map(stem => (
                                    <AssistantProductCard key={stem.id} item={stem} onAdd={handleAddToRecipe} />
                                ))}
                                <Card className="bg-card/50 border-2 border-dashed rounded-xl flex items-center justify-center group hover:border-primary/40 cursor-pointer transition-all">
                                    <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                                        <PlusCircle className="text-5xl"/>
                                        <span className="text-xs font-bold uppercase tracking-widest">Ítem Personalizado</span>
                                    </div>
                                </Card>
                            </div>
                        </ScrollArea>
                        
                        <footer className="p-6 bg-card border-t flex items-center justify-between">
                            <div className="flex items-center gap-10">
                                <div className="flex flex-col">
                                    <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">Total Items</span>
                                    <span className="text-foreground font-mono text-xl font-bold">{totalStems} Tallos</span>
                                </div>
                                <div className="h-10 w-px bg-border"></div>
                                <div className="flex flex-col">
                                    <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">IVA Estimado</span>
                                    <span className="text-foreground font-mono text-xl font-bold">{formatCurrency(estimatedTax)}</span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline" onClick={() => {}}>Guardar Plantilla</Button>
                                <Button variant="ghost" onClick={handleClearRecipe}>Limpiar Receta</Button>
                            </div>
                        </footer>
                    </main>
                </div>
            </div>
        </div>
    );
}
