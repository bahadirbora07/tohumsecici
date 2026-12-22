import React, { useState } from 'react';
import { FieldProfile } from '../types';

interface SoilReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyReportData: (updates: Partial<FieldProfile>) => void;
}

export const SoilReportModal: React.FC<SoilReportModalProps> = ({
  isOpen,
  onClose,
  onApplyReportData,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<{
    ph: number;
    organicMatter: number;
    lime: number;
    texture: string;
    altitudeEstimated: number;
    recommendation: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScannedResult({
        ph: 7.6,
        organicMatter: 2.1,
        lime: 8.4,
        texture: 'Tınlı (Dengeli)',
        altitudeEstimated: 850,
        recommendation:
          'Toprağınız kireçli-tınlı bünyede ve hafif alkali karakterdedir. Sert ekmeklik buğday (Bayraktar 2000) ve kışlık arpa için mükemmel verim potansiyeline sahiptir.',
      });
    }, 1200);
  };

  const handleApply = () => {
    if (scannedResult) {
      onApplyReportData({
        soilType: 'tinli',
        soilPh: scannedResult.ph,
        soilMoisture: 38,
        isDefined: true,
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center border-b border-[#eceeec] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#e6e9e7] flex items-center justify-center text-[#154212]">
              <span className="material-symbols-outlined text-[22px]">document_scanner</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#191c1b]">Toprak Analiz Raporu Tara</h3>
              <p className="text-xs text-[#72796e]">Belgeyi taratarak değerleri otomatik aktarın</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#72796e] hover:bg-[#eceeec] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {!scannedResult ? (
          <div className="space-y-4 text-center">
            {/* Upload Area */}
            <div
              onClick={handleSimulateScan}
              className="border-2 border-dashed border-[#c2c9bb] hover:border-[#154212] bg-[#f8faf8] hover:bg-[#f2f4f2] rounded-2xl p-8 transition-all cursor-pointer flex flex-col items-center justify-center group"
            >
              <div className="w-16 h-16 rounded-full bg-[#bcf0ae]/50 flex items-center justify-center text-[#154212] mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px]">
                  {isScanning ? 'hourglass_top' : 'add_photo_alternate'}
                </span>
              </div>
              <p className="text-sm font-bold text-[#191c1b]">
                {isScanning ? 'Rapor Taranıyor ve Çözümleniyor...' : 'Laboratuvar Raporunu Yükle'}
              </p>
              <p className="text-xs text-[#72796e] mt-1 max-w-xs">
                Fotoğraf çekin, PDF veya görsel yükleyin. Yapay zeka değerleri otomatik çıkarır.
              </p>

              <button
                type="button"
                className="mt-4 px-4 py-2 bg-[#154212] text-white rounded-xl text-xs font-semibold shadow-xs"
              >
                {isScanning ? 'Taranıyor...' : 'Örnek Rapor Tara'}
              </button>
            </div>
          </div>
        ) : (
          /* Scanned Extracted Results */
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="bg-[#bcf0ae]/30 border border-[#2d5a27]/30 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#154212] text-[20px] fill">
                  check_circle
                </span>
                <h4 className="text-sm font-bold text-[#002201]">Rapor Başarıyla Çözümlendi!</h4>
              </div>
              <p className="text-xs text-[#23501e] leading-relaxed">
                {scannedResult.recommendation}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
                <span className="text-[#72796e] block text-[11px]">Toprak pH</span>
                <span className="text-base font-bold text-[#191c1b]">{scannedResult.ph}</span>
                <span className="text-[10px] text-[#2d5a27] ml-1 font-medium">(Hafif Alkali)</span>
              </div>

              <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
                <span className="text-[#72796e] block text-[11px]">Organik Madde</span>
                <span className="text-base font-bold text-[#191c1b]">
                  %{scannedResult.organicMatter}
                </span>
                <span className="text-[10px] text-[#2d5a27] ml-1 font-medium">(Orta Düzey)</span>
              </div>

              <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
                <span className="text-[#72796e] block text-[11px]">Kireç Oranı</span>
                <span className="text-base font-bold text-[#191c1b]">%{scannedResult.lime}</span>
                <span className="text-[10px] text-[#2d5a27] ml-1 font-medium">(Kireçli)</span>
              </div>

              <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
                <span className="text-[#72796e] block text-[11px]">Bünye / Doku</span>
                <span className="text-sm font-bold text-[#191c1b]">{scannedResult.texture}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setScannedResult(null)}
                className="flex-1 py-2.5 rounded-xl border border-[#c2c9bb] text-xs font-semibold text-[#42493e] hover:bg-[#eceeec] transition-colors cursor-pointer"
              >
                Yeniden Tara
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="flex-1 py-2.5 rounded-xl bg-[#154212] hover:bg-[#2d5a27] text-white text-xs font-semibold shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Verileri Tarlaya Aktar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
