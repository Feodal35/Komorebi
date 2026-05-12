import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const products = [
  {
    id: '01',
    name: 'Shizuka',
    notes: 'Dried plum, dark honey, and ancient cedarwood.',
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '02',
    name: 'Komorebi',
    notes: 'Bright citrus balanced by a silky chocolate finish.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '03',
    name: 'Moeru',
    notes: 'Volcanic earth tones with a lingering spice.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
  }
];

export function Collection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yTransforms = [y1, y2, y3];

  return (
    <section id="collection" ref={container} className="py-40 md:py-64 bg-[#0a0808] text-ink-light relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-gold/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[30vw] h-[30vw] bg-espresso/50 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 w-full max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-start mb-32 md:mb-56 gap-12 border-b border-ink/20 pb-12">
          <div className="md:w-[60%]">
            <motion.h2 
              initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15vw] md:text-[10vw] font-serif text-ink-light leading-[0.7] tracking-tighter"
            >
              <span className="text-gold italic font-light">İmza</span><br/> Serisi
            </motion.h2>
          </div>
          <div className="md:w-[35%] md:mt-24">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-[10px] uppercase tracking-[0.4em] text-gold mb-6 relative pl-8 font-medium"
            >
              <span className="absolute left-0 top-1/2 w-5 h-[1px] bg-gold -translate-y-1/2" />
              Özenle Seçilmiş Harmanlar
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-sm md:text-base text-ink-light/60 font-light leading-relaxed"
            >
              Üç farklı profil. Sıfır taviz. Kusursuz sıcaklık kontrolü ve sarsılmaz zamanla anlatılan bir köken hikayesi.
            </motion.p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-20 md:gap-10">
          {products.map((product, i) => {
            const marginTop = i === 1 ? 'md:mt-48' : i === 2 ? 'md:mt-12' : 'mt-0';
            const width = i === 1 ? 'w-full md:w-[32%]' : i === 2 ? 'w-4/5 md:w-[26%]' : 'w-11/12 md:w-[30%]';
            
            return (
              <motion.div 
                key={product.id}
                style={{ y: yTransforms[i] }}
                className={`group flex flex-col relative ${marginTop} ${width}`}
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden mb-10 shadow-cinematic bg-[#151210]">
                  <motion.div 
                    initial={{ scale: 1.2, filter: 'blur(10px)' }}
                    whileInView={{ scale: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover mix-blend-luminosity brightness-75 contrast-125 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-100 transition-all duration-[1.5s] ease-[0.16,1,0.3,1]"
                    />
                  </motion.div>
                </div>
                
                <div className="flex justify-between items-end border-b border-ink-light/10 pb-6 relative overflow-hidden group-hover:border-gold/30 transition-colors duration-[1s]">
                  <div className="relative z-10 w-full flex justify-between items-end">
                    <div>
                      <p className="text-[9px] text-gold tracking-[0.3em] uppercase mb-4 font-medium opacity-80">
                        Profil {product.id}
                      </p>
                      <h3 className="text-4xl lg:text-5xl font-serif text-ink-light mb-1 group-hover:text-gold transition-colors duration-[1s]">
                        {product.name}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-ink-light/10 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[1s] ease-[0.16,1,0.3,1]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                    </div>
                  </div>
                </div>
                
                <p className="text-[13px] text-ink-light/50 leading-relaxed font-light mt-6 group-hover:text-ink-light/80 transition-colors duration-[1s]">
                  {product.notes}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
