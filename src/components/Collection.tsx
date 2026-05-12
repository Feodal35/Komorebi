import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const products = [
  {
    id: '01',
    name: 'Shizuka',
    notes: 'Quiet notes of dried plum, dark honey, and ancient cedarwood.',
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '02',
    name: 'Komorebi',
    notes: 'The house favorite. Bright citrus balanced by a silky chocolate finish.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '03',
    name: 'Moeru',
    notes: 'Bold, volcanic earth tones with a lingering spice and smoke aroma.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
  }
];

export function Collection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yTransforms = [y1, y2, y3];

  return (
    <section id="collection" ref={container} className="py-32 md:py-64 bg-espresso text-sand relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-ink/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 md:mb-40 gap-12">
          <div className="md:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7vw] font-serif text-sand leading-[0.9] tracking-tighter"
            >
              <span className="text-gold italic font-light">İmza</span><br/> Serisi
            </motion.h2>
          </div>
          <div className="md:w-1/3 md:mt-24">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-[10px] uppercase tracking-[0.2em] text-gold mb-6 relative pl-6"
            >
              <span className="absolute left-0 top-1/2 w-4 h-[1px] bg-gold -translate-y-1/2" />
              Özenle Seçilmiş Harmanlar
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-sm text-sand/70 font-light leading-relaxed"
            >
              Üç farklı profil. Sıfır taviz. Kusursuz sıcaklık kontrolü ve sarsılmaz zamanla anlatılan bir köken hikayesi.
            </motion.p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-16 md:gap-12 lg:gap-20">
          {products.map((product, i) => {
            const marginTop = i === 1 ? 'md:mt-48' : i === 2 ? 'md:mt-20' : 'mt-0';
            const width = i === 1 ? 'w-full md:w-[38%]' : i === 2 ? 'w-4/5 md:w-[28%]' : 'w-11/12 md:w-[32%]';
            
            return (
              <motion.div 
                key={product.id}
                style={{ y: yTransforms[i] }}
                className={`group flex flex-col relative ${marginTop} ${width}`}
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden mb-8 shadow-cinematic bg-ink">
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
                      className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000"
                    />
                  </motion.div>
                  {/* Inner border frame */}
                  <div className="absolute inset-4 border border-sand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] text-gold tracking-[0.3em] uppercase mb-3 font-medium">
                      Profil {product.id}
                    </p>
                    <h3 className="text-3xl lg:text-4xl font-serif text-sand mb-2 group-hover:text-gold transition-colors duration-500">
                      {product.name}
                    </h3>
                  </div>
                  <span className="text-3xl font-light text-sand/10 group-hover:text-sand/30 transition-colors duration-500 font-serif -mb-1">
                    {product.id}
                  </span>
                </div>
                
                <p className="text-xs text-sand/60 leading-relaxed max-w-[85%] font-light mt-4">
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
