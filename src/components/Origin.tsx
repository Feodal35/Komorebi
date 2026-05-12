import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Origin() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });

  const imgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const cardY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="origin" ref={container} className="pt-32 pb-48 md:py-64 bg-sand relative overflow-hidden">
      <div className="container mx-auto px-6 relative">
        
        {/* The Image bleeding off the right */}
        <div className="w-full md:w-[85%] md:ml-auto h-[60vh] md:h-[80vh] relative overflow-hidden shadow-cinematic">
          <motion.div 
            style={{ y: imgY, scale: 1.1 }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80&w=1600" 
              alt="Coffee farm" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Tint */}
          <div className="absolute inset-0 bg-ink/20 mix-blend-multiply" />
        </div>

        {/* The offset floating card on the left */}
        <motion.div 
          style={{ y: cardY }}
          className="relative -mt-32 md:-mt-[40vh] bg-sand p-10 md:p-16 shadow-cinematic max-w-xl md:ml-12 z-20"
        >
          <div className="absolute top-0 right-10 w-[1px] h-32 bg-gold/50 -translate-y-full hidden md:block" />
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.2em] text-gold mb-8"
          >
            Belgesel Serisi 01
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif text-ink leading-[1.0] mb-8 tracking-tighter"
          >
            Yücelikte <br/><span className="italic font-light">Köksalmış.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-sm text-ink/70 leading-relaxed font-light mb-12"
          >
            Yolculuğumuz kavurma makinesinde değil, yüksek rakımlı volkanik yamaçların sessiz sisinde başlar. Burada hikayeyi toprak belirler.
          </motion.p>
          
          <div className="border-l border-ink/10 pl-6 space-y-8 relative">
            <div className="absolute left-0 top-0 w-[2px] h-12 bg-gold -translate-x-[1px]" />
            <div>
              <p className="text-[10px] text-ink/40 tracking-[0.2em] uppercase mb-2">Rakım</p>
              <p className="text-3xl font-serif text-ink">1,850m</p>
            </div>
            <div>
              <h3 className="text-lg font-serif text-ink mb-2">Toprağın Hafızası</h3>
              <p className="text-xs text-ink/60 leading-relaxed font-light">
                Volkanik kül, kahve bitkisinin onlarca yıl boyunca emdiği benzersiz bir mineral karmaşıklığı sağlar.
              </p>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
