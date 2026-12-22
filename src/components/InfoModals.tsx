import React from 'react';

interface InfoModalProps {
  type: 'why' | 'aiMatch' | null;
  onClose: () => void;
  onGoToFieldSetup: () => void;
}

export const InfoModals: React.FC<InfoModalProps> = ({
  type,
  onClose,
  onGoToFieldSetup,
}) => {
  if (!type) return null;

  if (type === 'why') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-[#ffdbcf] flex items-center justify-center text-[#7a5649]">
                <span className="material-symbols-outlined text-[24px]">info</span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#191c1b]">
                Neden Tarlanızı Tanımlamalısınız?
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#72796e] hover:bg-[#eceeec]"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          <div className="space-y-3 text-xs md:text-sm text-[#42493e] leading-relaxed">
            <p>
              Tarımsal üretimde tohum seçimi, sezon sonundaki kârlılığınızı ve rekoltenizi belirleyen
              en kritik adımdır.
            </p>
            <div className="bg-[#f8faf8] p-3.5 rounded-2xl border border-[#c2c9bb]/40 space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-[#154212] font-bold">1. Rakım Faktörü:</span>
                <span>800m üzerindeki bölgelerde kış soğuklarına ve geç donlara dayanıklı çeşitler gerekir.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#154212] font-bold">2. Toprak Bünyesi:</span>
                <span>Tınlı ve killi topraklarda besin tutulumu yüksektir; kumlu topraklarda kuraklığa dayanım şarttır.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#154212] font-bold">3. Ekim Nöbeti (Münavebe):</span>
                <span>Mısır sonrası baklagil veya sert buğday ekildiğinde toprak azotu korunur ve verim %35-40 artar.</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#c2c9bb] text-xs font-semibold text-[#42493e]"
            >
              Kapat
            </button>
            <button
              onClick={() => {
                onClose();
                onGoToFieldSetup();
              }}
              className="flex-1 py-2.5 rounded-xl bg-[#154212] hover:bg-[#2d5a27] text-white text-xs font-semibold shadow-sm"
            >
              Tarlamı Tanımla
            </button>
          </div>
        </div>
      </div>
    );
  }

  // AI Match Info
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-[#cee5ff] flex items-center justify-center text-[#003c60]">
              <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#191c1b]">
              Akıllı Eşleşme Algoritması
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#72796e] hover:bg-[#eceeec]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="space-y-3 text-xs md:text-sm text-[#42493e] leading-relaxed">
          <p>
            Yapay zeka eşleştirme motorumuz; Meteoroloji Genel Müdürlüğü (MGM) 30 yıllık yağış ve
            sıcaklık ortalamalarını, Tarım Bakanlığı tescilli tohum kataloglarını ve toprak enstitüsü
            veri tabanlarını sentezler.
          </p>
          <div className="bg-[#cee5ff]/30 p-3.5 rounded-2xl border border-[#003c60]/20 space-y-1.5 text-xs text-[#003c60]">
            <p className="font-bold">Nasıl Çalışır?</p>
            <p>✓ Tarlanızın rakım ve iklim kuşağını tespit eder.</p>
            <p>✓ Toprak kireç ve nem oranına en dayanıklı kök yapısına sahip tohumları eler.</p>
            <p>✓ En düşük girdi maliyeti ile en yüksek dekar verimini sağlayan tohumu ilk sıraya koyar.</p>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#003c60] hover:bg-[#002d4a] text-white text-xs font-semibold shadow-sm"
          >
            Anladım, Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
