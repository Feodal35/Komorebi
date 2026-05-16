import { motion } from 'framer-motion';

export function Quote() {
  return (
    <section className="h-[120vh] bg-[#0a0908] flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Cinematic Background Atmosphere */}
      <div className="absolute inset-0 z-0">
         <img 
           src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2400" 
           alt="Coffee dust atmosphere"
           className="w-full h-full object-cover filter brightness-[0.2] contrast-[1.5] blur-sm saturate-0"
         />
         <div className="absolute inset-0 bg-[#0a0908]/80 mix-blend-multiply" />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-48 bg-gradient-to-b from-transparent via-gold/40 to-transparent z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl text-center relative z-10"
      >
        <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-gold font-bold mb-16 block">Manifesto</span>
        
        <h2 className="text-[10vw] md:text-[6.5vw] font-serif text-ink-light leading-[0.8] tracking-tightest mb-16 px-4">
          <span className="block opacity-60">Every bean begins a</span>
          <span className="block text-gold italic font-light drop-shadow-[0_0_50px_rgba(197,163,107,0.4)]">Journey.</span>
        </h2>

        <p className="text-sm md:text-xl text-ink-light/40 font-light max-w-2xl mx-auto leading-relaxed border-t border-white/5 pt-16">
          "Kahve sadece bir içecek değil, dünyanın durduğu ve ışığın yapraklar arasından süzülerek ruhunuza dokunduğu o sessiz ritüeldir."
        </p>

        <div className="flex flex-col items-center gap-12 mt-24">
          <motion.div 
             animate={{ scale: [1, 1.1, 1] }}
             transition={{ repeat: Infinity, duration: 4 }}
             className="w-24 h-24 border border-gold/20 rounded-full flex items-center justify-center relative"
          >
             <div className="absolute inset-0 bg-gold/5 blur-xl rounded-full" />
             <span className="text-gold font-serif text-4xl italic">K</span>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-48 bg-gradient-to-t from-transparent via-gold/40 to-transparent z-10" />
    </section>
  );
}
