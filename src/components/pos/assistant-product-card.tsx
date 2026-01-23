'use client';
import type { FlowerStem } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import Image from 'next/image';
import { Button } from '../ui/button';

interface AssistantProductCardProps {
    item: FlowerStem;
    onAdd: (item: FlowerStem, quantity: number) => void;
}

export function AssistantProductCard({ item, onAdd }: AssistantProductCardProps) {
    const stockVariant = item.stock < 10 ? 'destructive' : 'default';
    const stockText = item.stock < 10 ? `Bajo Stock: ${item.stock}` : `Stock: ${item.stock}`;
    
    let buttonClass = "bg-primary/10 text-primary border-primary/5 hover:bg-primary/20";
    let priceClass = "text-primary";

    if (item.category === 'Peonia' || item.category === 'Lirio') {
        buttonClass = "bg-secondary/20 text-secondary-foreground border-secondary/10 hover:bg-secondary/30";
        priceClass = "text-secondary-foreground";
    } else if (item.category === 'Follaje' || item.category === 'Base') {
        buttonClass = "bg-muted text-muted-foreground border-border hover:bg-border";
        priceClass = "text-foreground";
    }

    return (
        <div className="bg-card rounded-3xl overflow-hidden shadow-premium flex flex-col border border-card">
            <div className="relative aspect-[4/3] bg-muted">
                <Image 
                    src={item.imageUrl} 
                    alt={item.name} 
                    fill 
                    className="object-cover"
                    data-ai-hint={item.imageHint}
                />
                 <span className={cn("absolute top-4 left-4 px-3 py-1 text-white text-[10px] font-black rounded-full backdrop-blur-md",
                    stockVariant === 'destructive' ? 'bg-destructive/80' : 'bg-black/40'
                 )}>
                    {stockText}
                </span>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                    <h3 className="text-base font-bold text-foreground leading-tight pr-2">{item.name}</h3>
                    <span className={cn("font-black text-base shrink-0", priceClass)}>{formatCurrency(item.price)}</span>
                </div>
                <div className="mt-auto grid grid-cols-3 gap-3">
                    {[1, 5, 10].map(quantity => (
                        <Button
                            key={quantity}
                            onClick={() => onAdd(item, quantity)}
                            className={cn("h-14 rounded-2xl font-black text-sm touch-button border", buttonClass)}
                        >
                            +{quantity}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
}
