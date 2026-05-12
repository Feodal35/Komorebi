import { motion } from 'framer-motion';

export function Quote() {
  return (
    <section className="py-40 md:py-64 bg-sand flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 w-[1px] h-32 bg-ink/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl px-6 text-center space-y-12 relative z-10"
      >
        <p className="text-4xl sm:text-5xl md:text-6xl lg:text-[5vw] font-serif text-ink-light italic leading-[1.1] md:leading-[1.1] tracking-tight">
          "Kahve sadece bir içecek değildir; dünyanın hareket etmeyi bıraktığı ve ışığın yapraklar arasından yolunu bulduğu o andır."
        </p>
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-[1px] bg-gold" />
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold/80 font-medium">
            Komorebi Felsefesi
          </p>
        </div>
      </motion.div>
    </section>
  );
}
