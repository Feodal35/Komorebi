import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Origin() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: container, 
    offset: ['start start', 'end end'] 
  });

  const text1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.3], [0, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0, 0.15, 0.3], [100, 0, -100]);
  const text1Blur = useTransform(scrollYProgress, [0, 0.15, 0.3], ['20px', '0px', '20px']);

  const text2Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [100, 0, -100]);
  const text2Blur = useTransform(scrollYProgress, [0.3, 0.45, 0.6], ['20px', '0px', '20px']);

  const text3Opacity = useTransform(scrollYProgress, [0.6, 0.75, 1], [0, 1, 1]);
  const text3Y = useTransform(scrollYProgress, [0.6, 0.75, 1], [100, 0, 0]);
  const text3Blur = useTransform(scrollYProgress, [0.6, 0.75, 1], ['20px', '0px', '0px']);
  
  const img1Scale = useTransform(scrollYProgress, [0, 0.4], [1, 1.15]);
  const img1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0]);
  
  const img2Scale = useTransform(scrollYProgress, [0.25, 0.7], [1.1, 1]);
  const img2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.55, 0.65], [0, 1, 1, 0]);

  const img3Scale = useTransform(scrollYProgress, [0.55, 1], [1.1, 1]);
  const img3Opacity = useTransform(scrollYProgress, [0.55, 0.65, 1], [0, 1, 1]);

  return (
    <section id="origin" ref={container} className="h-[400vh] bg-[#0a0908] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Cinematic Parallax Layers */}
        <motion.div 
          style={{ opacity: img1Opacity, scale: img1Scale }} 
          className="absolute inset-0 w-full h-full origin-bottom"
        >
          <img 
            src="https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80&w=2400" 
            alt="Coffee farm mist" 
            className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.4] saturate-[0.6]"
          />
          <div className="absolute inset-0 bg-[#0a0908]/40 mix-blend-multiply" />
        </motion.div>

        {/* Layer 2: Hands & Soul */}
        <motion.div 
          style={{ opacity: img2Opacity, scale: img2Scale }} 
          className="absolute inset-0 w-full h-full origin-center"
        >
          <img 
            src="https://images.unsplash.com/photo-1587572236558-a3751c6d42c0?auto=format&fit=crop&q=80&w=2400" 
            alt="The Harvest" 
            className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.5] saturate-[0.5]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908] via-transparent to-[#0a0908] opacity-60" />
        </motion.div>

        {/* Layer 3: The Ritual */}
        <motion.div 
          style={{ opacity: img3Opacity, scale: img3Scale }} 
          className="absolute inset-0 w-full h-full origin-top"
        >
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2400" 
            alt="The Roasting" 
            className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.6] sepia-[0.1]"
          />
          <div className="absolute inset-0 bg-[#0a0908]/80 mix-blend-multiply" />
        </motion.div>

        {/* Narrative Flow */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-24">
          
          <div className="absolute top-32 left-6 md:left-24 flex items-center gap-6">
             <div className="w-12 h-[1px] bg-gold/40" />
             <p className="text-[10px] md:text-xs uppercase tracking-[0.5em] font-bold text-gold">Origin Chronicles / 01</p>
          </div>

          <div className="relative w-full max-w-5xl mx-auto h-[45vh]">
            
            {/* Story 1: Elevation */}
            <motion.div 
              style={{ opacity: text1Opacity, y: text1Y, filter: text1Blur }} 
              className="absolute inset-0 flex flex-col justify-center"
            >
              <h2 className="text-[14vw] md:text-[9vw] font-serif text-ink leading-[0.8] tracking-tightest mb-12">
                Born in <br/><span className="text-gold italic font-light drop-shadow-[0_0_60px_rgba(197,163,107,0.4)]">High Altitudes.</span>
              </h2>
              <p className="text-sm md:text-xl text-ink-light/40 font-light max-w-md leading-relaxed italic border-l border-gold/20 pl-8">
                "Yolculuğumuz kavurma makinesinde değil, 1,850 metrede, sönmüş volkanik yamaçların sessiz sisinde başlar."
              </p>
            </motion.div>

            {/* Story 2: Handpicked */}
            <motion.div 
              style={{ opacity: text2Opacity, y: text2Y, filter: text2Blur }} 
              className="absolute inset-0 flex flex-col justify-center items-end text-right"
            >
              <h2 className="text-[14vw] md:text-[9vw] font-serif text-ink leading-[0.8] tracking-tightest mb-12">
                Selected <br/><span className="text-gold italic font-light drop-shadow-[0_0_60px_rgba(197,163,107,0.4)]">By Hand.</span>
              </h2>
              <p className="text-sm md:text-xl text-ink-light/40 font-light max-w-md leading-relaxed italic border-r border-gold/20 pr-8">
                "Yalnızca en olgun kirazlar tek tek seçilir. Makine yok, acele yok. İnsan eliyle, doğanın fısıldadığı hızda."
              </p>
            </motion.div>

            {/* Story 3: Transmutation */}
            <motion.div 
              style={{ opacity: text3Opacity, y: text3Y, filter: text3Blur }} 
              className="absolute inset-0 flex flex-col justify-center"
            >
               <div className="space-y-12">
                 <h2 className="text-[12vw] md:text-[8vw] font-serif text-ink leading-[0.8] tracking-tightest">
                   Blessed <br/><span className="text-gold italic font-light drop-shadow-[0_0_60px_rgba(197,163,107,0.4)]">By Smoke.</span>
                 </h2>
                 <p className="text-sm md:text-xl text-ink-light/40 font-light max-w-lg leading-relaxed italic">
                   "Güneş altında kuruyan çekirdekler, hassas ateşin şefkatiyle ruhunu bulur. Her parti, kendi kaderini yazar."
                 </p>
                 <div className="flex gap-16 pt-8">
                   <div className="space-y-2">
                     <p className="text-[9px] uppercase font-bold text-gold/40 tracking-[0.4em]">Elevation</p>
                     <p className="text-4xl font-serif text-ink">1,850m</p>
                   </div>
                   <div className="space-y-2">
                     <p className="text-[9px] uppercase font-bold text-gold/40 tracking-[0.4em]">Process</p>
                     <p className="text-4xl font-serif text-ink">Natural</p>
                   </div>
                 </div>
               </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
