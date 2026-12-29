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
      {/* Top Banner with Vibrant Palette Accent */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-stone-900 text-white text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-300" />
        <span>Hand-Painted Art & Custom Portraits • Delivering Across GIKI & Pakistan 🎨</span>
      </div>

      <header
        className={`sticky top-0 z-45 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xs py-3 border-b border-red-100'
            : 'bg-[#FBFBFA] py-5 border-b border-[#EAE8E3]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand using exact LP shape */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 group text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-white p-1.5 shadow-md border border-stone-200 group-hover:scale-105 transition-transform flex items-center justify-center">
                <svg viewBox="0 0 500 500" className="w-full h-full object-contain" aria-label="Paint Labs LP Logo">
                  {/* Red Letter P */}
                  <path d="M 108 94 L 392 94 C 420 94 445 110 455 135 C 468 165 468 200 455 230 C 445 255 420 271 392 271 L 195 271 L 195 190 L 380 190 C 390 190 400 185 405 175 C 410 165 410 150 405 140 C 400 130 390 125 380 125 L 108 125 Z" fill="#D32F2F" />
                  {/* Black Letter L */}
                  <path d="M 108 190 L 108 406 L 330 406 L 330 341 L 173 341 L 173 190 Z" fill="#191918" />
                </svg>
              </div>
              <div>
                <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-gray-900 group-hover:text-red-600 transition-colors flex items-center gap-1.5">
                  Paint Labs
                </span>
                <span className="block text-[10px] uppercase tracking-widest font-bold text-red-600">
                  Where color is made
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddPaintingOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-full transition-colors border border-red-200 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Painting</span>
            </button>

            <button
              onClick={() => onSelectCategory('wishlist')}
              className="relative p-2.5 text-gray-700 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-stone-900 to-red-700 hover:from-red-700 hover:to-stone-900 text-white text-xs font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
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