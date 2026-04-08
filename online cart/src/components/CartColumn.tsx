import { Cart, ShoppingItem as ShoppingItemType, ComparisonMode } from '../types';
import { TAX_RATE } from '../constants';
import ShoppingItemCard from './ShoppingItemCard';
import { ShoppingBag, CreditCard, Plus, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartColumnProps {
  cart: Cart;
  allCarts: Cart[];
  onMoveItem: (itemId: string, fromCartId: string, toCartId: string) => void;
  onRemoveItem: (itemId: string, cartId: string) => void;
  onCheckout: (cartId: string) => void;
  onAddItem: (cartId: string) => void;
  comparisonMode: ComparisonMode;
  duplicateIds: Set<string>;
}

export default function CartColumn({
  cart,
  allCarts,
  onMoveItem,
  onRemoveItem,
  onCheckout,
  onAddItem,
  comparisonMode,
  duplicateIds
}: CartColumnProps) {
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col w-80 flex-shrink-0 bg-slate-100/50 rounded-2xl border border-slate-200/60 h-full max-h-[calc(100vh-12rem)] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-bottom border-slate-200 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-slate-500" />
              {cart.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button className="text-slate-400 hover:text-slate-600 p-1">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-200/60">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {cart.items.length > 0 ? (
            cart.items.map((item) => (
              <ShoppingItemCard
                key={item.id}
                item={item}
                cartId={cart.id}
                carts={allCarts}
                onMove={onMoveItem}
                onRemove={onRemoveItem}
                highlight={comparisonMode !== 'none' && duplicateIds.has(item.id)}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-slate-400"
            >
              <ShoppingBag className="w-8 h-8 mb-2 opacity-20" />
              <p className="text-xs font-medium">Cart is empty</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="p-3 bg-white/50 border-t border-slate-200 space-y-2">
        <button
          onClick={() => onAddItem(cart.id)}
          className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98]"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Item
        </button>
        <button
          onClick={() => onCheckout(cart.id)}
          disabled={cart.items.length === 0}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          <CreditCard className="w-3.5 h-3.5" />
          Checkout Cart
        </button>
      </div>
    </div>
  );
}
