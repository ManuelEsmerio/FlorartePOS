'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/lib/cart-provider';
import { useData } from '@/lib/data-provider';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { mockStems, mockBases, mockNewExtras } from '@/lib/mock-data';
import type { FlowerStem, RecipeItem, CustomOrderItem, ExtraItem, BaseItem, Product, ArrangementDraft } from '@/lib/types';
import { formatCurrency, generateFolio, cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { TAX_RATE } from '@/lib/constants';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Flower2, X, Check, Save, Trash2, ArrowRight, ArrowLeft, Receipt, Gift, Wallet, Pencil, HelpCircle, FilePlus, Filter, Package, FileEdit } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

import { BudgetModal } from '@/components/pos/budget-modal';
import { AssistantRecipeItem } from '@/components/pos/assistant-recipe-item';
import { AssistantProductCard } from '@/components/pos/assistant-product-card';
import { AssistantHelpModal } from '@/components/pos/assistant-help-modal';
import { ClearRecipeModal } from '@/components/pos/clear-recipe-modal';
import { PriceInputModal } from '@/components/pos/price-input-modal';
import { SummaryItemCard } from '@/components/pos/summary-item-card';
import { AssistantFilterModal } from '@/components/pos/assistant-filter-modal';


function StepIndicator({ number, label, status }: { number: number, label: string, status: 'complete' | 'active' | 'pending' }) {
    return (
        <div className="flex flex-col items-center px-4">
            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all",
                status === 'complete' && 'bg-success text-success-foreground',
                status === 'active' && 'w-10 h-10 bg-primary text-primary-foreground shadow-lg shadow-primary/30',
                status === 'pending' && 'border-2 border-border text-muted-foreground opacity-40'
            )}>
                {status === 'complete' ? <Check className="w-4 h-4" /> : number}
            </div>
            <span className={cn("text-[9px] mt-1 font-bold uppercase transition-all",
                status === 'active' ? 'text-primary' : 'text-muted-foreground',
                status === 'pending' && 'opacity-40'
            )}>{label}</span>
        </div>
    );
}

