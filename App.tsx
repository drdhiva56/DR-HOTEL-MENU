import React, { useState, useMemo } from 'react';
import { ShoppingCart, Search, UtensilsCrossed } from 'lucide-react';
import MenuSection from './components/MenuSection';
import Cart from './components/Cart';
import AIChef from './components/AIChef';
import { MENU_ITEMS, APP_TITLE, CURRENCY_SYMBOL } from './constants';
import { MenuCategory, CartItem, MenuItem } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    // Optional: Visual feedback could be added here
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartTotalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Filter items based on search and category
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  // Group filtered items by category for display
  const groupedItems = useMemo(() => {
    const groups: Partial<Record<MenuCategory, MenuItem[]>> = {};
    Object.values(MenuCategory).forEach(cat => {
      const itemsInCat = filteredItems.filter(i => i.category === cat);
      if (itemsInCat.length > 0) {
        groups[cat] = itemsInCat;
      }
    });
    return groups;
  }, [filteredItems]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-[#ff5722] text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <UtensilsCrossed size={28} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{APP_TITLE} MENU</h1>
            </div>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-white/10 rounded-full transition-colors group"
            >
              <ShoppingCart size={28} />
              {cartTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-[#ff5722] text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-sm group-hover:scale-110 transition-transform">
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative w-full sm:max-w-md">
              <input
                type="text"
                placeholder="Search for dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-sm"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
            </div>

            <div className="flex gap-2 overflow-x-auto w-full pb-2 sm:pb-0 scrollbar-hide">
              <button
                onClick={() => setActiveCategory('All')}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === 'All' 
                    ? 'bg-white text-[#ff5722] shadow-sm' 
                    : 'bg-[#ff5722] border border-white/30 text-white hover:bg-[#f4511e]'
                }`}
              >
                All
              </button>
              {Object.values(MenuCategory).map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat 
                      ? 'bg-white text-[#ff5722] shadow-sm' 
                      : 'bg-[#ff5722] border border-white/30 text-white hover:bg-[#f4511e]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {Object.entries(groupedItems).length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">No items found matching your search.</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-4 text-[#ff5722] font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          Object.entries(groupedItems).map(([category, items]) => (
            <MenuSection 
              key={category} 
              title={category} 
              items={items} 
              onAddToCart={addToCart} 
            />
          ))
        )}
      </main>

      {/* Cart & Chat */}
      <Cart 
        items={cartItems} 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />

      <AIChef />
    </div>
  );
};

export default App;