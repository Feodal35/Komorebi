import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function ProcessHorizontal() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: container,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']); // Assuming 4 panels
  
  // Parallax for the background title
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.15, 0.15, 0]);

  // Image Parallax within panels
  const imgParallax1 = useTransform(scrollYProgress, [0, 0.25], ['0%', '15%']);
  const imgParallax2 = useTransform(scrollYProgress, [0.25, 0.5], ['-15%', '15%']);
  const imgParallax3 = useTransform(scrollYProgress, [0.5, 0.75], ['-15%', '15%']);

  return (
    <section ref={container} className="h-[400vh] bg-[#0a0908] relative z-20">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-[#0a0908] z-10">
        
        {/* Background Ambient Depth */}
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gold/[0.03] blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-espresso/40 blur-[150px] rounded-full pointer-events-none" />
        
        {/* Atmospheric Grain Overlay */}
        <div className="absolute inset-0 bg-grain opacity-[0.05] pointer-events-none z-0" />

        <motion.div 
          style={{ x: titleX, opacity: titleOpacity }}
          className="absolute left-10 md:left-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none mix-blend-overlay"
        >
          <h2 className="text-[30vw] md:text-[22vw] font-serif text-ink-light leading-[0.5] tracking-tightest mix-blend-overlay opacity-40">
            ALCHEMY
          </h2>
        </motion.div>

        <motion.div 
          style={{ x }} 
          className="flex h-screen w-[400vw] items-center relative z-10"
        >
          {/* Panel 1: Awakening */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24 overflow-hidden">
             <div className="w-full md:w-[85%] h-[70vh] md:h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20 relative">
                <div className="w-full md:w-1/2 relative h-[45vh] md:h-full group">
                   <div className="w-full h-full overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-white/5 relative">
                     <motion.img 
                        style={{ x: imgParallax1, scale: 1.3 }}
                        src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1600" 
                        alt="The Awakening"
                        className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.3] saturate-[0.7] sepia-[0.2]" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                   </div>
                   <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-[#0a0908] border border-gold/40 rounded-full flex items-center justify-center text-gold font-serif text-4xl italic shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl z-20">01</div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center items-start">
                   <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] font-bold text-gold mb-12 flex items-center gap-4">
                      <span className="w-8 h-[1px] bg-gold/40" />
                      Uyanış / Awakening
                   </p>
                   <h3 className="text-[12vw] md:text-[7vw] font-serif text-ink mb-10 leading-[0.8] tracking-tightest">
                     Işığın <br/>
                     <span className="text-gold italic font-light drop-shadow-[0_0_50px_rgba(197,163,107,0.3)]">İlk Teması</span>
                   </h3>
                   <p className="text-sm md:text-xl text-ink-light/40 font-light leading-relaxed max-w-md border-l border-gold/20 pl-8">
                     Çiğ çekirdekler, kavurma makinesinin ısısıyla ilk kez buluşuyor. Renkleri yeşilden açık sarıya, yavaşça dönmeye başlıyor. Bu, dönüşümün kutsal başlangıcıdır.
                   </p>
                </div>
             </div>
          </div>

          {/* Panel 2: Caramelization */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24 overflow-hidden">
             <div className="w-full md:w-[85%] h-[70vh] md:h-[80vh] flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-20 relative">
                <div className="w-full md:w-1/2 flex flex-col justify-center items-start md:items-end md:text-right">
                   <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] font-bold text-gold mb-12 flex items-center gap-4 md:flex-row-reverse">
                      <span className="w-8 h-[1px] bg-gold/40" />
                      Karamelize / Essence
                   </p>
                   <h3 className="text-[12vw] md:text-[7vw] font-serif text-ink mb-10 leading-[0.8] tracking-tightest">
                     İçsel <br/>
                     <span className="text-gold italic font-light drop-shadow-[0_0_50px_rgba(197,163,107,0.3)]">Gelişim</span>
                   </h3>
                   <p className="text-sm md:text-xl text-ink-light/40 font-light leading-relaxed max-w-md border-r border-gold/20 pr-8">
                     Şekerler karamelize olmaya, çekirdek fiziksel olarak genişlemeye başlıyor. Kahvenin ruhunu oluşturan aromalar, bu buharla beraber serbest kalır.
                   </p>
                </div>
                <div className="w-full md:w-1/2 relative h-[45vh] md:h-full">
                   <div className="w-full h-full overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] rounded-[100px] md:rounded-[300px] border border-white/5 relative">
                     <motion.img 
                        style={{ x: imgParallax2, scale: 1.3 }}
                        src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=1600" 
                        alt="The Essence"
                        className="w-full h-full object-cover filter brightness-[0.5] contrast-[1.4] saturate-[0.6] sepia-[0.2]" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60" />
                   </div>
                   <div className="absolute -top-8 -left-8 md:-left-12 w-28 h-28 bg-[#0a0908] border border-gold/40 rounded-full flex items-center justify-center text-gold font-serif text-4xl italic shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl z-20">02</div>
                </div>
             </div>
          </div>

          {/* Panel 3: Crack */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24 overflow-hidden">
             <div className="w-full md:w-[85%] h-[70vh] md:h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20 relative">
                <div className="w-full md:w-1/2 relative h-[45vh] md:h-full flex items-center justify-center">
                   <div className="w-full h-full md:w-[80%] md:h-[80%] overflow-hidden shadow-[0_80px_150px_-30px_rgba(0,0,0,0.9)] rounded-full border border-gold/20 relative">
                     <motion.img 
                        style={{ x: imgParallax3, scale: 1.3 }}
                        src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=1600" 
                        alt="The Crack"
                        className="w-full h-full object-cover filter brightness-[0.5] contrast-[1.5] saturate-[0.7] sepia-[0.2]" 
                     />
                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_#0a0908_120%)] opacity-80" />
                   </div>
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#0a0908] border border-gold/40 text-gold rounded-full flex items-center justify-center font-serif text-5xl italic z-20 shadow-[0_30px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl">03</div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center pl-0 md:pl-12">
                   <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] font-bold text-gold mb-12 flex items-center gap-4">
                      <span className="w-8 h-[1px] bg-gold/40" />
                      İlk Çıtlatma / The Crack
                   </p>
                   <h3 className="text-[12vw] md:text-[7vw] font-serif text-ink mb-10 leading-[0.8] tracking-tightest">
                     Ruhun <br/>
                     <span className="text-gold italic font-light drop-shadow-[0_0_50px_rgba(197,163,107,0.3)]">Özgürlüğü</span>
                   </h3>
                   <p className="text-sm md:text-xl text-ink-light/40 font-light leading-relaxed max-w-md border-l border-gold/20 pl-8">
                     Çekirdeğin içindeki basınç noktasına ulaşılır. Duyulan o ince, berrak 'çıt' sesi, kahvenin en tatlı notalarının mühürlendiği andır.
                   </p>
                </div>
             </div>
          </div>

          {/* Panel 4: Balance */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24 overflow-hidden">
             <div className="absolute inset-0 w-full h-full -z-10">
                <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2400" alt="bg" className="w-full h-full object-cover filter brightness-[0.2] contrast-[1.6] blur-[2px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-[#0a0908]" />
             </div>
             <div className="w-full max-w-6xl flex flex-col items-center justify-center text-center px-6">
                <div className="w-32 h-32 mb-20 border-l border-r border-gold/30 animate-spin-slow rotate-45 relative flex items-center justify-center">
                    <span className="absolute animate-none text-gold font-serif italic text-5xl">04</span>
                </div>
                <h3 className="text-[16vw] md:text-[11vw] font-serif text-ink mb-16 leading-[0.8] tracking-tightest">
                  Kusursuz <br/>
                  <span className="text-gold italic font-light drop-shadow-[0_0_80px_rgba(197,163,107,0.5)]">Denge</span>
                </h3>
                <p className="text-sm md:text-2xl text-ink-light/50 font-light leading-relaxed max-w-3xl mx-auto italic">
                  "Ateş kesilir. Gelişim, saniyenin onda biri kadar bir hassasiyetle durdurulur. Asidite, gövde ve aromanın kusursuz hizalandığı o tek ve eşsiz an yakalanmıştır."
                </p>
             </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