const AssistantSelectionCard = ({ item, onClick, isSelected }: { item: {id: string, name: string, imageUrl: string, imageHint: string, description?: string}, onClick: () => void, isSelected: boolean }) => {
    return (
        <Card 
            className={cn(
                "rounded-3xl p-6 shadow-premium flex flex-col gap-6 transition-all border-2 cursor-pointer",
                isSelected ? 'border-primary' : 'border-transparent'
            )}
            onClick={onClick}
        >
            <div className="h-52 bg-muted rounded-2xl overflow-hidden relative border">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={item.imageHint}/>
                 {isSelected && (
                    <div className="absolute top-4 right-4 bg-primary rounded-full p-2 text-primary-foreground">
                        <Check className="w-5 h-5"/>
                    </div>
                )}
            </div>
            <div className="text-center">
                <h4 className="text-xl font-black">{item.name}</h4>
                {item.description && <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">{item.description}</p>}
            </div>
        </Card>
    );
};


export default function AssistantPage() {
    const router = useRouter();
    const { addToCart: addArrangementToCart } = useCart();
    const { user } = useAuth();
    const { toast } = useToast();
    
    const [step, setStep] = useState(1);
    const [budget, setBudget] = useState(0);
    
    const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
    const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
    const [isClearModalOpen, setIsClearModalOpen] = useState(false);
    const [isPriceModalOpen, setIsPriceModalOpen] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [isSaveDraftConfirmOpen, setIsSaveDraftConfirmOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState<string[]>([]);
    
    const [isContinueDraftModalOpen, setIsContinueDraftModalOpen] = useState(false);
    const [draftToLoad, setDraftToLoad] = useState<ArrangementDraft | null>(null);

    const [baseItem, setBaseItem] = useState<RecipeItem | null>(null);
    const [flowerItems, setFlowerItems] = useState<RecipeItem[]>([]);
    const [extraItems, setExtraItems] = useState<RecipeItem[]>([]);
    
    const [itemForPricing, setItemForPricing] = useState<{ id: string; name: string; type: 'Base' | 'Extra'; imageUrl: string; imageHint: string; category: string; } | null>(null);

    useEffect(() => {
        if (user) {
            const draftKey = `assistant-draft-${user.id}`;
            const savedDraft = localStorage.getItem(draftKey);
            if (savedDraft) {
                const draft: ArrangementDraft = JSON.parse(savedDraft);
                if (draft.baseItem || draft.flowerItems.length > 0 || draft.extraItems.length > 0) {
                    setDraftToLoad(draft);
                    setIsContinueDraftModalOpen(true);
                }
            }
        }
    }, [user]);

    const handleContinueDraft = () => {
        if (draftToLoad && user) {
            setBaseItem(draftToLoad.baseItem);
            setFlowerItems(draftToLoad.flowerItems);
            setExtraItems(draftToLoad.extraItems);
            
            const draftKey = `assistant-draft-${user.id}`;
            localStorage.removeItem(draftKey);
        }
        setIsContinueDraftModalOpen(false);
        setDraftToLoad(null);
    };

    const handleStartNewDraft = () => {
        if (user) {
            const draftKey = `assistant-draft-${user.id}`;
            localStorage.removeItem(draftKey);
        }
        setIsContinueDraftModalOpen(false);
        setDraftToLoad(null);
    };
    
    const handleConfirmSaveDraft = () => {
        if (!user) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Debes iniciar sesión para guardar un borrador.'
            });
            return;
        }

        const draft: ArrangementDraft = { baseItem, flowerItems, extraItems };
        const draftKey = `assistant-draft-${user.id}`;
        localStorage.setItem(draftKey, JSON.stringify(draft));
        toast({
            title: 'Borrador guardado',
            description: 'Tu arreglo ha sido guardado para continuar más tarde.'
        });
        setIsSaveDraftConfirmOpen(false);
        router.push('/pos');
    };

    const handleRemoveFromRecipe = useCallback((id: string) => {
        if (baseItem?.id === id) setBaseItem(null);
        setFlowerItems(prev => prev.filter(i => i.id !== id));
        setExtraItems(prev => prev.filter(i => i.id !== id));
    }, [baseItem]);

    const handleClearRecipe = () => {
        setBaseItem(null);
        setFlowerItems([]);
        setExtraItems([]);
        setIsClearModalOpen(false);
    }

    const handleBaseSelect = (base: BaseItem) => {
        setItemForPricing({ ...base, type: 'Base' });
        setIsPriceModalOpen(true);
    };

    const handleExtraSelect = (extra: ExtraItem) => {
        setItemForPricing({ ...extra, type: 'Extra', category: 'Extra' });
        setIsPriceModalOpen(true);
    };

    const handlePriceSave = (price: number, quantity: number) => {
        if (!itemForPricing) return;

        const newItem: RecipeItem = {
            id: `${itemForPricing.id}_${Date.now()}`,
            name: itemForPricing.name,
            price: price,
            quantity: quantity,
            imageUrl: itemForPricing.imageUrl,
            imageHint: itemForPricing.imageHint,
            category: itemForPricing.category,
        };

        if (itemForPricing.type === 'Base') {
            setBaseItem(newItem);
        } else {
            setExtraItems(prev => [...prev, newItem]);
        }
        
        setItemForPricing(null);
        setIsPriceModalOpen(false);
    };
    
    const handleFlowerAdd = useCallback((stem: FlowerStem, quantity: number) => {
        setFlowerItems(prev => {
            const existing = prev.find(i => i.id === stem.id);
            if (existing) {
                return prev.map(i => i.id === stem.id ? { ...i, quantity: i.quantity + quantity } : i);
            }
            return [...prev, { ...stem, quantity }];
        });
    }, []);

    const combinedRecipe = useMemo(() => {
      const allItems = [];
      if (baseItem) allItems.push(baseItem);
      allItems.push(...flowerItems, ...extraItems);
      return allItems;
    }, [baseItem, flowerItems, extraItems]);

    const { totalCost, totalItems } = useMemo(() => {
        const cost = combinedRecipe.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const items = combinedRecipe.reduce((sum, item) => sum + item.quantity, 0);
        return { totalCost: cost, totalItems: items };
    }, [combinedRecipe]);

    const budgetUsage = useMemo(() => budget > 0 ? Math.min(100, (totalCost / budget) * 100) : 0, [totalCost, budget]);
    

    const handleContinueToPayment = () => {
        if (combinedRecipe.length === 0) return;

        if (user) {
            const draftKey = `assistant-draft-${user.id}`;
            localStorage.removeItem(draftKey);
        }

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
        router.push('/pos/logistics');
    }
    
    const subtotal = totalCost;
    const tax = subtotal * TAX_RATE;
    const finalTotal = subtotal + tax;
    
    const mainListItems = combinedRecipe.filter(item => item.category !== 'Extra');
    const mainListExtras = combinedRecipe.filter(item => item.category === 'Extra');
    const extrasTotal = mainListExtras.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const extrasCount = mainListExtras.reduce((sum, item) => sum + item.quantity, 0);
    const extrasDescription = mainListExtras.map(item => item.name).join(', ');

    const flowerCategories = useMemo(() => {
        const categories = new Set(mockStems.map(s => s.category));
        categories.delete('Base');
        return Array.from(categories);
    }, []);

    const filteredStems = useMemo(() => {
        const stemsOnly = mockStems.filter(stem => stem.category !== 'Base');
        if (activeFilters.length === 0) {
            return stemsOnly;
        }
        return stemsOnly.filter(stem => activeFilters.includes(stem.category));
    }, [activeFilters]);

    return (
        <>
            <BudgetModal 
                isOpen={isBudgetModalOpen}
                onOpenChange={setIsBudgetModalOpen}
                currentBudget={budget}
                onSave={setBudget}
            />
             <AlertDialog open={isSaveDraftConfirmOpen} onOpenChange={setIsSaveDraftConfirmOpen}>
                <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
                    <AlertDialogHeader className="items-center">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8">
                            <Save className="text-primary text-5xl" />
                        </div>
                        <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                            ¿Guardar Borrador y Salir?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
                            Tu progreso se guardará para que puedas continuar más tarde. Serás redirigido a la pantalla de ventas.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="grid grid-cols-2 gap-6 w-full">
                        <AlertDialogCancel asChild>
                            <Button variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border">
                                Cancelar
                            </Button>
                        </AlertDialogCancel>
                        <AlertDialogAction asChild>
                            <Button onClick={handleConfirmSaveDraft} className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-primary/30">
                                Guardar y Salir
                            </Button>
                        </AlertDialogAction>
                    </div>
                </AlertDialogContent>
            </AlertDialog>
            <AlertDialog open={isContinueDraftModalOpen} onOpenChange={setIsContinueDraftModalOpen}>
                <AlertDialogContent className="sm:max-w-2xl rounded-[40px] p-12 text-center flex flex-col items-center shadow-modal">
                    <AlertDialogHeader className="items-center">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8">
                            <FileEdit className="text-primary text-5xl" />
                        </div>
                        <AlertDialogTitle className="text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                            ¿Continuar Edición?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground text-lg font-medium mb-12 max-w-md">
                            Encontramos un arreglo sin terminar. ¿Deseas continuar donde lo dejaste o empezar uno nuevo?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="grid grid-cols-2 gap-6 w-full">
                        <AlertDialogCancel asChild>
                            <Button onClick={handleStartNewDraft} variant="outline" className="h-24 bg-muted text-muted-foreground rounded-xlarge text-xl font-extrabold uppercase tracking-widest border-border">
                                Nuevo Arreglo
                            </Button>
                        </AlertDialogCancel>
                        <AlertDialogAction asChild>
                            <Button onClick={handleContinueDraft} className="h-24 rounded-xlarge text-xl font-extrabold uppercase tracking-widest shadow-lg shadow-primary/30">
                                Sí, Continuar
                            </Button>
                        </AlertDialogAction>
                    </div>
                </AlertDialogContent>
            </AlertDialog>
            <AssistantHelpModal isOpen={isHelpModalOpen} onOpenChange={setIsHelpModalOpen} />
            <ClearRecipeModal isOpen={isClearModalOpen} onOpenChange={setIsClearModalOpen} onConfirm={handleClearRecipe} />
            <PriceInputModal 
                isOpen={isPriceModalOpen}
                onOpenChange={setIsPriceModalOpen}
                onSave={handlePriceSave}
                itemName={itemForPricing?.name}
                showQuantity={itemForPricing?.type === 'Extra'}
            />
            <AssistantFilterModal
                isOpen={isFilterModalOpen}
                onOpenChange={setIsFilterModalOpen}
                categories={flowerCategories}
                activeFilters={activeFilters}
                onFilterChange={setActiveFilters}
            />

            <div className="h-screen w-full flex flex-col bg-background text-foreground overflow-hidden select-none">
                <header className="h-24 px-10 flex items-center justify-between bg-card border-b shrink-0 z-20">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                            <Flower2 className="text-primary text-3xl font-bold"/>
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold tracking-tight uppercase">Composición Floral</h1>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Premium POS • Paso {step}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="flex items-center bg-muted p-2 rounded-2xl">
                            <StepIndicator number={1} label="Base" status={step === 1 ? 'active' : step > 1 ? 'complete' : 'pending'}/>
                            <div className={cn("w-8 h-[2px]", step > 1 ? "bg-success" : "bg-border")}></div>
                            <StepIndicator number={2} label="Flores" status={step === 2 ? 'active' : step > 2 ? 'complete' : 'pending'}/>
                            <div className={cn("w-8 h-[2px]", step > 2 ? "bg-success" : "bg-border")}></div>
                            <StepIndicator number={3} label="Extras" status={step === 3 ? 'active' : step > 3 ? 'complete' : 'pending'}/>
                            <div className={cn("w-8 h-[2px]", step > 3 ? "bg-success" : "bg-border")}></div>
                            <StepIndicator number={4} label="Total" status={step === 4 ? 'active' : 'pending'}/>
                        </div>
                        <div className="h-12 w-[1px] bg-border"></div>
                        <div className="text-right">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Orden No.</p>
                            <p className="font-extrabold text-foreground text-lg tracking-tighter">#{generateFolio().split('-')[2]}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="w-14 h-14 rounded-2xl bg-muted" onClick={() => router.push('/pos')}><X size={24}/></Button>
                    </div>
                </header>
                
                <div className="flex flex-1 overflow-hidden">
                     <aside className="w-80 bg-card border-r flex flex-col p-6 shrink-0">
                        <div className="mb-8 text-center">
                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-6">Presupuesto</p>
                            <div className="relative w-48 h-48 mx-auto mb-4" onClick={() => setIsBudgetModalOpen(true)}>
                                <div className="absolute inset-0 rounded-full circular-progress shadow-inner" style={{'--progress-percent': budget > 0 ? budgetUsage : 0} as React.CSSProperties}></div>
                                <div className="absolute inset-4 bg-card rounded-full flex flex-col items-center justify-center shadow-soft cursor-pointer">
                                    <span className="text-[10px] font-bold text-muted-foreground">TOTAL</span>
                                    <span className="text-3xl font-black text-foreground">{formatCurrency(totalCost)}</span>
                                    {budget > 0 && (
                                        <>
                                            <span className="text-sm font-bold text-muted-foreground -mt-1">de {formatCurrency(budget)}</span>
                                            <span className="text-[10px] font-bold text-primary mt-2">{budgetUsage.toFixed(0)}% del límite</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex-grow flex flex-col min-h-0">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                                    <Receipt className="text-primary text-xl" />
                                    Receta Actual
                                </h3>
                                <span className="px-2 py-0.5 bg-muted rounded-full text-[9px] font-black text-muted-foreground uppercase">{totalItems} Items</span>
                            </div>
                             <ScrollArea className="flex-grow -mr-2">
                                <div className="space-y-3 pr-2">
                                    <AnimatePresence>
                                        {combinedRecipe.length === 0 ? (
                                            <div className="text-center text-muted-foreground py-20">
                                                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                                                  <FilePlus className="w-8 h-8"/>
                                                </div>
                                                <p className="text-sm font-semibold">La receta está vacía.</p>
                                                <p className="text-xs">Añade flores del catálogo.</p>
                                            </div>
                                        ) : (
                                        combinedRecipe.map(item => <AssistantRecipeItem key={item.id} item={item} onRemove={handleRemoveFromRecipe}/>)
                                        )}
                                    </AnimatePresence>
                                </div>
                            </ScrollArea>
                        </div>
                         <div className="mt-6 pt-6 border-t">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Subtotal</p>
                                <p className="text-2xl font-black text-foreground">{formatCurrency(totalCost)}</p>
                            </div>
                            <Button variant="outline" className="w-full py-4 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 touch-button uppercase tracking-widest shadow-sm" onClick={() => setIsSaveDraftConfirmOpen(true)}>
                                <Save className="w-4 h-4"/>
                                Guardar
                            </Button>
                        </div>
                    </aside>
                    <main className="flex-grow flex flex-col p-8 bg-background">
                         {step === 1 && (
                             <div className="p-8 h-full overflow-y-auto no-scrollbar">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-black text-foreground mb-2">Paso 1: Elige una Base</h2>
                                    <p className="text-muted-foreground font-medium">Selecciona el punto de partida para tu arreglo. Puedes cambiarlo más tarde.</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
                                    <Card className={cn("rounded-3xl p-6 shadow-premium flex flex-col gap-6 justify-center items-center text-center transition-all border-2 cursor-pointer", !baseItem ? 'border-primary' : 'border-transparent')} onClick={() => { setBaseItem(null); setStep(2); }}>
                                        <div className="w-40 h-40 bg-muted rounded-full flex items-center justify-center">
                                            <Package className="w-20 h-20 text-muted-foreground"/>
                                        </div>
                                        <h4 className="text-xl font-black">Sin Base</h4>
                                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Para ramos o arreglos sueltos</p>
                                    </Card>
                                    {mockBases.map(base => (
                                        <AssistantSelectionCard
                                            key={base.id}
                                            item={base}
                                            onClick={() => handleBaseSelect(base)}
                                            isSelected={baseItem?.id.startsWith(base.id) ?? false}
                                        />
                                    ))}
                                </div>
                            </div>
                         )}
                         {step === 2 && (
                            <ScrollArea className="flex-grow -mx-4 px-4 no-scrollbar pb-6">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h2 className="text-3xl font-black text-foreground mb-2">Paso 2: Añade Flores y Follaje</h2>
                                        <p className="text-muted-foreground font-medium">Construye tu arreglo añadiendo tallos. Usa los botones para agregar cantidades rápidamente.</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {activeFilters.length > 0 && (
                                            <Button variant="ghost" className="h-14 px-4 rounded-2xl flex items-center gap-3 shrink-0" onClick={() => setActiveFilters([])}>
                                                <X className="w-5 h-5"/>
                                                <span className="font-bold text-xs hidden sm:inline">Limpiar ({activeFilters.length})</span>
                                            </Button>
                                        )}
                                        <Button variant="outline" className="h-14 px-6 rounded-2xl flex items-center gap-3 shrink-0" onClick={() => setIsFilterModalOpen(true)}>
                                            <Filter className="w-5 h-5"/>
                                            <span className="font-bold hidden sm:inline">Filtrar</span>
                                        </Button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filteredStems.map(stem => (
                                    <AssistantProductCard key={stem.id} item={stem} onAdd={handleFlowerAdd} />
                                ))}
                                </div>
                            </ScrollArea>
                        )}
                         {step === 3 && (
                            <div className="p-8 h-full overflow-y-auto no-scrollbar">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-black text-foreground mb-2">Paso 3: Agrega Complementos</h2>
                                    <p className="text-muted-foreground font-medium">Añade extras para dar el toque final. Puedes agregar múltiples complementos.</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
                                    {mockNewExtras.map(extra => (
                                        <AssistantSelectionCard 
                                            key={extra.id}
                                            item={extra}
                                            onClick={() => handleExtraSelect(extra)}
                                            isSelected={extraItems.some(e => e.id.startsWith(extra.id))}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                        {step === 4 && (
                        <div className="flex flex-1 justify-center items-stretch p-6">
                             <Card className="w-full max-w-4xl rounded-3xl p-8 shadow-lg border flex flex-col overflow-hidden">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-lg font-black text-foreground uppercase tracking-tight">Artículos Seleccionados</h3>
                                    <span className="text-sm font-bold text-muted-foreground">{totalItems} Ítems en total</span>
                                </div>
                                <ScrollArea className="flex-1 -mr-2 pr-2">
                                    <div className="grid grid-cols-1 gap-4">
                                        <AnimatePresence>
                                            {mainListItems.map(item => (
                                                <SummaryItemCard key={item.id} item={item} onRemove={handleRemoveFromRecipe} />
                                            ))}
                                            {mainListExtras.length > 0 && (
                                                <motion.div
                                                    layout
                                                    initial={{ y: -15, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                >
                                                    <div className="group flex items-center gap-6 p-5 rounded-3xl bg-muted border-2 border-transparent hover:border-primary/20 transition-all">
                                                        <div className="w-24 h-24 rounded-2xl bg-secondary/20 flex items-center justify-center shrink-0 shadow-sm">
                                                            <Gift className="text-secondary-foreground text-5xl" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex justify-between items-start mb-1">
                                                                <h4 className="text-xl font-black text-foreground tracking-tight">Complementos de Regalo</h4>
                                                                <p className="text-xl font-black text-secondary-foreground">{formatCurrency(extrasTotal)}</p>
                                                            </div>
                                                            <p className="text-sm font-medium text-muted-foreground mb-3">{extrasDescription}</p>
                                                            <div className="flex items-center gap-2">
                                                                <span className="px-3 py-1 rounded-full bg-card border text-xs font-bold text-muted-foreground">{extrasCount} artículos</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </ScrollArea>
                                <div className="mt-8 pt-8 border-t">
                                     <div className="flex justify-between items-end mb-6">
                                        <div>
                                            <p className="text-[11px] font-black text-primary uppercase tracking-widest mb-1">Total a pagar</p>
                                            <p className="text-5xl font-black text-foreground tracking-tighter leading-none">{formatCurrency(finalTotal)}</p>
                                        </div>
                                        <div className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-[10px] font-black uppercase">IVA Incluido</div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6 shrink-0">
                                        <Button variant="outline" size="xl" className="py-8 rounded-2xl flex-col items-center justify-center gap-1" onClick={() => setStep(1)}>
                                            <Pencil className="text-3xl" />
                                            <span className="text-xl font-black uppercase tracking-tight">Editar</span>
                                        </Button>
                                        <Button size="xl" className="py-8 rounded-2xl flex-col items-center justify-center gap-1" onClick={handleContinueToPayment}>
                                            <Wallet className="text-3xl" />
                                            <span className="text-xl font-black uppercase tracking-tight">Pagar</span>
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}
                    </main>
                    <aside className="w-32 bg-card border-l flex flex-col items-center py-10 gap-6 shrink-0">
                        <Button className="w-20 h-44 bg-primary text-primary-foreground rounded-full flex flex-col items-center justify-center gap-4 shadow-xl shadow-primary/30 group touch-button" onClick={() => setStep(s => Math.min(s + 1, 4))} disabled={step === 4 || (step===2 && flowerItems.length === 0)}>
                            <ArrowRight className="text-4xl group-hover:translate-x-1 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] [writing-mode:vertical-lr]">Siguiente</span>
                        </Button>
                        <Button className="w-20 h-28 bg-muted text-muted-foreground rounded-full flex flex-col items-center justify-center gap-3 hover:bg-border touch-button border" variant="outline" onClick={() => setStep(s => Math.max(s - 1, 1))} disabled={step === 1}>
                            <ArrowLeft className="text-3xl" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Atrás</span>
                        </Button>
                        <div className="mt-auto flex flex-col gap-4 pb-4">
                            <Button onClick={() => setIsHelpModalOpen(true)} variant="outline" className="w-16 h-16 rounded-2xl bg-muted text-muted-foreground flex items-center justify-center touch-button border">
                                <HelpCircle className="w-6 h-6"/>
                            </Button>
                             <Button onClick={() => setIsClearModalOpen(true)} variant="outline" className="w-16 h-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center touch-button border-destructive/20">
                                <Trash2 className="w-6 h-6"/>
                            </Button>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}
