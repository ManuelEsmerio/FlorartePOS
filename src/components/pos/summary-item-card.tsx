'use client';

import { motion, PanInfo } from 'framer-motion';
import type { RecipeItem } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import Image from 'next/image';
import { Trash2 } from 'lucide-react';

interface SummaryItemCardProps {
  item: RecipeItem;
  onRemove: (id: string) => void;
}

export function SummaryItemCard({ item, onRemove }: SummaryItemCardProps) {
    const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x < -60) {
            onRemove(item.id);
        }
    };

    return (
        <motion.div
            layout
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="relative"
        >
            <div className="absolute inset-0 bg-destructive rounded-3xl flex items-center justify-end px-6 text-destructive-foreground">
                <Trash2 size={24} />
            </div>
            <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={{ left: 0.2, right: 0 }}
                onDragEnd={handleDragEnd}
                className="relative group flex items-center gap-6 p-5 rounded-3xl bg-muted/50 border-2 border-transparent hover:border-primary/20 transition-all cursor-grab active:cursor-grabbing"
            >
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm bg-card">
                    <Image alt={item.name} className="w-full h-full object-cover" src={item.imageUrl} width={96} height={96} data-ai-hint={item.imageHint}/>
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                        <h4 className="text-xl font-black text-foreground tracking-tight">{item.name}</h4>
                        <p className="text-xl font-black text-primary">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground mb-3">{item.category}</p>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-card border text-xs font-bold text-muted-foreground">Cant: {item.quantity} unidad(es)</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
