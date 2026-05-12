import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms' | null;
}

export function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const privacyContent = (
    <>
      <h2 className="text-4xl font-serif text-ink mb-8">Gizlilik Politikası</h2>
      <div className="space-y-6 text-sm text-ink/70 font-light leading-relaxed">
        <p>Son Güncelleme: Mayıs 2026</p>
        <p>
          Komorebi Roast olarak gizliliğinize büyük önem veriyoruz. Bu Gizlilik Politikası, web sitemizi ziyaret ettiğinizde, bizimle iletişime geçtiğinizde veya hizmetlerimizi kullandığınızda bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklamaktadır.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">1. Topladığımız Bilgiler</h3>
        <p>
          Sizden adınız, e-posta adresiniz, telefon numaranız gibi iletişim bilgilerini; siparişlerinizle ilgili fatura ve teslimat adreslerini toplayabiliriz.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">2. Bilgilerin Kullanımı</h3>
        <p>
          Topladığımız bilgileri siparişlerinizi işlemek, müşteri hizmetleri sunmak, size özel deneyimler oluşturmak ve kampanya/duyurularımız hakkında (izin vermeniz halinde) bilgi vermek amacıyla kullanıyoruz.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">3. Bilgi Güvenliği</h3>
        <p>
          Kişisel verilerinizin yetkisiz erişim, kullanım veya ifşasına karşı korunması için gelişmiş güvenlik önlemleri alıyoruz. Ancak, internet üzerinden hiçbir veri aktarımının %100 güvenli olduğu garanti edilemez.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">4. İletişim</h3>
        <p>
          Gizlilik uygulamalarımız hakkında sorularınız varsa, bizimle info@komorebiroast.com adresi üzerinden iletişime geçebilirsiniz.
        </p>
      </div>
    </>
  );

  const termsContent = (
    <>
      <h2 className="text-4xl font-serif text-ink mb-8">Hizmet Şartları</h2>
      <div className="space-y-6 text-sm text-ink/70 font-light leading-relaxed">
        <p>Son Güncelleme: Mayıs 2026</p>
        <p>
          Komorebi Roast web sitesine ve hizmetlerine erişerek, bu hizmet şartlarını kabul etmiş sayılırsınız. Lütfen bu metni dikkatlice okuyunuz.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">1. Hizmet Kullanımı</h3>
        <p>
          Kullanıcılar, sitemizi geçerli yasalara ve iyi niyet kurallarına uygun olarak kullanmayı kabul ederler. Sitemizin işleyişini bozacak, diğer kullanıcıları rahatsız edecek her türlü faaliyet yasaktır.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">2. Fikri Mülkiyet</h3>
        <p>
          Bu web sitesinde yer alan tüm içerik (metinler, görseller, logolar, tasarım) Komorebi Roast'un mülkiyetindedir ve izinsiz kullanılamaz, kopyalanamaz, çoğaltılamaz.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">3. Sipariş ve İptal</h3>
        <p>
          Verilen siparişler, stok durumu ve ödeme onayına tabidir. Komorebi Roast, gerekli gördüğü hallerde siparişleri iptal etme veya miktarları sınırlandırma hakkını saklı tutar.
        </p>
        <h3 className="text-xl font-serif text-ink mt-8 mb-4">4. Sorumluluk Sınırı</h3>
        <p>
          Sitemizde sunulan bilgilerin doğruluğu için özen göstermemize rağmen, olası yazım ve sistem hatalarından veya kesintilerden ötürü firmamız sorumlu tutulamaz.
        </p>
      </div>
    </>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050505]/80 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[101] w-full md:w-[600px] h-[80vh] md:h-[70vh] bg-sand rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex justify-end p-6 border-b border-ink/10">
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-sand transition-colors"
                aria-label="Kapat"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            <div className="p-8 md:p-12 overflow-y-auto w-full no-scrollbar">
              {type === 'privacy' && privacyContent}
              {type === 'terms' && termsContent}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
