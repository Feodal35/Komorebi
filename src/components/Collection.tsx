import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const products = [
  {
    id: '01',
    name: 'Shizuka',
    type: 'Nadir Mikro-Lot',
    notes: 'Kurutulmuş erik, koyu bal ve antika sedir ağacı notaları.',
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '02',
    name: 'Komorebi',
    type: 'İmza Kavrum',
    notes: 'İpeksi bir çikolata bitişiyle dengelenmiş parlak narenciye tınıları.',
    image: 'https://images.unsplash.com/photo-151152857478e-a4f64548236d?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '03',
    name: 'Moeru',
    type: 'Volkanik Harman',
    notes: 'Kalıcı bir baharat etkisiyle harmanlanmış volkanik toprak tonları.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1200',
  }
];

export function Collection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });
  
  const yScroll = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section id="collection" ref={container} className="py-48 md:py-80 bg-sand-dark text-ink relative overflow-hidden">
      {/* Ambient Grain Overlay */}
      <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">
        <header className="mb-64 flex flex-col md:flex-row justify-between items-end gap-16 border-b border-white/[0.03] pb-16">
          <div className="max-w-2xl">
             <motion.span 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold font-bold mb-12 block"
             >
               2026 Koleksiyonu
             </motion.span>
             <h2 className="text-[14vw] md:text-[8vw] font-serif text-ink leading-[0.7] tracking-tightest">
               Simyanın <br/>
               <span className="italic font-light text-gold-muted/80">Kutsal Formu</span>
             </h2>
          </div>
          <div className="max-w-xs pb-4">
             <p className="text-xs md:text-[13px] text-ink-light/30 leading-relaxed font-light italic">
               "Her çekirdek bir hikaye anlatır. Her kavrum bir sırrı fısıldar."
             </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 md:gap-12">
          {products.map((product, i) => (
            <motion.div 
              key={product.id}
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, i % 2 === 0 ? -40 : -80]) }}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="aspect-[3/4] mb-12 overflow-hidden bg-espresso shadow-cinematic relative border border-white/[0.03]">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover filter brightness-[0.5] contrast-[1.3] group-hover:brightness-[0.7] transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/80 via-transparent to-transparent opacity-80" />
                
                {/* Product Meta On Image */}
                <div className="absolute top-10 left-10">
                   <span className="text-[9px] tracking-[0.5em] uppercase text-gold/40 font-bold">Profil {product.id}</span>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-5xl md:text-6xl font-serif text-ink mb-3 group-hover:text-gold transition-colors duration-1000 leading-none italic">{product.name}</h3>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gold/40 font-bold">{product.type}</p>
                </div>
                <p className="text-[13px] md:text-sm text-ink-light/20 font-light leading-relaxed max-w-[280px] group-hover:text-ink-light/40 transition-colors duration-1000">
                  {product.notes}
                </p>
                <div className="pt-6 overflow-hidden">
                   <button className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold flex items-center gap-6 group/btn">
                      HİKAYEYİ OKU
                      <div className="w-10 h-[1px] bg-gold/20 group-hover/btn:w-20 group-hover/btn:bg-gold transition-all duration-1000 ease-[0.16,1,0.3,1]" />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
