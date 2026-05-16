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
    <section ref={container} className="h-[400vh] bg-[#0a0908] relative -mt-[100vh]">
      <motion.div style={{ opacity: containerOpacity }} className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#0a0908]">
        
        {/* Cinematic Backdrop with Parallax */}
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 w-full h-full pointer-events-none z-0">
           <img 
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2400"
              alt="Cinematic coffee background"
              className="w-full h-full object-cover filter brightness-[0.15] contrast-[1.4] saturate-[0.6]"
           />
           <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0908] via-transparent to-[#0a0908] opacity-80" />
           <div className="absolute inset-0 bg-[#0a0908]/40 mix-blend-multiply" />
        </motion.div>

        {/* Cinematic Atmospheric Particles Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-30 mix-blend-screen">
           <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 animate-pulse" />
        </div>

        {/* Harmonic Rings of Time */}
        <motion.div 
          style={{ scale: ringScale1, opacity: ringOpacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] border border-gold/30 rounded-full pointer-events-none z-0 blur-[2px]"
        />
        <motion.div 
          style={{ scale: ringScale2, opacity: ringOpacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-gold/10 rounded-full pointer-events-none z-0 blur-[4px]"
        />

        {/* Ambient background light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gold/[0.03] blur-[180px] rounded-full pointer-events-none z-0" />

        {/* The Soul Visual (The Core) */}
        <motion.div 
          style={{ 
            scale: scaleCore, 
            rotate: rotateCore,
            filter: blurCore,
            opacity: opacityCore
          }}
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none z-20"
        >
          <div className="relative w-[75vw] h-[75vw] md:w-[45vw] md:h-[45vw]">
            <div className="w-full h-full rounded-full overflow-hidden shadow-[0_0_150px_rgba(197,163,107,0.2)] border border-white/5 relative">
              <img 
                src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=1600" 
                alt="The Core" 
                className="w-full h-full object-cover mix-blend-luminosity filter brightness-[0.8] contrast-[1.4] sepia-[0.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Spinning Ritual Border */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-dashed border-gold/20 rounded-full"
            />
          </div>
        </motion.div>

        {/* Journey Text Sequence 1 */}
        <motion.div 
          style={{ y: yText1, opacity: opacityText1, filter: blurText1, scale: scaleText1 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-30 text-center pointer-events-none px-6"
        >
          <div className="bg-[#0a0908]/60 backdrop-blur-3xl px-12 py-20 border border-white/10 rounded-full flex flex-col items-center justify-center aspect-square w-[100vw] sm:w-[90vw] md:w-[50vw] max-w-[600px] shadow-[0_100px_100px_-50px_rgba(0,0,0,0.8)] border-t border-white/20">
             <span className="text-[10px] sm:text-[12px] uppercase tracking-[0.6em] font-bold text-gold mb-12 opacity-80">Phase I: The Origin</span>
             <h2 className="text-[14vw] md:text-[7vw] font-serif text-ink leading-[0.8] tracking-tightest">
               Silence <br/>
               <span className="italic font-light text-gold text-[16vw] md:text-[9vw] drop-shadow-[0_0_50px_rgba(197,163,107,0.4)]">Defined.</span>
             </h2>
             <div className="w-16 h-[1px] bg-gold/40 mt-12" />
          </div>
        </motion.div>

        {/* Journey Text Sequence 2 */}
        <motion.div 
          style={{ y: yText2, opacity: opacityText2, filter: blurText2, scale: scaleText2 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-30 text-center pointer-events-none px-6"
        >
          <div className="bg-[#0a0908]/60 backdrop-blur-3xl px-12 py-20 border border-white/10 rounded-full flex flex-col items-center justify-center aspect-square w-[100vw] sm:w-[90vw] md:w-[50vw] max-w-[600px] shadow-[0_100px_100px_-50px_rgba(0,0,0,0.8)] border-t border-white/20">
            <span className="text-[10px] sm:text-[12px] uppercase tracking-[0.6em] font-bold text-gold mb-12 opacity-80">Phase II: The Soul</span>
            <h2 className="text-[12vw] md:text-[6.5vw] font-serif text-ink leading-[0.8] tracking-tightest">
               Crafted <br/>
               <span className="italic font-light text-gold text-[15vw] md:text-[8.5vw] drop-shadow-[0_0_50px_rgba(197,163,107,0.4)]">By Fire.</span>
            </h2>
            <div className="w-16 h-[1px] bg-gold/40 mt-12" />
          </div>
        </motion.div>

        {/* Transition Overlay */}
        <motion.div 
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 w-full h-full bg-[#0a0908] pointer-events-none z-50"
        />

      </motion.div>
    </section>
  );
}
