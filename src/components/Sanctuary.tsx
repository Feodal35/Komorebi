import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Sanctuary() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });

  const img1Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [100, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section id="sanctuary" ref={container} className="py-32 md:py-64 bg-sand-dark text-ink-light relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 items-center mb-32 md:mb-48">
          
          <div className="md:col-span-5 md:col-start-2 z-20">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] uppercase tracking-[0.3em] font-medium text-gold mb-8 flex items-center gap-4"
            >
              <span className="w-8 h-[1px] bg-gold" />
              Deneyim
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7vw] font-serif text-ink-light leading-[0.9] mb-8 tracking-tighter"
            >
              Bilinçli <br/><span className="italic font-light text-gold text-4xl md:text-6xl">zihinler için bir alan</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-[13px] text-ink-light/70 leading-relaxed font-light max-w-md"
            >
              Aradaki boşluk anlamına gelen Japon 'Ma' felsefesi etrafında tasarlandı. Sığınağımız bir kafeden fazlası; o bir sessizlik ve hassasiyet ritüeli.
            </motion.p>
          </div>

          <div className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8 relative h-[50vh] md:h-[70vh]">
            <motion.div 
              style={{ y: img1Y }}
              className="w-full h-full shadow-cinematic overflow-hidden border border-ink/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200" 
                alt="Café interior" 
                className="w-full h-full object-cover scale-110 filter brightness-[0.7] contrast-[1.1]"
              />
            </motion.div>
            <div className="absolute -bottom-10 -left-8 md:-left-16 bg-sand-dark/80 backdrop-blur-xl border border-ink/10 p-8 shadow-soft hidden md:block z-30">
               <p className="text-[9px] tracking-widest uppercase mb-1 text-gold font-medium">Bar</p>
               <p className="text-xl font-serif text-ink-light">Hassas Demleme</p>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-8 items-start relative mt-32 md:mt-0">
           <motion.div 
             style={{ y: img2Y }}
             className="w-full md:w-[45%] md:ml-auto aspect-[3/4] shadow-cinematic overflow-hidden relative z-10 border border-ink/5 bg-[#0a0808]"
           >
             <img 
               src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=800" 
               alt="Quiet corner" 
               className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.2] grayscale-[0.3]"
             />
           </motion.div>
           
           {/* Asymmetrical large typo crossing over */}
           <motion.div 
             style={{ y: textY }}
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1, delay: 0.5 }}
             className="absolute md:top-1/4 left-0 md:left-[5%] w-full md:w-[70%] z-20 pointer-events-none mix-blend-difference text-ink bottom-10 md:bottom-auto"
           >
             <h3 className="text-[16vw] md:text-[9vw] font-serif leading-[0.8] tracking-tighter drop-shadow-xl md:drop-shadow-none">
               <span className="block italic text-gold font-light">Sığınağın</span>
               <span className="block md:ml-[15%]">kalbini</span>
               <span className="block">ziyaret edin.</span>
             </h3>
           </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 md:mt-48 max-w-sm mx-auto text-center relative z-30"
        >
          <p className="text-[13px] text-ink-light/70 mb-10 font-light leading-relaxed">
            Sığınağı bizzat deneyimlemeye davetlisiniz. Şehrin sessiz koridorlarında yer alan mekanımız, şafaktan gün batımına kadar açıktır.
          </p>
          <a 
            href="#footer" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block relative group overflow-hidden border border-ink/20 px-12 py-5 text-[10px] tracking-[0.2em] uppercase text-ink-light hover:text-sand transition-colors duration-500 bg-sand/5 backdrop-blur-md"
          >
            <span className="relative z-10 font-medium tracking-widest">Konum Bul</span>
            <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] z-0" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
