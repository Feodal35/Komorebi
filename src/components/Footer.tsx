import React, { useState } from 'react';
import { LegalModal } from './LegalModal';

export function Footer() {
  const [modalState, setModalState] = useState<{ isOpen: boolean; type: 'privacy' | 'terms' | null }>({
    isOpen: false,
    type: null,
  });

  const openModal = (type: 'privacy' | 'terms') => {
    setModalState({ isOpen: true, type });
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  return (
    <footer id="footer" className="bg-sand-dark pt-32 pb-16 px-8 text-ink-light border-t border-ink/5 relative">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 mb-32">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl lg:text-5xl font-serif mb-6 tracking-tight text-ink-light">Komorebi Roast</h2>
            <p className="text-[13px] text-ink-light/60 max-w-xs font-light leading-relaxed">
              Her çekirdekte hassasiyet. Sınırlı üretimle elde kavrulmuştur. Işığın farkında olanlar için.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-[10px] tracking-[0.3em] uppercase font-medium text-gold mb-2">Keşfet</h3>
            <a href="#ritual" onClick={(e) => { e.preventDefault(); document.getElementById('ritual')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">Dergi</a>
            <a href="#collection" onClick={(e) => { e.preventDefault(); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">Toptan</a>
            <a href="#origin" onClick={(e) => { e.preventDefault(); document.getElementById('origin')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">Sürdürülebilirlik</a>
            <a href="mailto:info@komorebiroast.com" className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">İletişim</a>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-[10px] tracking-[0.3em] uppercase font-medium text-gold mb-2">Sosyal</h3>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">Instagram</a>
            <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">Vimeo</a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink-light/50 hover:text-ink-light transition-colors font-light w-max">Pinterest</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-ink/10 text-[10px] uppercase tracking-widest text-ink-light/30">
           <p>© 2026 Komorebi Roast</p>
           <div className="flex gap-8 mt-4 md:mt-0">
             <button onClick={() => openModal('privacy')} className="hover:text-ink-light transition-colors uppercase tracking-widest text-[10px]">Gizlilik</button>
             <button onClick={() => openModal('terms')} className="hover:text-ink-light transition-colors uppercase tracking-widest text-[10px]">Şartlar</button>
           </div>
        </div>
      </div>
      
      <LegalModal isOpen={modalState.isOpen} onClose={closeModal} type={modalState.type} />
    </footer>
  );
}
