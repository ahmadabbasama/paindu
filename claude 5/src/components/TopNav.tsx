import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Plus, Sparkles, Palette } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface TopNavProps {
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
}

export const TopNav: React.FC<TopNavProps> = ({ onSelectCategory, selectedCategory }) => {
  const { cartCount, wishlist, setIsCartOpen, setIsAddPaintingOpen } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Art' },
    { id: 'bikes', label: 'Bikes' },
    { id: 'cars', label: 'Cars' },
    { id: 'cityscapes', label: 'Cityscapes' },
    { id: 'spacescapes', label: 'Spacescapes' },
    { id: 'abstract', label: 'Abstract' },
  ];

  return (
    <>
      {/* Top Banner / Announcement */}
      <div className="bg-gradient-to-r from-amber-600 via-rose-600 to-indigo-600 text-white text-[11px] sm:text-xs font-medium py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
        <span>Hand-painted original art & custom portraits delivering across GIKI & Pakistan! 🚚🎨</span>
      </div>

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 via-rose-500 to-purple-600 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center overflow-hidden">
                <img src="/assets/images.png" alt="Paint Labs Logo" className="w-9 h-9 object-contain" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-editorial text-2xl font-bold tracking-tight bg-gradient-to-r from-stone-900 via-rose-900 to-amber-800 bg-clip-text text-transparent">
                Paint Labs
              </span>
              <span className="text-[10px] uppercase tracking-widest text-rose-600 font-semibold -mt-1">
                Where color is made ✨
              </span>
            </div>
          </a>

          {/* Desktop Categories */}
          <nav className="hidden lg:flex items-center gap-1 bg-rose-50/60 p-1.5 rounded-full border border-rose-100/60">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
                    active
                      ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-sm'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsAddPaintingOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-amber-500 to-rose-600 text-white text-xs font-semibold rounded-lg shadow-sm hover:opacity-95 transition-opacity"
            >
              <Plus className="w-4 h-4" />
              <span>Add Art</span>
            </button>

            <button
              onClick={() => onSelectCategory('wishlist')}
              className="relative p-2.5 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlist.length > 0 ? 'fill-rose-600 text-rose-600' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-semibold">{cartCount}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-rose-100 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 px-3 text-xs font-medium rounded-lg text-left ${
                    selectedCategory === cat.id ? 'bg-rose-600 text-white' : 'bg-rose-50 text-stone-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setIsAddPaintingOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-lg text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Painting to Studio</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
};