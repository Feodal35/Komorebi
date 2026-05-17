import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export function Substance() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });

  const textY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const img1Y = useTransform(scrollYProgress, [0, 1], [-80, 150]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <section id="method" ref={container} className="relative py-48 md:py-80 w-full bg-[#0a0908] flex items-center justify-center overflow-hidden min-h-[120vh]">
      {/* Background Deep Grain Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      
      {/* Subtle background text */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], ['-30%', '30%']) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 overflow-hidden opacity-[0.05]"
      >
        <h2 className="text-[40vw] font-serif leading-[0.5] whitespace-nowrap text-ink-light tracking-tighter mask-radial">ZANAAT</h2>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-24 md:gap-0 lg:gap-20">
          
          {/* Cinematic Composition */}
          <div className="w-full md:w-3/5 relative h-[70vh] md:h-[100vh]">
            <motion.div 
              style={{ y: img1Y, rotate: rotate1 }}
              className="absolute right-0 top-0 w-4/5 h-[65vh] z-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden"
            >
               <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
               >
                 <img 
                   src="https://images.unsplash.com/photo-1511228539447-93a03af1b7c8?auto=format&fit=crop&q=80&w=1200" 
                   alt="Pouring espresso cinematic" 
                   className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.1] sepia-[0.1]"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
               </motion.div>
            </motion.div>
            
            <motion.div 
              style={{ y: img2Y }}
              className="absolute left-[-10%] bottom-[5%] w-3/5 h-[45vh] z-20 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9)] overflow-hidden border border-white/5"
            >
               <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                  className="w-full h-full"
               >
                 <img 
                   src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=1000" 
                   alt="Roasted beans detail" 
                   className="w-full h-full object-cover filter brightness-[0.5] contrast-[1.3] saturate-[0.8]"
                 />
                 <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent p-8 flex items-end">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold/60">Detail No. 042</span>
                 </div>
               </motion.div>
            </motion.div>
          </div>

          {/* Narrative Content */}
          <motion.div 
            style={{ y: textY }}
            className="w-full md:w-2/5 relative z-30 flex flex-col items-start px-4 md:px-0"
          >
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1.2 }}
               className="mb-12"
            >
              <div className="flex items-center gap-4 mb-10 overflow-hidden">
                <motion.div initial={{ x: -40 }} whileInView={{ x: 0 }} transition={{ duration: 1 }} className="w-12 h-[1px] bg-gold/40" />
                <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-semibold">Yöntem / The Method</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-serif text-ink leading-[0.85] mb-10 tracking-tightest">
                Ritüel <br/>
                <span className="italic font-light text-gold-muted/80 text-[10vw] md:text-[6.5vw] mix-blend-plus-lighter">Tanımlandı.</span>
              </h2>
              <p className="text-sm md:text-lg text-ink-light/50 leading-relaxed font-light mb-12 max-w-sm">
                Kavurma sürecimiz, her çekirdeğin içindeki saklı hikayeyi ortaya çıkarmak için tasarlanan sessiz bir koreografidir. 
                Isı ve zamanın kusursuz dengesi, bir içecekten fazlasını; bir meditasyonu yaratır.
              </p>
            </motion.div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-6 border border-gold/20 text-[10px] uppercase tracking-[0.4em] text-ink-light bg-espresso shadow-cinematic flex items-center gap-6 group hover:border-gold/60 transition-all duration-700"
            >
              Yöntemi Keşfedin
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500 text-gold" />
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
