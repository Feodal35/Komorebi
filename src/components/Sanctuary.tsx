import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Sanctuary() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });

  const img1Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [100, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section id="sanctuary" ref={container} className="py-48 md:py-80 bg-sand-dark text-ink relative overflow-hidden">
      {/* Background Subtle Texture */}
      <div className="absolute inset-0 bg-grain opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center mb-48 md:mb-64">
          
          <div className="md:col-span-5 md:col-start-1 z-20">
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="flex items-center gap-6 mb-12"
            >
               <div className="w-12 h-[1px] bg-gold/40" />
               <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] font-bold text-gold">The Sanctuary</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[14vw] md:text-[8vw] font-serif text-ink leading-[0.8] mb-12 tracking-tightest"
            >
              Quietness <br/><span className="italic font-light text-gold text-[10vw] md:text-[6vw] drop-shadow-[0_0_50px_rgba(197,163,107,0.3)]">Manifested.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.4 }}
              className="text-sm md:text-xl text-ink-light/40 leading-relaxed font-light max-w-md italic border-l border-gold/20 pl-8"
            >
              "Aradaki boşluk anlamına gelen Japon 'Ma' felsefesi etrafında tasarlandı. Sığınağımız bir kafeden fazlası; o bir sessizlik ve hassasiyet ritüeli."
            </motion.p>
          </div>

          <div className="md:col-span-6 md:col-start-7 relative h-[50vh] md:h-[80vh] group">
            <motion.div 
              style={{ y: img1Y }}
              className="w-full h-full shadow-[0_80px_150px_-30px_rgba(0,0,0,0.4)] overflow-hidden border border-white/10 relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1600" 
                alt="Café interior" 
                className="w-full h-full object-cover scale-110 filter brightness-[0.6] contrast-[1.1] transition-all duration-1000 group-hover:scale-100 group-hover:brightness-[0.8]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
            
            <div className="absolute -bottom-12 -left-12 bg-[#0a0908] p-10 shadow-2xl border border-white/5 hidden md:block z-30">
               <span className="block text-[9px] tracking-[0.4em] uppercase mb-4 text-gold/60 font-bold">Concept No. 01</span>
               <p className="text-3xl font-serif text-ink italic">The Interior Ma</p>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-8 items-start relative mt-48 md:mt-0 pb-32 md:pb-64">
           <motion.div 
             style={{ y: img2Y }}
             className="w-full md:w-1/2 md:ml-auto aspect-[3/4] shadow-[0_100px_150px_-50px_rgba(0,0,0,0.6)] overflow-hidden relative z-10 border border-white/5 bg-[#0a0908]"
           >
             <img 
               src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=1200" 
               alt="Quiet corner" 
               className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.4] saturate-[0.6]"
             />
             <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent opacity-60" />
           </motion.div>
           
           {/* Cinematic Large Headline overlay */}
           <motion.div 
             style={{ y: textY }}
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, delay: 0.6 }}
             className="absolute md:top-1/4 left-0 md:left-[5%] w-full md:w-[75%] z-20 pointer-events-none mix-blend-difference"
           >
             <h3 className="text-[18vw] md:text-[10vw] font-serif leading-[0.75] tracking-tightest drop-shadow-2xl text-ink-light">
               <span className="block italic text-gold font-light">Ethereal</span>
               <span className="block md:ml-[15%]">Sanctuary</span>
               <span className="block italic text-gold font-light md:ml-[5%]">Experience.</span>
             </h3>
           </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 md:mt-0 max-w-sm mx-auto text-center relative z-30"
        >
          <p className="text-sm md:text-xl text-ink-light/40 mb-16 font-light leading-relaxed italic">
            "Sığınağı bizzat deneyimlemeye davetlisiniz. Şehrin sessiz koridorlarında yer alan mekanımız, şafaktan gün batımına kadar açıktır."
          </p>
          <a 
            href="#footer" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-16 py-7 border border-gold/20 backdrop-blur-md overflow-hidden bg-espresso shadow-cinematic transition-all duration-700 hover:border-gold/60 inline-block"
          >
            <span className="relative z-10 text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-ink-light font-bold">Our Location</span>
            <div className="absolute inset-0 bg-gold/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-1000 ease-out z-0" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
