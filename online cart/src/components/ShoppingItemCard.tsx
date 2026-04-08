import React from 'react';
import { ShoppingItem as ShoppingItemType, Cart } from '../types';
import { Trash, ArrowRightLeft, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface ShoppingItemProps {
  item: ShoppingItemType;
  cartId: string;
  carts: Cart[];
  onMove: (itemId: string, fromCartId: string, toCartId: string) => void;
  onRemove: (itemId: string, cartId: string) => void;
  highlight?: boolean;
}

const ShoppingItemCard: React.FC<ShoppingItemProps> = ({ 
  item, 
  cartId, 
  carts, 
  onMove, 
  onRemove,
  highlight 
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`group relative bg-white p-3 rounded-xl border transition-all duration-200 ${
        highlight 
          ? 'border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.15)] ring-1 ring-amber-400' 
          : 'border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'
      }`}
    >
      <div className="flex gap-3">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
          <img 
            src={item.image} 
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <h4 className="text-sm font-medium text-slate-900 truncate leading-tight">
              {item.name}
            </h4>
            <button 
              onClick={() => onRemove(item.id, cartId)}
              className="text-slate-400 hover:text-red-500 transition-colors p-1 -mr-1"
            >
              <Trash className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900">
              ${item.price.toFixed(2)}
            </span>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 uppercase tracking-wider">
              {item.retailer}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="relative inline-block text-left">
              <select
                onChange={(e) => onMove(item.id, cartId, e.target.value)}
                value=""
                className="appearance-none bg-slate-50 border border-slate-200 text-[11px] text-slate-600 py-1 pl-2 pr-6 rounded-md hover:bg-slate-100 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                <option value="" disabled>Move to...</option>
                {carts.filter(c => c.id !== cartId).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <ArrowRightLeft className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
            </div>
            
            <a 
              href="#" 
              className="text-slate-400 hover:text-slate-600 transition-colors"
              onClick={(e) => e.preventDefault()}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {highlight && (
        <div className="absolute -top-2 -right-2 bg-amber-400 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
          Duplicate
        </div>
      )}
    </motion.div>
  );
};

export default ShoppingItemCard;
