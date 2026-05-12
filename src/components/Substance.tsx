import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export function Substance() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });

  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const img1Y = useTransform(scrollYProgress, [0, 1], [-50, 100]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={container} className="relative py-32 md:py-64 w-full bg-sand-dark flex items-center justify-center overflow-hidden min-h-screen">
      {/* Subtle background text */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], ['-20%', '20%']) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 overflow-hidden opacity-[0.03]"
      >
        <h2 className="text-[35vw] font-serif leading-[0.7] whitespace-nowrap text-ink-light tracking-tighter mix-blend-overlay">ATMOSFER</h2>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-0">
          
          {/* Overlapping Images taking up left side, sticking out */}
          <div className="w-full md:w-3/5 md:-ml-12 relative h-[60vh] md:h-[90vh]">
            <motion.div 
              style={{ y: img1Y }}
              className="absolute right-0 top-0 w-3/4 h-3/4 z-10 shadow-cinematic"
            >
               <motion.div
                  initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}
                  whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
               >
                 <img 
                   src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1000" 
                   alt="Pour over coffee" 
                   className="w-full h-full object-cover filter contrast-[1.1] grayscale-[0.2]"
                 />
                 <div className="absolute inset-0 bg-ink/5" />
               </motion.div>
            </motion.div>
            
            <motion.div 
              style={{ y: img2Y }}
              className="absolute left-[10%] bottom-[10%] w-1/2 h-1/2 z-20 shadow-cinematic"
            >
               <motion.div
                  initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
                  whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="w-full h-full"
               >
                 <img 
                   src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800" 
                   alt="Coffee detail" 
                   className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.2]"
                 />
                 <div className="absolute inset-0 border border-ink/20 mix-blend-overlay m-4" />
               </motion.div>
            </motion.div>
          </div>

          {/* Text taking up right side, overlapping slightly to the left */}
          <motion.div 
            style={{ y: textY }}
            className="w-full md:w-2/5 md:pl-16 relative z-30 lg:-translate-x-12"
          >
            <div className="bg-sand-dark/60 backdrop-blur-2xl p-8 md:p-16 -ml-8 md:-ml-24 shadow-soft border border-ink/5">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[10px] uppercase tracking-[0.3em] text-gold mb-8 flex items-center gap-4 font-medium"
              >
                <span className="w-8 h-[1px] bg-gold" />
                Zanaat
              </motion.p>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl sm:text-6xl md:text-7xl font-serif text-ink-light leading-[1.0] mb-8 tracking-tighter"
              >
                Atmosferik <br/>
                <span className="italic font-light text-gold text-4xl md:text-6xl">Öz</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-sm text-ink-light/70 leading-relaxed font-light mb-12 max-w-[280px]"
              >
                Kavurma sürecimiz, lezzetin olgunlaştığı boşluk olan 'Ma'yı onurlandırır. 
                Hava akışını saplantılı bir hassasiyetle kontrol ederek güneşte kurutulmuş 
                narenciyenin uçucu notalarını yakalıyoruz.
              </motion.p>
              <motion.a 
                href="#origin"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('origin')?.scrollIntoView({ behavior: 'smooth' });
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="group flex items-center gap-6 text-[10px] font-medium tracking-[0.2em] uppercase text-ink-light w-max"
              >
                <span className="border-b border-ink/20 pb-2 group-hover:border-ink transition-colors">Yöntemi İncele</span>
                <div className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-ink group-hover:border-ink group-hover:text-sand transition-all duration-500">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500" />
                </div>
              </motion.a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
