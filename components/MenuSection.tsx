import React from 'react';
import { MenuItem } from '../types';
import { CURRENCY_SYMBOL } from '../constants';
import { Plus } from 'lucide-react';

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items, onAddToCart }) => {
  if (items.length === 0) return null;

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold text-gray-800 border-l-4 border-[#ff5722] pl-4 mb-6">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="bg-[#fafafa] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between border border-gray-100"
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-lg font-bold text-gray-800 leading-tight">{item.name}</h4>
                <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}></div>
              </div>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
              <span className="text-[#e91e63] font-bold text-lg">
                {CURRENCY_SYMBOL}{item.price.toFixed(2)}
              </span>
              <button
                onClick={() => onAddToCart(item)}
                className="bg-[#ff5722] text-white p-2 rounded-lg hover:bg-[#e64a19] active:scale-95 transition-all flex items-center gap-1 shadow-sm"
                aria-label={`Add ${item.name} to cart`}
              >
                <Plus size={18} />
                <span className="text-sm font-medium">Add</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuSection;