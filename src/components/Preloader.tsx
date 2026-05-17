import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
           exit={{ y: "-100%", transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }}
           className="fixed inset-0 z-[10000] bg-[#0a0908] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Animated Background Text */}
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.03 }}
            className="absolute text-[40vw] font-serif leading-none text-ink-light pointer-events-none select-none"
          >
            KAVRUM
          </motion.h2>

          <div className="relative flex flex-col items-center">
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1 }}
               className="mb-12"
            >
               <span className="text-gold font-serif text-6xl md:text-8xl italic drop-shadow-[0_0_30px_rgba(197,163,107,0.4)]">K</span>
            </motion.div>

            <div className="w-64 h-[1px] bg-white/5 relative overflow-hidden mb-6">
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                className="absolute inset-0 bg-gold origin-left"
              />
            </div>

            <div className="flex justify-between w-64">
               <span className="text-[10px] tracking-[0.4em] uppercase text-gold/40 font-bold">Ritüel Başlatılıyor</span>
               <span className="text-[10px] tracking-[0.4em] uppercase text-gold font-bold">{progress}%</span>
            </div>
          </div>

          <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
             <p className="text-[9px] uppercase tracking-[0.6em] text-white/20">EST. 2026 — KOMOREBI ROAST</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
