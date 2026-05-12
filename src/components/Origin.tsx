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
    <section id="origin" ref={container} className="h-[400vh] bg-espresso relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Layer 1: Mist & Soil */}
        <motion.div 
          style={{ opacity: img1Opacity, scale: img1Scale }} 
          className="absolute inset-0 w-full h-full origin-bottom"
        >
          <img 
            src="https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80&w=2000" 
            alt="Coffee farm mist" 
            className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.2]"
          />
          <div className="absolute inset-0 bg-ink/40" />
        </motion.div>

        {/* Layer 2: Hands & Harvest */}
        <motion.div 
          style={{ opacity: img2Opacity, scale: img2Scale }} 
          className="absolute inset-0 w-full h-full origin-center"
        >
          <img 
            src="https://images.unsplash.com/photo-1587572236558-a3751c6d42c0?auto=format&fit=crop&q=80&w=2000" 
            alt="Coffee cherries" 
            className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.3] grayscale-[0.3]"
          />
          <div className="absolute inset-0 bg-ink/50" />
        </motion.div>

        {/* Layer 3: Sun drying / Process */}
        <motion.div 
          style={{ opacity: img3Opacity, scale: img3Scale }} 
          className="absolute inset-0 w-full h-full origin-top"
        >
          <img 
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=2000" 
            alt="Coffee roasting/drying" 
            className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.4] sepia-[0.2]"
          />
          <div className="absolute inset-0 bg-ink/60" />
        </motion.div>

        {/* Content Overlays */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-24">
          
          <p className="absolute top-32 left-6 md:left-24 text-[10px] uppercase tracking-[0.4em] font-medium text-gold">
            Belgesel Serisi 01
          </p>

          <div className="relative w-full max-w-4xl mx-auto h-[40vh]">
            
            {/* Story 1 */}
            <motion.div 
              style={{ opacity: text1Opacity, y: text1Y, filter: text1Blur }} 
              className="absolute inset-0 flex flex-col justify-center"
            >
              <h2 className="text-[12vw] md:text-[9vw] font-serif text-ink-light leading-[0.8] tracking-tighter mb-8">
                Yücelikte <br/><span className="text-gold italic font-light drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Köksalmış.</span>
              </h2>
              <p className="text-sm md:text-base text-ink-light/70 font-light max-w-md leading-relaxed">
                Yolculuğumuz kavurma makinesinde değil, 1,850 metrede, sönmüş volkanik yamaçların sessiz sisinde başlar.
              </p>
            </motion.div>

            {/* Story 2 */}
            <motion.div 
              style={{ opacity: text2Opacity, y: text2Y, filter: text2Blur }} 
              className="absolute inset-0 flex flex-col justify-center items-end text-right"
            >
              <h2 className="text-[12vw] md:text-[9vw] font-serif text-ink-light leading-[0.8] tracking-tighter mb-8 pr-12 md:pr-0">
                Zamanın <br/><span className="text-gold italic font-light drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Meyvesi.</span>
              </h2>
              <p className="text-sm md:text-base text-ink-light/70 font-light max-w-md leading-relaxed ml-auto pr-12 md:pr-0">
                Yalnızca en olgun kirazlar tek tek seçilir. Makine yok, acele yok. İnsan eliyle, doğanın fısıldadığı hızda.
              </p>
            </motion.div>

            {/* Story 3 */}
            <motion.div 
              style={{ opacity: text3Opacity, y: text3Y, filter: text3Blur }} 
              className="absolute inset-0 flex flex-col justify-center"
            >
               <div className="border-l border-gold pl-8 md:pl-12 relative">
                 <div className="absolute top-0 left-0 w-2 h-2 bg-gold -translate-x-[4.5px] rounded-full" />
                 <h2 className="text-[11vw] md:text-[8vw] font-serif text-ink-light leading-[0.8] tracking-tighter mb-6">
                   Ateşle <br/><span className="text-gold italic font-light drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Kutsanmış.</span>
                 </h2>
                 <p className="text-sm md:text-base text-ink-light/70 font-light max-w-md leading-relaxed mb-12">
                   Güneş altında kuruyan çekirdekler, hassas ateşin şefkatiyle ruhunu bulur. Her parti, kendi kaderini yazar.
                 </p>
                 <div className="flex gap-12">
                   <div>
                     <p className="text-[10px] uppercase font-medium text-ink-light/40 tracking-[0.2em] mb-2">Rakım</p>
                     <p className="text-3xl font-serif text-ink-light">1,850m</p>
                   </div>
                   <div>
                     <p className="text-[10px] uppercase font-medium text-ink-light/40 tracking-[0.2em] mb-2">Süreç</p>
                     <p className="text-3xl font-serif text-ink-light">Yıkanmış</p>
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
