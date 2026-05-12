import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="ritual" ref={container} className="relative min-h-[110vh] w-full flex items-center overflow-hidden bg-sand">
      {/* Right side masked image */}
      <motion.div 
        style={{ y: y1 }} 
        className="absolute right-0 top-0 w-full md:w-[55%] h-[85vh] origin-top-right z-0"
      >
        <motion.div 
          initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
          animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
          transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          className="w-full h-full shadow-cinematic"
        >
          <motion.img 
            style={{ scale: imageScale }}
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1200" 
            alt="Floating coffee cup" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/10" />
        </motion.div>
      </motion.div>

      {/* Floating asymmetric element */}
      <motion.div 
        style={{ y: y2 }} 
        className="absolute left-[8%] bottom-24 w-56 h-72 hidden md:block z-30"
      >
        <motion.div
          initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}
          animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.6 }}
          className="w-full h-full shadow-cinematic"
        >
          <img 
            src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600" 
            alt="Coffee beans" 
            className="w-full h-full object-cover filter grayscale opacity-90"
          />
        </motion.div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-20 pt-32 md:pt-16">
        <div className="max-w-5xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-[10px] uppercase tracking-[0.2em] text-gold mb-8 font-medium pl-2 md:pl-[8vw]"
          >
            Kusursuz Hassasiyet
          </motion.p>
          
          {/* Asymmetrical massive typography */}
          <h1 className="text-6xl sm:text-7xl md:text-[9vw] font-serif text-ink-light leading-[0.9] tracking-tighter">
            <motion.span 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="block italic font-light ml-4 md:ml-[16vw]"
            >
              Bilinçli Işığın
            </motion.span>
            <div className="overflow-hidden mix-blend-difference text-sand mt-4 md:mt-2">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="block font-medium drop-shadow-lg md:drop-shadow-none"
              >
                Ritüeli
              </motion.span>
            </div>
          </h1>

          <div className="mt-16 md:mt-24 md:ml-[42vw] max-w-sm flex flex-col gap-10 relative">
            <div className="absolute -left-12 top-0 w-[1px] h-full bg-gold/30 hidden md:block" />
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-xs md:text-sm text-ink/70 font-light leading-relaxed bg-sand/40 backdrop-blur-md p-6 -ml-6 shadow-soft"
            >
              Ağaçların arasındaki sessiz boşlukla tanımlanan kahveyi deneyimleyin. 
              Japon zanaatkârlığının disipliniyle küçük partiler halinde elde kavrulmuştur.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
            >
               <a 
                 href="#collection" 
                 onClick={(e) => {
                   e.preventDefault();
                   document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                 }}
                 className="inline-block bg-ink text-sand px-10 py-5 text-[10px] tracking-widest uppercase hover:bg-gold transition-colors duration-500 w-max shadow-cinematic hover:-translate-y-1 transform"
               >
                 Yolculuğa Başla
               </a>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-12 left-8 md:left-12 flex flex-col items-center gap-6 text-ink z-20"
      >
        <div className="w-[1px] h-16 bg-ink/30 origin-top animate-pulse" />
        <span 
          className="text-[9px] uppercase tracking-widest text-ink/50"
          style={{ writingMode: 'vertical-rl' }}
        >
          Kaydır
        </span>
      </motion.div>
    </section>
  );
}
