'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/lib/cart-provider';
import { mockStems, mockExtras } from '@/lib/mock-data';
import type { FlowerStem, RecipeItem, CustomOrderItem, ExtraItem } from '@/lib/types';
import { formatCurrency, generateFolio, cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Flower2, Search, X, ShoppingCart, Check, PlusCircle, Save, Trash2, History, Info, Pencil, ArrowRight, ArrowLeft, Minus, Plus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

import { BudgetModal } from '@/components/pos/budget-modal';
import { AssistantRecipeItem } from '@/components/pos/assistant-recipe-item';
import { AssistantProductCard } from '@/components/pos/assistant-product-card';

const stemCategories = ['Todos', 'Rosa', 'Follaje', 'Peonia', 'Lirio', 'Hortensia', 'Base'];

function Step({ number, label, status, isComplete }: { number?: number, label: string, status: 'active' | 'pending', isComplete?: boolean }) {
    const statusClasses = {
        complete: 'bg-secondary text-secondary-foreground border-secondary',
        active: 'bg-primary/20 border-primary text-primary',
        pending: 'bg-background border-border text-muted-foreground'
    };
    const currentStatus = isComplete ? 'complete' : status;
    return (
        <div className="flex flex-col items-center gap-1">
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-lg font-black border-2", statusClasses[currentStatus])}>
                {isComplete ? <Check/> : number}
            </div>
            <span className={cn("text-[10px] font-bold uppercase tracking-tighter", currentStatus === 'pending' ? 'text-muted-foreground' : currentStatus === 'active' ? 'text-primary' : 'text-secondary-foreground')}>{label}</span>
        </div>
    );
}

const AssistantExtraCard = ({ item, quantity, onQuantityChange }: { item: ExtraItem, quantity: number, onQuantityChange: (id: string, newQuantity: number) => void }) => {
    return (
        <Card className={cn(
            "rounded-[2.5rem] p-6 shadow-sm border-2 flex flex-col gap-6",
            quantity > 0 ? 'border-primary' : 'border-transparent'
        )}>
            <div className="h-44 bg-muted rounded-[2rem] overflow-hidden relative border">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={item.imageHint}/>
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur px-4 py-2 rounded-2xl shadow-sm">
                    <span className="text-xl font-black text-primary">{formatCurrency(item.price)}</span>
                </div>
            </div>
            <div className="text-center">
                <h4 className="text-xl font-black">{item.name}</h4>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">{item.description}</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
                <Button className="h-20 rounded-[1.5rem]" variant="outline" onClick={() => onQuantityChange(item.id, quantity - 1)}>
                    <Minus className="text-2xl" />
                </Button>
                <div className="h-20 rounded-[1.5rem] bg-muted flex items-center justify-center text-3xl font-black">{quantity}</div>
                <Button className="h-20 rounded-[1.5rem]" variant="outline" onClick={() => onQuantityChange(item.id, quantity + 1)}>
                    <Plus className="text-2xl" />
                </Button>
            </div>
        </Card>
    );
}


export default function AssistantPage() {
    const router = useRouter();
    const { addToCart: addArrangementToCart } = useCart();
    
    const [step, setStep] = useState(2);
    const [budget, setBudget] = useState(0);
    const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
    
    const [stemRecipe, setStemRecipe] = useState<RecipeItem[]>([]);
    const [extraRecipe, setExtraRecipe] = useState<RecipeItem[]>([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Todos');

    const handleAddToStemRecipe = useCallback((stem: FlowerStem, quantity: number) => {
        setStemRecipe(prev => {
            const existing = prev.find(i => i.id === stem.id);
            if (existing) {
                return prev.map(i => i.id === stem.id ? { ...i, quantity: i.quantity + quantity } : i);
            }
            return [...prev, { ...stem, quantity }];
        });
    }, []);

    const handleRemoveFromRecipe = useCallback((id: string) => {
        setStemRecipe(prev => prev.filter(i => i.id !== id));
        setExtraRecipe(prev => prev.filter(i => i.id !== id));
    }, []);

    const handleExtraQuantityChange = useCallback((id: string, newQuantity: number) => {
        setExtraRecipe(prev => {
            const existing = prev.find(i => i.id === id);
            if (newQuantity <= 0) {
                return prev.filter(i => i.id !== id);
            }
            if (existing) {
                return prev.map(i => i.id === id ? { ...i, quantity: newQuantity } : i);
            }
            const extra = mockExtras.find(e => e.id === id);
            if (extra) {
                return [...prev, { ...extra, category: 'Extra', quantity: newQuantity }];
            }
            return prev;
        });
    }, []);
    
    const handleClearRecipe = () => {
        setStemRecipe([]);
        setExtraRecipe([]);
    }

    const combinedRecipe = useMemo(() => [...stemRecipe, ...extraRecipe], [stemRecipe, extraRecipe]);

    const { totalCost, totalItems } = useMemo(() => {
        const cost = combinedRecipe.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const items = combinedRecipe.reduce((sum, item) => sum + item.quantity, 0);
        return { totalCost: cost, totalItems: items };
    }, [combinedRecipe]);

    const budgetUsage = useMemo(() => budget > 0 ? Math.min(100, (totalCost / budget) * 100) : 0, [totalCost, budget]);
    
    const filteredStems = useMemo(() => {
        return mockStems.filter(stem => 
            stem.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (activeCategory === 'Todos' || stem.category === activeCategory)
        )
    }, [searchTerm, activeCategory]);

    const handleAddToCart = () => {
        if (combinedRecipe.length === 0) return;

        const customImage = PlaceHolderImages.find(img => img.id === 'custom_arrangement')!;

        const customItem: CustomOrderItem = {
            id: `custom_${Date.now()}`,
            name: `Arreglo Personalizado`,
            price: totalCost,
            components: combinedRecipe,
            notes: `${totalItems} elementos`,
            imageUrl: customImage.imageUrl,
            imageHint: customImage.imageHint,
            isCustom: true,
        };

        addArrangementToCart(customItem);
        router.push('/pos');
    }

    return (
        <>
            <BudgetModal 
                isOpen={isBudgetModalOpen}
                onOpenChange={setIsBudgetModalOpen}
                currentBudget={budget}
                onSave={setBudget}
            />
            <div className="h-screen w-full flex flex-col bg-muted/30">
                <header className="h-24 bg-card border-b flex items-center justify-between px-6 shrink-0 shadow-sm z-20">
                    <div className="flex items-center gap-4">
                        <Flower2 className="text-primary text-4xl"/>
                        <h1 className="text-xl font-extrabold tracking-tight">Asistente de Arreglo</h1>
                    </div>
                    <nav className="hidden lg:flex items-center gap-4">
                        <Step label="Tipo" isComplete={step > 1}/>
                        <div className="w-8 h-1 bg-border rounded-full"></div>
                        <Step number={2} label="Flores" status={step === 2 ? 'active' : 'pending'} isComplete={step > 2}/>
                        <div className="w-8 h-1 bg-border rounded-full"></div>
                        <Step number={3} label="Extras" status={step === 3 ? 'active' : 'pending'} isComplete={step > 3}/>
                        <div className="w-8 h-1 bg-border rounded-full"></div>
                        <Step number={4} label="Total" status={step === 4 ? 'active' : 'pending'} isComplete={step > 4}/>
                    </nav>
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Orden No.</p>
                            <p className="text-sm font-mono font-bold text-foreground">#{generateFolio().split('-')[2]}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl bg-background" onClick={() => router.push('/pos')}><X size={24}/></Button>
                    </div>
                </header>
                
                <div className="flex flex-1 overflow-hidden">
                    <aside className="w-[380px] bg-card border-r flex flex-col z-10 shrink-0">
                         <div className="p-6 flex flex-col flex-1 overflow-hidden">
                            <div className="mb-8">
                                <label className="block text-[11px] font-black text-muted-foreground uppercase tracking-[0.15em] mb-3">Presupuesto</label>
                                <div 
                                    className="bg-muted border-2 border-border rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors"
                                    onClick={() => setIsBudgetModalOpen(true)}
                                >
                                    <span className="text-3xl font-black text-foreground">{formatCurrency(budget)}</span>
                                    <Pencil className="text-primary text-2xl" />
                                </div>
                                {budget > 0 && (
                                    <div className="mt-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs font-bold text-muted-foreground">Uso: {formatCurrency(totalCost)}</span>
                                            <span className="text-xs font-black text-primary">{budgetUsage.toFixed(0)}%</span>
                                        </div>
                                        <Progress value={budgetUsage} className="h-3" />
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 flex flex-col min-h-0">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.15em]">Receta del Día</h3>
                                    <span className="bg-accent text-accent-foreground px-2 py-0.5 rounded text-[10px] font-bold uppercase">{totalItems} Items</span>
                                </div>
                                <ScrollArea className="flex-1 -mr-2">
                                    <div className="space-y-3 pr-2">
                                        <AnimatePresence>
                                            {combinedRecipe.length === 0 ? (
                                                <div className="text-center text-muted-foreground py-20">
                                                    <p className="text-sm font-semibold">La receta está vacía.</p>
                                                </div>
                                            ) : (
                                               combinedRecipe.sort((a,b) => a.category === 'Base' ? -1 : 1)
                                                     .map(item => <AssistantRecipeItem key={item.id} item={item} onRemove={handleRemoveFromRecipe}/>)
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </ScrollArea>
                            </div>
                             <div className="mt-6 pt-6 border-t">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Total</span>
                                    <span className="text-4xl font-black text-foreground tracking-tight">{formatCurrency(totalCost)}</span>
                                </div>
                                <Button size="xl" className="w-full h-auto py-6 rounded-2xl text-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-primary/20" onClick={handleAddToCart} disabled={combinedRecipe.length === 0}>
                                    Añadir <ShoppingCart className="text-3xl" />
                                </Button>
                            </div>
                        </div>
                    </aside>
                    <main className="flex-1 flex flex-col overflow-hidden">
                        {step === 2 && <>
                            <div className="bg-card border-b p-4 space-y-4">
                                <div className="relative w-full">
                                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground text-3xl" />
                                    <Input 
                                        className="w-full h-16 bg-muted border-2 border-border rounded-2xl pl-16 pr-6 text-xl font-medium focus:ring-4 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/50" 
                                        placeholder="Buscar flores o follajes..." 
                                        type="text"
                                        value={searchTerm}
                                        onChange={e => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <ScrollArea className="w-full whitespace-nowrap">
                                    <div className="flex gap-3 pb-2">
                                        {stemCategories.map(cat => (
                                            <Button 
                                                key={cat} 
                                                onClick={() => setActiveCategory(cat)}
                                                variant={activeCategory === cat ? 'secondary' : 'outline'}
                                                className="px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest whitespace-nowrap shadow-sm"
                                            >
                                                {cat}
                                            </Button>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </div>
                            <ScrollArea className="flex-1 p-6 bg-muted/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                                {filteredStems.map(stem => (
                                    <AssistantProductCard key={stem.id} item={stem} onAdd={handleAddToStemRecipe} />
                                ))}
                                    <Card className="bg-card/80 border-4 border-dashed rounded-3xl flex flex-col items-center justify-center p-6 text-muted-foreground group hover:border-primary/40 hover:text-primary transition-all cursor-pointer">
                                        <PlusCircle className="text-6xl mb-2" />
                                        <span className="text-sm font-black uppercase tracking-widest">Personalizado</span>
                                    </Card>
                                </div>
                            </ScrollArea>
                        </>}
                        {step === 3 && <>
                             <div className="p-8 h-full overflow-y-auto">
                                <div className="mb-8">
                                <h2 className="text-3xl font-black text-slate-800 mb-2">Complementos Sugeridos</h2>
                                <p className="text-slate-500 font-medium">Toca para añadir extras al arreglo</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
                                    {mockExtras.map(extra => {
                                        const itemInRecipe = extraRecipe.find(i => i.id === extra.id);
                                        return (
                                            <AssistantExtraCard 
                                                key={extra.id}
                                                item={extra}
                                                quantity={itemInRecipe?.quantity || 0}
                                                onQuantityChange={handleExtraQuantityChange}
                                            />
                                        )
                                    })}
                                </div>
                            </div>
                        </>}
                         {step === 4 && <>
                             <div className="p-8 h-full overflow-y-auto flex items-center justify-center">
                                 <div className="text-center">
                                     <h2 className="text-3xl font-black mb-4">Resumen del Arreglo</h2>
                                     <p className="text-muted-foreground">Aquí se mostrará el resumen final y opciones de entrega.</p>
                                 </div>
                            </div>
                        </>}
                    </main>
                    <aside className="w-32 bg-card border-l flex flex-col items-center py-8 gap-6 z-10 shadow-inner">
                        <Button className="w-24 h-40 rounded-[2.5rem] flex-col text-xs font-black uppercase tracking-widest" onClick={() => setStep(s => Math.min(s + 1, 4))} disabled={step === 4}>
                            <ArrowRight className="text-5xl font-black mb-2" />
                            Siguiente
                        </Button>
                        <Button className="w-24 h-24 rounded-[2rem] flex-col text-xs font-bold uppercase tracking-widest" variant="outline" onClick={() => setStep(s => Math.max(s - 1, 2))} disabled={step === 2}>
                            <ArrowLeft className="text-4xl mb-1" />
                            Atrás
                        </Button>
                        <div className="flex-1"></div>
                        <Button variant="outline" className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center active:scale-90 transition-transform">
                            <Save className="text-3xl" />
                        </Button>
                         <Button variant="ghost" className="w-20 h-20 rounded-2xl text-muted-foreground flex flex-col items-center justify-center active:scale-90 transition-transform" onClick={handleClearRecipe}>
                            <Trash2 className="text-3xl" />
                        </Button>
                    </aside>
                </div>
            </div>
        </>
    );
}
