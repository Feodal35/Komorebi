import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);
  
  const titleLeftX = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']);
  const titleRightX = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const elementsOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section id="ritual" ref={container} className="relative h-[250vh] w-full bg-[#0a0908]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Immersive Background Layer */}
        <motion.div 
          style={{ scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2400" 
            alt="Coffee ritual atmosphere" 
            className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.2] saturate-[0.8]"
          />
          {/* Layered overlays for depth and mystery */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/90 via-transparent to-[#0a0908] z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#0a0908_100%)] opacity-60 z-10" />
        </motion.div>

        {/* Cinematic Particles/Mist Effect (CSS based for performance) */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden mix-blend-screen opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] animate-pulse opacity-40 scale-150 rotate-12" />
        </div>

        {/* Ambient Floating Glows */}
        <div className="absolute top-1/4 right-[5%] w-[40vw] h-[40vw] bg-gold/5 blur-[120px] rounded-full pointer-events-none z-10" />
        <div className="absolute bottom-1/4 left-[5%] w-[30vw] h-[30vw] bg-espresso/40 blur-[100px] rounded-full pointer-events-none z-10" />

        {/* Main Brand Title - Cinematic Reveal */}
        <div className="relative z-30 flex flex-col items-center justify-center pointer-events-none px-6">
          <div className="relative overflow-hidden pt-12">
            <h1 
              className="text-[20vw] md:text-[16vw] font-serif text-ink-light leading-[0.75] tracking-tightest flex flex-col md:flex-row items-center justify-center mix-blend-difference"
            >
              <motion.span 
                initial={{ y: "110%", rotate: 8, filter: 'blur(30px)', opacity: 0 }}
                animate={{ y: 0, rotate: 0, filter: 'blur(0px)', opacity: 1 }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="block origin-bottom-left"
              >
                Komo
              </motion.span>
              <motion.span 
                initial={{ y: "110%", rotate: -8, filter: 'blur(30px)', opacity: 0 }}
                animate={{ y: 0, rotate: 0, filter: 'blur(0px)', opacity: 1 }}
                transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="block text-gold italic font-light origin-bottom-right md:-ml-[2.5vw] drop-shadow-[0_0_80px_rgba(197,163,107,0.5)]"
              >
                rebi
              </motion.span>
            </h1>
            
            <motion.div 
               style={{ opacity: elementsOpacity }}
               initial={{ scaleX: 0 }} 
               animate={{ scaleX: 1 }} 
               transition={{ duration: 2.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }} 
               className="absolute top-full left-1/2 -translate-x-1/2 w-48 md:w-96 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mt-4 opacity-40" 
            />
          </div>
        </div>

        {/* Narrative Subtext Reveal */}
        <motion.div 
          style={{ opacity: elementsOpacity, y: subtitleY }}
          className="relative z-30 flex flex-col items-center mt-32 text-center max-w-xl px-10"
        >
          <div className="overflow-hidden mb-8">
            <motion.p 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.5, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] md:text-[13px] uppercase tracking-[0.5em] text-gold font-bold"
            >
              Sessizlikte İşlendi
            </motion.p>
          </div>
          
          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 2, delay: 2 }}
             className="text-xs md:text-lg text-ink-light/40 font-light leading-relaxed mb-16 italic"
           >
             "Her çekirdek bir yolculuğa başlar. Her fincan bir ritüel saklar."
           </motion.p>

           <motion.a 
             href="#collection" 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1.5, delay: 2.2, ease: [0.16, 1, 0.3, 1] }}
             onClick={(e) => {
               e.preventDefault();
               document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
             }}
             className="group relative px-14 py-6 border border-gold/10 backdrop-blur-md overflow-hidden bg-white/[0.02] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] transition-all duration-700 hover:border-gold/40"
           >
             <span className="relative z-10 text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-ink-light/80 font-bold group-hover:text-gold transition-colors duration-700">Koleksiyonu Keşfet</span>
             <div className="absolute inset-0 bg-gold/[0.03] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-1000 ease-out z-0" />
           </motion.a>
        </motion.div>

        {/* Cinematic Scroll indicator */}
        <motion.div 
          style={{ opacity: elementsOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1.5 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 z-40"
        >
          <div className="relative w-[1px] h-24 bg-white/[0.05] overflow-hidden">
             <motion.div 
               animate={{ y: ["-100%", "100%"] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="w-full h-1/2 bg-gradient-to-b from-transparent via-gold to-transparent"
             />
          </div>
          <span className="text-[8px] uppercase tracking-[0.6em] text-gold/20 font-bold">Derinliklere İn</span>
        </motion.div>
      </div>
    </section>
  );
}

