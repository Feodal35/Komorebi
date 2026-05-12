import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Origin() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });

  const imgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const cardY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="origin" ref={container} className="pt-32 pb-48 md:py-64 bg-sand relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-transparent to-sand pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 w-full flex flex-col md:flex-row items-center justify-center">
        
        {/* The Image bleeding off the right */}
        <div className="w-full md:w-[70%] h-[60vh] md:h-[90vh] relative overflow-hidden shadow-cinematic">
          <motion.div 
            style={{ y: imgY, scale: 1.15 }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80&w=1600" 
              alt="Coffee farm" 
              className="w-full h-full object-cover filter brightness-[0.6] sepia-[0.2] hue-rotate-[-10deg]"
            />
          </motion.div>
          {/* Tint */}
          <div className="absolute inset-0 bg-ink/5 mix-blend-multiply" />
        </div>

        {/* The offset floating card on the left */}
        <motion.div 
          style={{ y: cardY }}
          className="relative -mt-32 md:-mt-0 md:-ml-[25%] bg-sand-dark/60 backdrop-blur-xl p-10 md:p-20 shadow-cinematic max-w-xl border border-ink-light/5"
        >
          <div className="absolute top-0 right-10 w-[1px] h-32 bg-gold/50 -translate-y-full hidden md:block" />
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-gold mb-8 font-medium"
          >
            Belgesel Serisi 01
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl font-serif text-ink-light leading-[0.9] mb-8 tracking-tighter"
          >
            Yücelikte <br/><span className="italic font-light text-gold text-4xl md:text-6xl">Köksalmış.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[13px] text-ink-light/70 leading-relaxed font-light mb-12"
          >
            Yolculuğumuz kavurma makinesinde değil, yüksek rakımlı volkanik yamaçların sessiz sisinde başlar. Burada hikayeyi toprak belirler.
          </motion.p>
          
          <div className="border-l border-ink/20 pl-6 space-y-8 relative">
            <div className="absolute left-0 top-0 w-[2px] h-12 bg-gold -translate-x-[1px]" />
            <div>
              <p className="text-[10px] text-ink/40 tracking-[0.3em] font-medium uppercase mb-2">Rakım</p>
              <p className="text-4xl font-serif text-ink-light">1,850<span className="text-xl text-ink/50 block md:inline font-sans mt-2 md:mt-0 font-light tracking-wide"> / metre</span></p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-ink-light mb-3">Toprağın Hafızası</h3>
              <p className="text-xs text-ink-light/60 leading-relaxed font-light">
                Volkanik kül, kahve bitkisinin onlarca yıl boyunca emdiği benzersiz bir mineral karmaşıklığı sağlar.
              </p>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
