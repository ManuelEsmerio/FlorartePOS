'use client';
import type { FlowerStem } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import Image from 'next/image';

interface AssistantProductCardProps {
    item: FlowerStem;
    onAdd: (item: FlowerStem, quantity: number) => void;
}

export function AssistantProductCard({ item, onAdd }: AssistantProductCardProps) {
    const stockVariant = item.stock < 10 ? 'destructive' : 'default';
    const stockText = item.stock < 10 ? `Bajo Stock: ${item.stock}` : `Stock: ${item.stock}`;
    const isFoliage = item.category === 'Follaje' || item.category === 'Base';

    return (
        <div className="bg-card rounded-3xl overflow-hidden border-2 border-border/50 shadow-sm flex flex-col group">
            <div className="h-48 relative overflow-hidden bg-muted">
                <Image 
                    src={item.imageUrl} 
                    alt={item.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint={item.imageHint}
                />
                <div className={cn(
                    "absolute top-4 left-4 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black",
                    stockVariant === 'destructive' ? 'bg-destructive/80 text-destructive-foreground' : 'bg-background/80 text-foreground'
                )}>{stockText}</div>
                <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-black text-primary shadow-sm">
                    {formatCurrency(item.price)}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
                <h4 className="text-lg font-bold text-foreground mb-6">{item.name}</h4>
                <div className="mt-auto grid grid-cols-3 gap-3">
                    {[1, 5, 10].map(quantity => (
                        <button
                            key={quantity}
                            onClick={() => onAdd(item, quantity)}
                            className={cn("h-20 border-2 rounded-2xl flex flex-col items-center justify-center active:scale-95 transition-all",
                                isFoliage 
                                ? "bg-secondary/20 text-secondary-foreground border-secondary/30 active:bg-secondary active:text-secondary-foreground"
                                : "bg-primary/10 text-primary-foreground border-primary/20 active:bg-primary active:text-primary-foreground"
                            )}
                        >
                            <span className="text-2xl font-black">+{quantity}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
