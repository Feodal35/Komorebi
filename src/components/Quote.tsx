import { motion } from 'framer-motion';

export function Quote() {
  return (
    <section className="py-40 md:py-64 bg-sand flex flex-col items-center justify-center relative">
      <div className="absolute top-0 w-[1px] h-32 bg-ink/10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl px-6 text-center space-y-12"
      >
        <p className="text-3xl md:text-5xl lg:text-6xl font-serif text-ink italic leading-snug md:leading-snug">
          "Kahve sadece bir içecek değildir; dünyanın hareket etmeyi bıraktığı ve ışığın yapraklar arasından yolunu bulduğu o andır."
        </p>
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-[1px] bg-gold" />
          <p className="text-[10px] tracking-[0.2em] uppercase text-ink/60 font-medium">
            Komorebi Felsefesi
          </p>
        </div>
      </motion.div>
    </section>
  );
}
