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
    <footer id="footer" className="bg-[#0a0908] pt-48 pb-16 px-8 text-ink relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-grain opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row justify-between gap-24 mb-48">
          <div className="lg:w-1/3">
            <h2 className="text-5xl md:text-6xl font-serif mb-12 tracking-tight text-ink leading-tight">
              A Ritual <br/>
              <span className="italic font-light text-gold">Worth Sharing</span>
            </h2>
            <div className="space-y-8">
               <p className="text-xs md:text-sm text-ink-light/40 max-w-xs font-light leading-relaxed">
                 Komorebi Roast, her çekirdeğin içindeki saklı estetiği arayanlar için sınırlı sayıda üretilen zanaat kahveleridir.
               </p>
               <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-[10px] text-gold hover:bg-gold hover:text-sand-dark transition-all duration-500 cursor-pointer">IG</div>
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-[10px] text-gold hover:bg-gold hover:text-sand-dark transition-all duration-500 cursor-pointer">VM</div>
               </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="flex flex-col gap-8">
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-gold opacity-60">KEŞFET</h3>
              <ul className="space-y-4">
                <li><a href="#ritual" className="text-sm text-ink-light/40 hover:text-gold transition-colors font-light italic">Ritüel Günlüğü</a></li>
                <li><a href="#collection" className="text-sm text-ink-light/40 hover:text-gold transition-colors font-light italic">Toptan Üretim</a></li>
                <li><a href="#origin" className="text-sm text-ink-light/40 hover:text-gold transition-colors font-light italic">Köken Hikayeleri</a></li>
              </ul>
            </div>
            
            <div className="flex flex-col gap-8">
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-gold opacity-60">KURUMSAL</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-ink-light/40 hover:text-gold transition-colors font-light italic">Hakkımızda</a></li>
                <li><a href="#" className="text-sm text-ink-light/40 hover:text-gold transition-colors font-light italic">Sürdürülebilirlik</a></li>
                <li><a href="mailto:info@komorebiroast.com" className="text-sm text-ink-light/40 hover:text-gold transition-colors font-light italic">İletişim</a></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
               <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-gold opacity-60 mb-8">BÜLTEN</h3>
               <div className="relative">
                  <input 
                    type="email" 
                    placeholder="E-posta adresiniz" 
                    className="w-full bg-transparent border-b border-gold/20 pb-4 text-sm font-light text-ink focus:border-gold outline-none transition-colors"
                  />
                  <button className="absolute right-0 bottom-4 text-gold hover:translate-x-2 transition-transform duration-500">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </button>
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-[9px] uppercase tracking-[0.4em] text-ink-light/20">
           <p>© 2026 Komorebi Roast — All rights reserved.</p>
           <div className="flex gap-12 mt-6 md:mt-0">
             <button onClick={() => openModal('privacy')} className="hover:text-gold transition-colors">GİZLİLİK</button>
             <button onClick={() => openModal('terms')} className="hover:text-gold transition-colors">ŞARTLAR</button>
           </div>
        </div>
      </div>
      
      <LegalModal isOpen={modalState.isOpen} onClose={closeModal} type={modalState.type} />
    </footer>
  );
}
