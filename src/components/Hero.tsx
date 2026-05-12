import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section id="ritual" ref={container} className="relative min-h-[110vh] w-full flex items-center justify-center overflow-hidden bg-sand">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[60vw] h-[40vw] bg-espresso/30 blur-[150px] rounded-full pointer-events-none" />

      {/* Center Cinematic Image */}
      <motion.div 
        style={{ y: y1 }} 
        className="absolute top-[10%] md:top-[15%] w-[85%] md:w-[60%] h-[75vh] md:h-[90vh] z-0 overflow-hidden shadow-cinematic"
      >
        <motion.div 
          initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}
          animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <motion.img 
            style={{ scale: imageScale }}
            src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=1600" 
            alt="Coffee ritual" 
            className="w-full h-full object-cover filter brightness-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sand/90 via-transparent to-transparent" />
        </motion.div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-20 pt-48 md:pt-32 text-center md:text-left flex flex-col items-center justify-between h-[80vh]">
        <div className="w-full flex-1 flex flex-col justify-between">
          <div className="flex flex-col md:flex-row justify-between items-end w-full">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-gold/80 font-medium"
            >
              Kusursuz Hassasiyet <br/> <span className="text-ink-light">Sınırlı Üretim</span>
            </motion.p>

            <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 1.2 }}
               className="text-xs md:text-sm text-ink-light/70 font-light leading-relaxed max-w-[280px] md:text-right hidden md:block"
             >
               Ağaçların arasındaki sessiz boşlukla tanımlanan kahveyi deneyimleyin. 
               Japon zanaatkârlığının disipliniyle elde kavrulmuştur.
             </motion.p>
          </div>

          <div className="w-full text-center mt-auto md:mt-24 pointer-events-none">
            <h1 className="text-[12vw] sm:text-[14vw] md:text-[16vw] font-serif text-ink leading-[0.75] tracking-tighter mix-blend-difference relative z-30">
              <div className="overflow-hidden">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-medium"
                >
                  Bilinçli
                </motion.span>
              </div>
              <div className="overflow-hidden flex items-center justify-center gap-6 md:gap-12 w-full mt-2 md:-mt-8">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-12 h-[1px] md:w-32 md:h-[2px] bg-gold"
                />
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="block italic font-light text-gold"
                >
                  Işığın
                </motion.span>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-12 h-[1px] md:w-32 md:h-[2px] bg-gold"
                />
              </div>
               <div className="overflow-hidden mt-2 md:-mt-8">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-medium"
                >
                  Ritüeli
                </motion.span>
              </div>
            </h1>
          </div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
           className="relative z-30 mt-12 md:absolute md:bottom-20 md:left-1/2 md:-translate-x-1/2"
        >
           <a 
             href="#collection" 
             onClick={(e) => {
               e.preventDefault();
               document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
             }}
             className="relative group overflow-hidden border border-gold/30 px-10 py-5 text-[10px] tracking-[0.2em] uppercase text-ink-light hover:text-sand transition-colors duration-500 bg-sand backdrop-blur-md block"
           >
             <span className="relative z-10 font-medium">Yolculuğa Başla</span>
             <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] z-0" />
           </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 w-full flex justify-center text-ink-light/40 z-20 overflow-hidden"
      >
         <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-16 bg-gold/50"
         />
      </motion.div>
    </section>
  );
}

