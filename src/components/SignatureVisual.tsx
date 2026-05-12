import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function SignatureVisual() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: container, 
    offset: ['start end', 'end end'] 
  });

  const scaleCore = useTransform(scrollYProgress, [0.2, 0.5, 1], [0.8, 1.2, 3.5]);
  const rotateCore = useTransform(scrollYProgress, [0.2, 1], [0, 90]);
  const blurCore = useTransform(scrollYProgress, [0.2, 0.4, 0.7], ['30px', '0px', '30px']);
  const opacityCore = useTransform(scrollYProgress, [0.1, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const ringScale1 = useTransform(scrollYProgress, [0.2, 1], [0.5, 4]);
  const ringScale2 = useTransform(scrollYProgress, [0.2, 1], [0.8, 5]);
  const ringOpacity = useTransform(scrollYProgress, [0.2, 0.6, 1], [0, 0.3, 0]);

  const yText1 = useTransform(scrollYProgress, [0.2, 0.4, 0.7], [150, 0, -200]);
  const opacityText1 = useTransform(scrollYProgress, [0.2, 0.4, 0.55], [0, 1, 0]);
  const blurText1 = useTransform(scrollYProgress, [0.2, 0.4, 0.55], ['20px', '0px', '20px']);
  const scaleText1 = useTransform(scrollYProgress, [0.2, 0.4, 0.55], [0.8, 1, 1.1]);

  const yText2 = useTransform(scrollYProgress, [0.45, 0.7, 0.95], [150, 0, -200]);
  const opacityText2 = useTransform(scrollYProgress, [0.55, 0.7, 0.85], [0, 1, 0]);
  const blurText2 = useTransform(scrollYProgress, [0.55, 0.7, 0.85], ['20px', '0px', '20px']);
  const scaleText2 = useTransform(scrollYProgress, [0.55, 0.7, 0.85], [0.8, 1, 1.1]);

  const bgScale = useTransform(scrollYProgress, [0.2, 1], [1, 1.2]);
  
  // Smoothly blend in from previous section
  const containerOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  return (
    <section ref={container} className="h-[400vh] bg-sand relative -mt-[100vh]">
      <motion.div style={{ opacity: containerOpacity }} className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]">
        
        {/* Cinematic Backdrop */}
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 w-full h-full pointer-events-none z-0">
           <img 
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=2400"
              alt="Cinematic background"
              className="w-full h-full object-cover filter brightness-[0.1] contrast-[1.5] sepia-[0.3]"
           />
           <div className="absolute inset-0 bg-[#050505]/80 mix-blend-multiply" />
        </motion.div>

        {/* Cinematic Rings */}
        <motion.div 
          style={{ scale: ringScale1, opacity: ringOpacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] border border-gold/30 rounded-full pointer-events-none z-0"
        />
        <motion.div 
          style={{ scale: ringScale2, opacity: ringOpacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-gold/10 rounded-full pointer-events-none z-0"
        />

        {/* Ambient background light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gold/5 blur-[150px] rounded-full pointer-events-none z-0" />

        {/* The Core Visual */}
        <motion.div 
          style={{ 
            scale: scaleCore, 
            rotate: rotateCore,
            filter: blurCore,
            opacity: opacityCore
          }}
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none z-10"
        >
          <div className="w-[70vw] h-[70vw] md:w-[45vw] md:h-[45vw] rounded-full overflow-hidden shadow-[0_0_150px_rgba(200,160,100,0.15)] border border-gold/5">
            <img 
              src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=1600" 
              alt="The Core" 
              className="w-full h-full object-cover mix-blend-luminosity filter brightness-[0.7] contrast-[1.5]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#050505]/60 to-transparent mix-blend-overlay" />
          </div>
        </motion.div>

        {/* Text Sequence 1 */}
        <motion.div 
          style={{ y: yText1, opacity: opacityText1, filter: blurText1, scale: scaleText1 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center pointer-events-none px-6"
        >
          <div className="bg-[#050505]/60 backdrop-blur-xl px-12 py-16 border border-gold/20 rounded-full flex flex-col items-center justify-center aspect-square w-[100vw] sm:w-[90vw] md:w-[45vw] max-w-[550px] shadow-2xl">
             <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.5em] font-medium text-gold mb-8">Öz'e İniş</p>
             <h2 className="text-[12vw] md:text-[6vw] font-serif text-ink-light leading-[0.8] tracking-tighter">
               Zamanın <br/>
               <span className="italic font-light text-gold text-[14vw] md:text-[8vw] drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Sıfır</span> <br /> Noktası
             </h2>
          </div>
        </motion.div>

        {/* Text Sequence 2 */}
        <motion.div 
          style={{ y: yText2, opacity: opacityText2, filter: blurText2, scale: scaleText2 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center pointer-events-none px-6"
        >
          <div className="bg-[#050505]/60 backdrop-blur-xl px-12 py-16 border border-gold/20 rounded-full flex flex-col items-center justify-center aspect-square w-[100vw] sm:w-[90vw] md:w-[45vw] max-w-[550px] shadow-2xl">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.5em] font-medium text-gold mb-8">Simya</p>
            <h2 className="text-[11vw] md:text-[5vw] font-serif text-ink-light leading-[0.8] tracking-tighter">
              Her Çekirdek <br/>
              <span className="italic font-light text-gold text-[13vw] md:text-[7vw] drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Kendi İçinde</span> <br/> Bir Evren
            </h2>
          </div>
        </motion.div>

        {/* Fade to next section */}
        <motion.div 
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 w-full h-full bg-sand-dark pointer-events-none z-30"
        />

      </motion.div>
    </section>
  );
}
