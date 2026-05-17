import React, { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'RİTÜEL', href: '#ritual' },
  { name: 'KOLEKSİYON', href: '#collection' },
  { name: 'KÖKEN', href: '#origin' },
  { name: 'SIĞINAK', href: '#sanctuary' },
];

export function Nav() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-8 mix-blend-difference text-white pointer-events-none"
      >
        <div className="text-xl md:text-2xl font-serif tracking-tight flex items-center gap-3 pointer-events-auto cursor-pointer">
          <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center text-[10px] font-sans tracking-tighter">KR</div>
          <span className="hidden sm:inline">Komorebi Roast</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-16 text-[10px] uppercase tracking-[0.5em] font-semibold pointer-events-auto">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              onClick={handleScroll}
              className="relative group transition-opacity overflow-hidden py-1"
            >
              <span className="block transition-transform duration-700 ease-[0.16,1,0.3,1] group-hover:-translate-y-full opacity-60 group-hover:opacity-100">{item.name}</span>
              <span className="absolute top-full left-0 block transition-transform duration-700 ease-[0.16,1,0.3,1] group-hover:-translate-y-full text-gold">{item.name}</span>
            </a>
          ))}
        </nav>
        
        <button 
          onClick={() => setIsCartOpen(true)} 
          className="hover:text-gold transition-all duration-500 pointer-events-auto relative group"
        >
          <ShoppingBag className="w-5 h-5 stroke-[1] group-hover:stroke-[1.5] transition-all" />
          <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_10px_rgba(197,163,107,0.5)]" />
        </button>
      </motion.header>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 px-0"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a0908] shadow-[0_0_100px_rgba(0,0,0,1)] z-50 flex flex-col border-l border-white/[0.05]"
            >
              <div className="p-12 flex items-center justify-between border-b border-white/[0.03]">
                <h2 className="font-serif text-3xl text-ink italic">Seçiminiz</h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-gold/40 hover:text-gold transition-colors p-2"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
              <div className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 rounded-full border border-gold/10 flex items-center justify-center mb-10 relative">
                    <ShoppingBag className="w-8 h-8 stroke-[1] text-gold/30" />
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute -inset-2 border border-dashed border-gold/10 rounded-full"
                    />
                </div>
                <p className="font-serif text-2xl text-ink mb-4 italic">Henüz Bir Seçim Yapılmadı</p>
                <p className="text-[13px] text-ink-light/20 font-light mb-12 leading-relaxed max-w-[240px]">
                  "Sessizlikte demlenmiş bir seçim henüz yapılmadı. Koleksiyonumuzu keşfedin."
                </p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="group relative px-12 py-5 border border-gold/20 overflow-hidden transition-all duration-700 hover:border-gold"
                >
                  <span className="relative z-10 text-[10px] tracking-[0.5em] uppercase text-ink-light font-bold">Ritüelleri Keşfet</span>
                  <div className="absolute inset-0 bg-gold/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
