import { Search, Plus, ShoppingBag, Filter, LayoutGrid, LayoutList } from 'lucide-react';
import { ComparisonMode } from '../types';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddCart: () => void;
  comparisonMode: ComparisonMode;
  onComparisonChange: (mode: ComparisonMode) => void;
  onCheckoutAll: () => void;
}

export default function Navbar({
  searchQuery,
  onSearchChange,
  onAddCart,
  comparisonMode,
  onComparisonChange,
  onCheckoutAll
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Search */}
        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-none">CartFlow</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Multi-Cart Manager</p>
            </div>
          </div>
          
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search across all carts..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-slate-200 transition-all"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 custom-scrollbar">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/60">
            <button
              onClick={() => onComparisonChange('none')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                comparisonMode === 'none' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Normal
            </button>
            <button
              onClick={() => onComparisonChange('duplicates')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                comparisonMode === 'duplicates' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              Compare
            </button>
          </div>

          <div className="h-6 w-px bg-slate-200 mx-1" />

          <button
            onClick={onAddCart}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98] shadow-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Cart
          </button>
          
          <button
            onClick={onCheckoutAll}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all active:scale-[0.98] shadow-lg shadow-slate-200 whitespace-nowrap"
          >
            <LayoutList className="w-4 h-4" />
            Checkout All
          </button>
        </div>
      </div>
    </nav>
  );
}
