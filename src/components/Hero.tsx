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
    <section id="ritual" ref={container} className="relative h-[250vh] w-full bg-sand">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Immersive Background */}
        <motion.div 
          style={{ scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1620189507195-68309c04c4d0?auto=format&fit=crop&q=80&w=2400" 
            alt="Coffee ritual" 
            className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.2] grayscale-[0.2]"
          />
          {/* Vignette & Gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#050505_100%)] opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-sand via-transparent to-transparent opacity-90" />
        </motion.div>

        {/* Ambient Lights */}
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-gold/10 blur-[150px] rounded-full pointer-events-none z-0" />
        <div className="absolute bottom-10 left-10 w-[50vw] h-[50vw] bg-espresso/50 blur-[150px] rounded-full pointer-events-none z-0" />

        {/* Floating Typography Sequence */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none mt-20">
          <div className="overflow-hidden w-full flex justify-center">
            <motion.h1 
              style={{ x: titleLeftX }}
              className="text-[15vw] sm:text-[18vw] md:text-[22vw] font-serif text-ink-light leading-[0.7] tracking-tighter whitespace-nowrap drop-shadow-2xl"
            >
              <motion.span 
                initial={{ y: "120%", rotate: 10, filter: 'blur(20px)' }}
                animate={{ y: 0, rotate: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="block origin-bottom-left"
              >
                Komo
              </motion.span>
            </motion.h1>
          </div>
          
          <div className="overflow-hidden w-full flex justify-center flex-row items-center gap-4 md:gap-10 -mt-2 md:-mt-8">
            <motion.div 
               style={{ opacity: elementsOpacity }}
               initial={{ scaleX: 0 }} 
               animate={{ scaleX: 1 }} 
               transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }} 
               className="w-16 md:w-48 h-[1px] md:h-[2px] bg-gold origin-left" 
            />
            <motion.h1 
              style={{ x: titleRightX }}
              className="text-[15vw] sm:text-[18vw] md:text-[22vw] font-serif text-gold leading-[0.7] tracking-tighter whitespace-nowrap italic font-light drop-shadow-2xl"
            >
              <motion.span 
                initial={{ y: "120%", rotate: -10, filter: 'blur(20px)' }}
                animate={{ y: 0, rotate: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="block origin-bottom-right"
              >
                rebi
              </motion.span>
            </motion.h1>
            <motion.div 
               style={{ opacity: elementsOpacity }}
               initial={{ scaleX: 0 }} 
               animate={{ scaleX: 1 }} 
               transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }} 
               className="w-16 md:w-48 h-[1px] md:h-[2px] bg-gold origin-right" 
            />
          </div>
        </div>

        {/* Overlay Content */}
        <motion.div 
          style={{ opacity: elementsOpacity, y: subtitleY }}
          className="relative z-20 flex flex-col items-center mt-[45vh] md:mt-[50vh] text-center px-4"
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-gold/90 font-medium mb-6"
          >
            Sınırlı Üretim • Hassas Zanaat
          </motion.p>
          
          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1.5, delay: 1.4 }}
             className="text-xs md:text-sm text-ink-light/60 font-light leading-relaxed max-w-[320px] md:max-w-md mx-auto mb-12"
           >
             Ağaçların arasındaki sessiz boşlukla tanımlanan kahveyi deneyimleyin. 
             Japon zanaatkârlığının disipliniyle elde kavrulmuştur.
           </motion.p>

           <motion.a 
             href="#collection" 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
             onClick={(e) => {
               e.preventDefault();
               document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
             }}
             className="relative group overflow-hidden border border-gold/40 px-12 py-5 text-[10px] tracking-[0.2em] uppercase text-ink-light hover:text-sand transition-colors duration-500 bg-sand/20 backdrop-blur-xl"
           >
             <span className="relative z-10 font-medium tracking-widest">Yolculuğa Başla</span>
             <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] z-0" />
           </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: elementsOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-10 w-full flex justify-center text-ink-light/40 z-20 overflow-hidden pointer-events-none"
        >
           <div className="flex flex-col items-center gap-4">
             <span className="text-[8px] uppercase tracking-[0.3em] font-medium text-gold/60">Keşfet</span>
             <motion.div 
                animate={{ y: [0, 15, 0], opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="w-[1px] h-16 bg-gold"
             />
           </div>
        </motion.div>
      </div>
    </section>
  );
}

