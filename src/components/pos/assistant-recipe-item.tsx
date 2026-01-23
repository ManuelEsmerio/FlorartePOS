'use client';

import { motion, PanInfo } from 'framer-motion';
import type { RecipeItem } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import Image from 'next/image';
import { Button } from '../ui/button';
import { X, Trash2 } from 'lucide-react';

interface AssistantRecipeItemProps {
  item: RecipeItem;
  onRemove: (id: string) => void;
}

export function AssistantRecipeItem({ item, onRemove }: AssistantRecipeItemProps) {
  const isBase = item.category === 'Base';
  
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // If dragged more than 60px to the left, remove.
    if (info.offset.x < -60) {
      onRemove(item.id);
    }
  };
  
  // Stop drag from initiating on the explicit delete button
  const stopPropagation = (e: React.PointerEvent) => e.stopPropagation();

  return (
    <motion.div
      layout
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 40 }}
      className="relative group"
    >
      {/* Background element shown during drag */}
      <div className="absolute inset-0 bg-destructive rounded-2xl flex items-center justify-end px-4 text-destructive-foreground">
          <Trash2 size={16} />
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.2, right: 0 }} // Allow elastic drag to the left
        onDragEnd={handleDragEnd}
        className="relative flex items-center gap-3 p-3 bg-muted/50 rounded-2xl border cursor-grab active:cursor-grabbing"
      >
          <div className="w-10 h-10 rounded-xl bg-card overflow-hidden flex-shrink-0">
              <Image src={item.imageUrl} alt={item.name} width={40} height={40} className="w-full h-full object-cover" data-ai-hint={item.imageHint}/>
          </div>
          <div className="flex-grow">
              <p className="text-[11px] font-bold text-foreground leading-tight">{item.name}</p>
              <p className="text-[10px] font-semibold text-muted-foreground">
                {item.quantity} u. {isBase ? '' : `× ${formatCurrency(item.price)}`}
              </p>
          </div>
          <div className="text-right">
              <p className="text-[11px] font-bold text-foreground">{formatCurrency(item.price * item.quantity)}</p>
          </div>
          <Button 
            size="icon" 
            variant="ghost" 
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-destructive text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity" 
            onClick={() => onRemove(item.id)}
            onPointerDown={stopPropagation}
          >
            <X className="w-3 h-3" />
          </Button>
      </motion.div>
    </motion.div>
  );
}
