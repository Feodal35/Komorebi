import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const products = [
  {
    id: '01',
    name: 'Shizuka',
    type: 'Rare Micro-Lot',
    notes: 'Kurutulmuş erik, koyu bal ve antika sedir ağacı notaları.',
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '02',
    name: 'Komorebi',
    type: 'Signature Roast',
    notes: 'İpeksi bir çikolata bitişiyle dengelenmiş parlak narenciye tınıları.',
    image: 'https://images.unsplash.com/photo-151152857478e-a4f64548236d?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '03',
    name: 'Moeru',
    type: 'Volcanic Blend',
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
        <header className="mb-48 flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
             <motion.span 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold font-bold mb-10 block"
             >
               Edition 2026
             </motion.span>
             <h2 className="text-[14vw] md:text-[8vw] font-serif text-ink leading-[0.7] tracking-tightest">
               The <br/>
               <span className="italic font-light text-gold-muted/80">Alchemy</span>
             </h2>
          </div>
          <div className="max-w-xs pb-4">
             <p className="text-xs md:text-sm text-ink-light/40 leading-relaxed font-light italic">
               "Her çekirdek bir hikaye anlatır. Her kavrum bir sırrı fısıldar."
             </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {products.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="aspect-[3/4] mb-12 overflow-hidden bg-espresso shadow-cinematic relative">
                <motion.img 
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.2] group-hover:brightness-[0.8] transition-all"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-transparent opacity-60" />
                
                {/* Product Meta On Image */}
                <div className="absolute top-8 left-8">
                   <span className="text-[10px] tracking-[0.4em] uppercase text-gold/60">{product.id}</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-4xl md:text-5xl font-serif text-ink mb-2 group-hover:text-gold transition-colors duration-700">{product.name}</h3>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold/50 font-semibold">{product.type}</p>
                </div>
                <p className="text-sm text-ink-light/50 font-light leading-relaxed max-w-[280px]">
                  {product.notes}
                </p>
                <div className="pt-4 overflow-hidden">
                   <button className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold flex items-center gap-4 group/btn">
                      HİKAYEYİ OKU
                      <div className="w-8 h-[1px] bg-gold/30 group-hover/btn:w-16 transition-all duration-700" />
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
