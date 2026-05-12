import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function ProcessHorizontal() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: container,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']); // Assuming 4 panels
  
  // Parallax for the background title
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.15, 0.15, 0]);

  // Image Parallax within panels
  const imgParallax1 = useTransform(scrollYProgress, [0, 0.25], ['0%', '20%']);
  const imgParallax2 = useTransform(scrollYProgress, [0.25, 0.5], ['-20%', '20%']);
  const imgParallax3 = useTransform(scrollYProgress, [0.5, 0.75], ['-20%', '20%']);

  return (
    <section ref={container} className="h-[400vh] bg-[#050505] relative z-20">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-[#050505] z-10">
        
        {/* Background Ambient */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-espresso/30 blur-[150px] rounded-full pointer-events-none" />

        <motion.div 
          style={{ x: titleX, opacity: titleOpacity }}
          className="absolute left-10 md:left-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none mix-blend-overlay"
        >
          <h2 className="text-[25vw] md:text-[18vw] font-serif text-ink-light leading-[0.8] tracking-tighter mix-blend-overlay">
            SÜREÇ
          </h2>
        </motion.div>

        <motion.div 
          style={{ x }} 
          className="flex h-screen w-[400vw] items-center relative z-10"
        >
          {/* Panel 1 */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24">
             <div className="w-full md:w-3/4 h-[70vh] md:h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 relative">
                <div className="w-full md:w-1/2 relative h-[50vh] md:h-full">
                   <div className="w-full h-full overflow-hidden shadow-2xl">
                     <motion.img 
                        style={{ x: imgParallax1, scale: 1.2 }}
                        src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1200" 
                        alt="Process 1"
                        className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.2] sepia-[0.2]" 
                     />
                   </div>
                   <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-[#0a0808] border border-gold/20 rounded-full flex items-center justify-center text-gold font-serif text-3xl italic shadow-2xl backdrop-blur-md">01</div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                   <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-gold mb-6 md:mb-10">Uyanış</p>
                   <h3 className="text-[10vw] md:text-[6vw] font-serif text-ink-light mb-8 leading-[0.8] tracking-tighter">
                     Işığın <br/>
                     <span className="text-gold italic font-light drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">İlk Teması</span>
                   </h3>
                   <p className="text-sm md:text-lg text-ink-light/60 font-light leading-relaxed max-w-md">Çiğ çekirdekler, kavurma makinesinin ısısıyla ilk kez buluşuyor. Renkleri yeşilden açık sarıya, yavaşça dönmeye başlıyor. Bu, dönüşümün başlangıcıdır.</p>
                </div>
             </div>
          </div>

          {/* Panel 2 */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24">
             <div className="w-full md:w-3/4 h-[70vh] md:h-[80vh] flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-24 relative">
                <div className="w-full md:w-1/2 flex flex-col justify-center items-start md:items-end md:text-right">
                   <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-gold mb-6 md:mb-10">Kararmeli</p>
                   <h3 className="text-[10vw] md:text-[6vw] font-serif text-ink-light mb-8 leading-[0.8] tracking-tighter">
                     İçsel <br/>
                     <span className="text-gold italic font-light drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Isınma</span>
                   </h3>
                   <p className="text-sm md:text-lg text-ink-light/60 font-light leading-relaxed max-w-md">Şekerler karamelize olmaya, çekirdek fiziksel olarak genişlemeye başlıyor. Kahvenin ruhunu oluşturan aromalar, bu buharla beraber serbest kalır.</p>
                </div>
                <div className="w-full md:w-1/2 relative h-[50vh] md:h-full">
                   <div className="w-full h-full overflow-hidden shadow-2xl rounded-[100px] md:rounded-[200px]">
                     <motion.img 
                        style={{ x: imgParallax2, scale: 1.2 }}
                        src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=1200" 
                        alt="Process 2"
                        className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.4] sepia-[0.2]" 
                     />
                   </div>
                   <div className="absolute -top-8 -left-8 md:-left-12 w-24 h-24 bg-[#0a0808] border border-gold/20 rounded-full flex items-center justify-center text-gold font-serif text-3xl italic shadow-2xl backdrop-blur-md">02</div>
                </div>
             </div>
          </div>

          {/* Panel 3 */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24">
             <div className="w-full md:w-3/4 h-[70vh] md:h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 relative">
                <div className="w-full md:w-1/2 relative h-[40vh] md:h-[70%] aspect-square mx-auto">
                   <div className="w-full h-full overflow-hidden shadow-[0_0_100px_rgba(200,160,100,0.1)] rounded-full border border-gold/10 relative">
                     <motion.img 
                        style={{ x: imgParallax3, scale: 1.2 }}
                        src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=1200" 
                        alt="Process 3"
                        className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.5] sepia-[0.2]" 
                     />
                     <div className="absolute inset-0 rounded-full shadow-[inset_0_0_100px_rgba(5,5,5,0.8)] pointer-events-none" />
                   </div>
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#0a0808] border border-gold/30 text-gold rounded-full flex items-center justify-center font-serif text-4xl italic z-10 shadow-2xl backdrop-blur-xl">03</div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center pl-0 md:pl-12">
                   <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-gold mb-6 md:mb-10">İlk Çıtlatma</p>
                   <h3 className="text-[10vw] md:text-[6vw] font-serif text-ink-light mb-8 leading-[0.8] tracking-tighter">
                     Baskının <br/>
                     <span className="text-gold italic font-light drop-shadow-[0_0_30px_rgba(200,160,100,0.2)]">Kırılışı</span>
                   </h3>
                   <p className="text-sm md:text-lg text-ink-light/60 font-light leading-relaxed max-w-md">Çekirdeğin içindeki basınç noktasına ulaşılır. Duyulan o ince, berrak 'çıt' sesi, kahvenin en tatlı notalarının mühürlendiği andır.</p>
                </div>
             </div>
          </div>

          {/* Panel 4 */}
          <div className="w-screen h-screen flex items-center justify-center relative p-6 md:p-24">
             <div className="absolute inset-0 w-full h-full -z-10">
                <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2400" alt="bg" className="w-full h-full object-cover filter brightness-[0.2] contrast-[1.5] sepia-[0.3]" />
                <div className="absolute inset-0 bg-[#050505]/70" />
             </div>
             <div className="w-full max-w-5xl flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 mb-16 border-l border-r border-gold/30 animate-spin-slow rotate-45 relative flex items-center justify-center">
                    <span className="absolute animate-none text-gold font-serif italic text-4xl">04</span>
                </div>
                <h3 className="text-[15vw] md:text-[10vw] font-serif text-ink-light mb-12 leading-[0.8] tracking-tighter">
                  Mükemmel <br/>
                  <span className="text-gold italic font-light drop-shadow-[0_0_50px_rgba(200,160,100,0.3)]">Denge</span>
                </h3>
                <p className="text-sm md:text-xl text-ink-light/70 font-light leading-relaxed max-w-2xl mx-auto">
                  Ateş kesilir. Gelişim, saniyenin onda biri kadar bir hassasiyetle durdurulur. Asidite, gövde ve aromanın kusursuz hizalandığı o tek ve eşsiz an yakalanmıştır.
                </p>
             </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
