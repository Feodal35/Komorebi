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
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-6 mix-blend-difference text-white"
      >
        <div className="text-2xl font-serif tracking-wide">
          Komorebi Roast
        </div>
        
        <nav className="hidden md:flex items-center gap-12 text-[11px] uppercase tracking-widest font-medium">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              onClick={handleScroll}
              className="hover:opacity-60 transition-opacity"
            >
              {item.name}
            </a>
          ))}
        </nav>
        
        <button onClick={() => setIsCartOpen(true)} className="hover:opacity-60 transition-opacity">
          <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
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
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-sand-dark shadow-2xl z-50 flex flex-col"
            >
              <div className="p-8 flex items-center justify-between border-b border-ink/10">
                <h2 className="font-serif text-2xl text-ink">Sepetiniz</h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-ink/60 hover:text-ink transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
                <ShoppingBag className="w-12 h-12 stroke-[1] text-ink/20 mb-6" />
                <p className="font-serif text-xl text-ink mb-2">Sepetiniz şu an boş.</p>
                <p className="text-sm text-ink/60 font-light mb-8">
                  Koleksiyonumuzu keşfedin ve sizin için en uygun profili bulun.
                </p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="border border-ink/40 px-8 py-3 text-[10px] tracking-widest uppercase text-ink hover:bg-ink hover:text-sand transition-all duration-300"
                >
                  Alışverişe Başla
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
