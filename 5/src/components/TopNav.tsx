import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, Sparkles, Plus, Palette } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface TopNavProps {
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
}

export const TopNav: React.FC<TopNavProps> = ({ onSelectCategory, selectedCategory }) => {
  const { cart, wishlist, setIsCartOpen, setIsAddPaintingOpen } = useShop();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner with Colorful Accent */}
      <div className="bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 text-white text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-yellow-300" />
        <span>Hand-Painted Art & Custom Portraits • Delivering Across GIKI & Pakistan 🎨</span>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-xs py-3 border-b border-rose-100'
            : 'bg-[#FBFBFA] py-5 border-b border-[#EAE8E3]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 group text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-indigo-600 p-0.5 shadow-md group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center overflow-hidden">
                  <img
                    src="/assets/logo.png"
                    alt="Paint Labs Logo"
                    className="w-full h-full object-contain p-1"
                    onError={(e) => {
                      // Fallback if image path resolves differently
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
              </div>
              <div>
                <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-gray-900 group-hover:text-rose-600 transition-colors">
                  Paint Labs
                </span>
                <span className="block text-[10px] uppercase tracking-widest font-semibold text-rose-500">
                  Where color is made
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddPaintingOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-full transition-colors border border-rose-200 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Painting</span>
            </button>

            <button
              onClick={() => onSelectCategory('wishlist')}
              className="relative p-2.5 text-gray-700 hover:text-rose-600 rounded-full hover:bg-rose-50 transition-colors cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-rose-600 hover:to-indigo-600 text-white text-xs font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              {totalCartItems > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-white text-gray-900 rounded-full text-[10px] font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};