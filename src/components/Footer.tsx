export function Footer() {
  return (
    <footer id="footer" className="bg-sand-dark py-20 px-8 text-ink">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif mb-6">Komorebi Roast</h2>
          <p className="text-xs text-ink/60 max-w-xs font-light leading-relaxed">
            © 2024 Komorebi Roast. Her çekirdekte hassasiyet. Sınırlı üretimle elde kavrulmuştur.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-[10px] tracking-widest uppercase font-medium text-gold mb-2">Keşfet</h3>
          <a href="#ritual" onClick={(e) => { e.preventDefault(); document.getElementById('ritual')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-ink/70 hover:text-ink transition-colors font-light">Dergi</a>
          <a href="#collection" onClick={(e) => { e.preventDefault(); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-ink/70 hover:text-ink transition-colors font-light">Toptan</a>
          <a href="#origin" onClick={(e) => { e.preventDefault(); document.getElementById('origin')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-ink/70 hover:text-ink transition-colors font-light">Sürdürülebilirlik</a>
          <a href="mailto:info@komorebiroast.com" className="text-sm text-ink/70 hover:text-ink transition-colors font-light">İletişim</a>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-[10px] tracking-widest uppercase font-medium text-gold mb-2">Sosyal</h3>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink/70 hover:text-ink transition-colors font-light">Instagram</a>
          <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink/70 hover:text-ink transition-colors font-light">Vimeo</a>
          <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink/70 hover:text-ink transition-colors font-light">Pinterest</a>
        </div>

      </div>
    </footer>
  );
}
