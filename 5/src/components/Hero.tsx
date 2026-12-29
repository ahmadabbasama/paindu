import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Palette, HeartHandshake } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-rose-50/50 via-purple-50/30 to-[#FBFBFA] border-b border-rose-100">
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-gradient-to-br from-rose-400/10 to-indigo-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-gradient-to-tr from-amber-400/10 to-rose-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-rose-200 rounded-full text-xs font-semibold text-rose-600 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-spin" />
              <span>GIKI's Premier Art Store & Custom Portraits</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl text-gray-900 font-normal leading-[1.1]">
              Where <span className="bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent font-semibold">color</span> is made.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-xl font-normal leading-relaxed">
              Explore hand-painted original canvases, vibrant bikes & cars art, spacescapes, and bespoke portraits crafted with passion and delivered right to your doorstep.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onExplore}
                className="px-7 py-3.5 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 text-sm cursor-pointer group"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('custom-portrait');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 bg-white hover:bg-gray-50 text-gray-800 font-semibold rounded-full border border-gray-300 shadow-sm transition-all text-sm cursor-pointer"
              >
                Commission Portrait
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-rose-100/80 text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">100% Original</h4>
                  <p className="text-[11px] text-gray-500">Hand-painted art</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">GIKI Delivery</h4>
                  <p className="text-[11px] text-gray-500">Safe & secure</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">Custom Work</h4>
                  <p className="text-[11px] text-gray-500">Bespoke portraits</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md rounded-3xl p-3 bg-gradient-to-tr from-rose-500 via-purple-600 to-indigo-600 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white rounded-2xl overflow-hidden shadow-inner">
                <div className="h-80 sm:h-96 bg-gradient-to-br from-rose-100 to-indigo-100 flex items-center justify-center relative group overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  <img
                    src="/assets/logo.png"
                    alt="Paint Labs Featured Art"
                    className="w-48 h-48 object-contain drop-shadow-2xl animate-pulse"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-white/50 shadow-md">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600">Featured Studio Piece</span>
                    <h3 className="font-editorial text-lg font-bold text-gray-900">Vibrant Canvas Collection</h3>
                    <p className="text-xs text-gray-600">Hand-crafted original oil & acrylic</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};