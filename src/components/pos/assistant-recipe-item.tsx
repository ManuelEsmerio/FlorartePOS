'use client';

import { motion, PanInfo } from 'framer-motion';
import type { RecipeItem } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

interface AssistantRecipeItemProps {
  item: RecipeItem;
  onRemove: (id: string) => void;
}

export function AssistantRecipeItem({ item, onRemove }: AssistantRecipeItemProps) {
  const isBase = item.category === 'Base';
  
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // If dragged more than 80px to the left, remove.
    if (info.offset.x < -80) {
      onRemove(item.id);
    }
  };

  const itemBgColor = isBase 
    ? 'bg-muted' 
    : item.category === 'Follaje' 
      ? 'bg-secondary/20'
      : 'bg-primary/10';

  const itemBorderColor = isBase 
    ? 'border-border'
    : item.category === 'Follaje'
      ? 'border-secondary/30'
      : 'border-primary/20';

  const itemTextColor = isBase
    ? 'text-muted-foreground'
    : item.category === 'Follaje'
      ? 'text-secondary-foreground'
      : 'text-primary';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ x: "-110%", opacity: 0, height: 0, margin: 0, padding: 0, border: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 40 }}
      className="relative"
    >
      <div className="absolute inset-y-0 right-0 bg-destructive rounded-2xl flex items-center justify-center text-destructive-foreground w-24">
        <Trash2 size={20} />
      </div>
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.2, right: 0 }}
        onDragEnd={handleDragEnd}
        className={cn(
            "relative p-4 rounded-2xl flex items-center justify-between cursor-grab active:cursor-grabbing border bg-card",
            itemBgColor,
            itemBorderColor
        )}
      >
        <div>
          <p className="text-sm font-bold text-foreground">{item.name}</p>
          <p className={cn(
            "text-[10px] font-bold uppercase",
            itemTextColor
            )}>
            {isBase ? 'Base' : `${item.quantity} x ${formatCurrency(item.price)}`}
          </p>
        </div>
        <p className="font-bold text-foreground">{formatCurrency(item.quantity * item.price)}</p>
      </motion.div>
    </motion.div>
  );
}
