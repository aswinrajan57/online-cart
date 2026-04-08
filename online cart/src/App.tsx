import { useState, useMemo } from 'react';
import { Cart, ComparisonMode, ShoppingItem } from './types';
import { INITIAL_CARTS, MOCK_ITEMS } from './constants';
import Navbar from './components/Navbar';
import CartColumn from './components/CartColumn';
import { Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [carts, setCarts] = useState<Cart[]>(INITIAL_CARTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('none');

  // Handle moving items between carts
  const handleMoveItem = (itemId: string, fromCartId: string, toCartId: string) => {
    setCarts(prevCarts => {
      const fromCart = prevCarts.find(c => c.id === fromCartId);
      const toCart = prevCarts.find(c => c.id === toCartId);
      if (!fromCart || !toCart) return prevCarts;

      const itemToMove = fromCart.items.find(i => i.id === itemId);
      if (!itemToMove) return prevCarts;

      return prevCarts.map(cart => {
        if (cart.id === fromCartId) {
          return { ...cart, items: cart.items.filter(i => i.id !== itemId) };
        }
        if (cart.id === toCartId) {
          return { ...cart, items: [...cart.items, itemToMove] };
        }
        return cart;
      });
    });
  };

  // Handle removing items
  const handleRemoveItem = (itemId: string, cartId: string) => {
    setCarts(prevCarts => prevCarts.map(cart => {
      if (cart.id === cartId) {
        return { ...cart, items: cart.items.filter(i => i.id !== itemId) };
      }
      return cart;
    }));
  };

  // Handle adding a new cart
  const handleAddCart = () => {
    const newCart: Cart = {
      id: `cart-${Date.now()}`,
      name: `New Cart ${carts.length + 1}`,
      items: [],
    };
    setCarts([...carts, newCart]);
  };

  // Handle adding a random item to a cart
  const handleAddItem = (cartId: string) => {
    const randomItem = { ...MOCK_ITEMS[Math.floor(Math.random() * MOCK_ITEMS.length)], id: `item-${Date.now()}` };
    setCarts(prevCarts => prevCarts.map(cart => {
      if (cart.id === cartId) {
        return { ...cart, items: [...cart.items, randomItem] };
      }
      return cart;
    }));
  };

  const handleCheckout = (cartId: string) => {
    const cart = carts.find(c => c.id === cartId);
    if (cart) {
      alert(`Checking out ${cart.name} with ${cart.items.length} items!`);
      // In a real app, this would redirect to a checkout page
    }
  };

  const handleCheckoutAll = () => {
    const totalItems = carts.reduce((sum, cart) => sum + cart.items.length, 0);
    if (totalItems === 0) return;
    alert(`Checking out all carts with ${totalItems} items total!`);
  };

  // Filter carts based on search query
  const filteredCarts = useMemo(() => {
    if (!searchQuery) return carts;
    return carts.map(cart => ({
      ...cart,
      items: cart.items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.retailer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }));
  }, [carts, searchQuery]);

  // Identify duplicate items across carts for comparison mode
  const duplicateIds = useMemo(() => {
    const seenNames = new Map<string, string[]>(); // name -> array of item IDs
    carts.forEach(cart => {
      cart.items.forEach(item => {
        const existing = seenNames.get(item.name) || [];
        seenNames.set(item.name, [...existing, item.id]);
      });
    });

    const duplicates = new Set<string>();
    seenNames.forEach((ids) => {
      if (ids.length > 1) {
        ids.forEach(id => duplicates.add(id));
      }
    });
    return duplicates;
  }, [carts]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddCart={handleAddCart}
        comparisonMode={comparisonMode}
        onComparisonChange={setComparisonMode}
        onCheckoutAll={handleCheckoutAll}
      />

      <main className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar">
        <div className="p-6 h-full min-w-max flex gap-6 items-start">
          <AnimatePresence mode="popLayout">
            {filteredCarts.map((cart) => (
              <motion.div
                key={cart.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                <CartColumn
                  cart={cart}
                  allCarts={carts}
                  onMoveItem={handleMoveItem}
                  onRemoveItem={handleRemoveItem}
                  onCheckout={handleCheckout}
                  onAddItem={handleAddItem}
                  comparisonMode={comparisonMode}
                  duplicateIds={duplicateIds}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Add Cart Placeholder */}
          <button
            onClick={handleAddCart}
            className="group w-80 h-[calc(100vh-12rem)] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-slate-500">Create New Cart</p>
              <p className="text-xs text-slate-400 mt-1">Organize your shopping lists</p>
            </div>
          </button>
        </div>
      </main>

      {/* Global Footer Stats */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            System Active
          </div>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-3 h-3" />
            {carts.length} Active Carts
          </div>
        </div>
        <div>
          Total Value: ${carts.reduce((sum, c) => sum + c.items.reduce((s, i) => s + i.price, 0), 0).toFixed(2)}
        </div>
      </footer>
    </div>
  );
}
