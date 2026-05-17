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
    <footer id="footer" className="bg-[#0a0908] pt-64 pb-20 px-8 text-ink relative overflow-hidden border-t border-white/[0.03]">
      <div className="absolute inset-0 bg-grain opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row justify-between gap-32 mb-64">
          <div className="lg:w-1/3">
            <h2 className="text-5xl md:text-7xl font-serif mb-16 tracking-tightest text-ink leading-none">
              Paylaşmaya <br/>
              <span className="italic font-light text-gold drop-shadow-[0_0_50px_rgba(197,163,107,0.3)]">Değer Bir Ritüel.</span>
            </h2>
            <div className="space-y-12">
               <p className="text-[13px] md:text-sm text-ink-light/20 max-w-xs font-light leading-relaxed italic">
                 "Komorebi Roast, her çekirdeğin içindeki saklı estetiği arayanlar için sınırlı sayıda üretilen zanaat kahveleridir."
               </p>
               <div className="flex gap-8">
                  <div className="w-12 h-12 rounded-full border border-gold/10 flex items-center justify-center text-[10px] text-gold/60 hover:bg-gold hover:text-sand-dark hover:border-gold transition-all duration-700 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.5)]">IG</div>
                  <div className="w-12 h-12 rounded-full border border-gold/10 flex items-center justify-center text-[10px] text-gold/60 hover:bg-gold hover:text-sand-dark hover:border-gold transition-all duration-700 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.5)]">VM</div>
               </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-24">
            <div className="flex flex-col gap-12">
              <h3 className="text-[10px] tracking-[0.6em] uppercase font-bold text-gold/40">KEŞFET</h3>
              <ul className="space-y-6">
                <li><a href="#ritual" className="text-sm text-ink-light/20 hover:text-gold transition-all duration-500 font-light italic hover:pl-2">Ritüel Günlüğü</a></li>
                <li><a href="#collection" className="text-sm text-ink-light/20 hover:text-gold transition-all duration-500 font-light italic hover:pl-2">Toptan Üretim</a></li>
                <li><a href="#origin" className="text-sm text-ink-light/20 hover:text-gold transition-all duration-500 font-light italic hover:pl-2">Köken Hikayeleri</a></li>
              </ul>
            </div>
            
            <div className="flex flex-col gap-12">
              <h3 className="text-[10px] tracking-[0.6em] uppercase font-bold text-gold/40">KURUMSAL</h3>
              <ul className="space-y-6">
                <li><a href="#" className="text-sm text-ink-light/20 hover:text-gold transition-all duration-500 font-light italic hover:pl-2">Hakkımızda</a></li>
                <li><a href="#" className="text-sm text-ink-light/20 hover:text-gold transition-all duration-500 font-light italic hover:pl-2">Sürdürülebilirlik</a></li>
                <li><a href="mailto:info@komorebiroast.com" className="text-sm text-ink-light/20 hover:text-gold transition-all duration-500 font-light italic hover:pl-2">İletişim</a></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
               <h3 className="text-[10px] tracking-[0.6em] uppercase font-bold text-gold/40 mb-12">BÜLTEN</h3>
               <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="E-posta adresiniz" 
                    className="w-full bg-transparent border-b border-gold/10 pb-6 text-sm font-light text-ink focus:border-gold outline-none transition-all duration-700 placeholder:text-ink-light/10"
                  />
                  <button className="absolute right-0 bottom-6 text-gold/40 group-hover:text-gold group-hover:translate-x-2 transition-all duration-700">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </button>
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/[0.03] text-[9px] uppercase tracking-[0.5em] text-ink-light/10 font-bold">
           <p>© 2026 Komorebi Roast — Artisanal Alchemy. [Tüm Hakları Saklıdır]</p>
           <div className="flex gap-16 mt-8 md:mt-0">
             <button onClick={() => openModal('privacy')} className="hover:text-gold/60 transition-colors duration-500">GİZLİLİK</button>
             <button onClick={() => openModal('terms')} className="hover:text-gold/60 transition-colors duration-500">ŞARTLAR</button>
           </div>
        </div>
      </div>
      
      <LegalModal isOpen={modalState.isOpen} onClose={closeModal} type={modalState.type} />
    </footer>
  );
}
