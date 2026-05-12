import { motion } from 'framer-motion';

export function Quote() {
  return (
    <section className="h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 w-[1px] h-32 bg-gold/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[90vw] md:max-w-6xl px-6 text-center space-y-16 relative z-10"
      >
        <p className="text-[8vw] sm:text-[6vw] md:text-[5vw] lg:text-[4vw] font-serif text-ink-light italic leading-[1.0] md:leading-[1.0] tracking-tighter drop-shadow-2xl">
          "Kahve sadece bir içecek değildir;<br/> dünyanın hareket etmeyi bıraktığı ve ışığın yapraklar arasından yolunu bulduğu o <span className="text-gold font-light">andır.</span>"
        </p>
        <div className="flex flex-col items-center gap-8 mt-16">
          <div className="w-24 h-[1px] bg-gold/40" />
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-gold/80 font-medium">
            Komorebi Felsefesi
          </p>
        </div>
      </motion.div>
    </section>
  );
}
