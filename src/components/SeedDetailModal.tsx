import React, { useState } from 'react';
import { SeedRecommendation, FieldProfile } from '../types';

interface SeedDetailModalProps {
  seed: SeedRecommendation | null;
  field: FieldProfile;
  onClose: () => void;
  onSelectForField?: (seed: SeedRecommendation) => void;
}

export const SeedDetailModal: React.FC<SeedDetailModalProps> = ({
  seed,
  field,
  onClose,
}) => {
  const [imgError, setImgError] = useState(false);
  const [calcDekar, setCalcDekar] = useState<number>(field.areaDekar || 10);

  if (!seed) return null;

  // Estimate yield calculation from yieldRange string
  const parseAverageYield = (rangeStr: string): number => {
    const matches = rangeStr.match(/\d+/g);
    if (matches && matches.length >= 2) {
      return Math.round((parseInt(matches[0], 10) + parseInt(matches[1], 10)) / 2);
    }
    if (matches && matches.length === 1) {
      return parseInt(matches[0], 10);
    }
    return 1000;
  };

  const avgKgPerDekar = parseAverageYield(seed.yieldRange);
  const totalEstimatedKg = avgKgPerDekar * calcDekar;
  const totalTons = (totalEstimatedKg / 1000).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-0 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
        {/* Header Image with close button */}
        <div className="relative h-56 w-full overflow-hidden bg-emerald-950">
          {!imgError ? (
            <img
              src={seed.imageUrl}
              alt={seed.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-800 to-green-950 text-white">
              <span className="material-symbols-outlined text-[64px] text-emerald-200">eco</span>
              <span className="text-sm font-semibold text-emerald-100">{seed.name}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-xs text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div className="absolute bottom-3.5 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-[#154212] text-white text-xs font-bold shadow-xs flex items-center gap-1">
                <span className="material-symbols-outlined text-[13px] fill">auto_awesome</span>
                %{seed.matchPercentage} Uyum
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-xs text-xs font-semibold">
                {seed.category}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white drop-shadow-sm">
              {seed.name}
            </h3>
            <p className="text-xs text-[#bcf0ae] font-semibold">{seed.variety}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* AI Match Reason */}
          <div className="bg-[#bcf0ae]/25 border border-[#2d5a27]/30 rounded-2xl p-3.5">
            <div className="flex items-center gap-1.5 mb-1 text-[#154212]">
              <span className="material-symbols-outlined text-[18px] fill">auto_awesome</span>
              <span className="text-xs font-bold">Tarlanız İçin Neden En Uygun?</span>
            </div>
            <p className="text-xs text-[#23501e] leading-relaxed">
              {field.isDefined && field.city
                ? `${field.city} ikliminde (${field.altitude}m rakım) ve ${field.soilType.toUpperCase()} toprak yapısında bu çeşit; ${field.hasIrrigation ? 'mevcut sulama imkanınızla maksimum verim potansiyeline ulaşır' : 'kuru tarım ve sınırlı sulama şartlarında kuraklık stresine yüksek direnç gösterir'}.`
                : seed.description}
            </p>
          </div>

          {/* Interactive Dekar & Kilo Yield Calculator */}
          <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50/70 border border-emerald-300 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
                <span className="material-symbols-outlined text-[19px] text-emerald-700">calculate</span>
                <span>Tarla Boyutuna Göre Kilo / Ton Verim Hesabı</span>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                {calcDekar} Dekar (Dönüm)
              </span>
            </div>

            <div className="mt-2 mb-3">
              <div className="flex justify-between text-[11px] text-emerald-800 font-semibold mb-1">
                <span>Tarla Büyüklüğü: {calcDekar} dekar</span>
                <span>(1 - 100 dekar)</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={calcDekar}
                onChange={(e) => setCalcDekar(parseInt(e.target.value, 10))}
                className="w-full accent-[#154212] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-emerald-200">
              <div className="bg-white/80 p-2.5 rounded-xl border border-emerald-200">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Dekar Başı Kilo</span>
                <span className="text-sm font-bold text-emerald-950">{seed.yieldRange}</span>
              </div>
              <div className="bg-white/80 p-2.5 rounded-xl border border-emerald-200">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">
                  {calcDekar} Dekarda Toplam Ürün
                </span>
                <span className="text-sm font-bold text-[#154212]">
                  {totalEstimatedKg.toLocaleString('tr-TR')} kg ({totalTons} Ton)
                </span>
              </div>
            </div>
          </div>

          {/* Key Agronomic Specs Grid */}
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
              <span className="text-[#72796e] block text-[11px]">Su İhtiyacı</span>
              <span className="text-sm font-bold text-[#191c1b]">{seed.waterRequirement}</span>
            </div>

            <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
              <span className="text-[#72796e] block text-[11px]">Beklenen Verim</span>
              <span className="text-sm font-bold text-[#154212]">{seed.yieldRange}</span>
            </div>

            <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
              <span className="text-[#72796e] block text-[11px]">Ekim / Dikim Dönemi</span>
              <span className="text-sm font-bold text-[#191c1b]">{seed.sowingSeason}</span>
            </div>

            <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
              <span className="text-[#72796e] block text-[11px]">Tohum / Fidan Miktarı</span>
              <span className="text-sm font-bold text-[#191c1b]">{seed.seedAmountPerDekar}</span>
            </div>

            <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
              <span className="text-[#72796e] block text-[11px]">Ekim / Çukur Derinliği</span>
              <span className="text-sm font-bold text-[#191c1b]">{seed.sowingDepth}</span>
            </div>

            <div className="p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
              <span className="text-[#72796e] block text-[11px]">Pazar Satış Talebi</span>
              <span className="text-sm font-bold text-[#154212]">{seed.marketDemand}</span>
            </div>
          </div>

          {/* Fertilizer Tip */}
          <div className="p-3.5 bg-[#f8faf8] border border-[#c2c9bb]/50 rounded-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#7a5649] mb-1">
              <span className="material-symbols-outlined text-[18px]">psychiatry</span>
              <span>Gübreleme & Bakım Tavsiyesi</span>
            </div>
            <p className="text-xs text-[#42493e] leading-relaxed">{seed.fertilizerTip}</p>
          </div>

          {/* Official Ministry Regulatory Reference */}
          {seed.officialPlantRef && (
            <div className="p-3.5 bg-emerald-50/90 border border-emerald-300 rounded-xl shadow-xs">
              <div className="flex items-center justify-between gap-1 text-xs font-bold text-emerald-950 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-emerald-700">verified</span>
                  <span>T.C. Tarım Bakanlığı Resmi Bitki Listesi</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-200/90 text-emerald-950 text-[10px] font-bold">
                  Sıra #{seed.officialPlantRef.siraNo} • YASAL & İZİNLİ
                </span>
              </div>
              <p className="text-[11px] text-emerald-800 font-medium">
                Bilimsel Adı: <span className="italic">{seed.officialPlantRef.latinName}</span>
              </p>
              <p className="text-[11px] text-gray-700 mt-0.5">
                Kullanılan Kısım: <span className="font-semibold text-gray-900">{seed.officialPlantRef.usedPart}</span>
              </p>
              {seed.officialPlantRef.legalNote && (
                <p className="text-[11px] text-emerald-900 mt-1.5 bg-white/70 p-2 rounded-lg border border-emerald-200/60 leading-tight">
                  {seed.officialPlantRef.legalNote}
                </p>
              )}
            </div>
          )}

          {/* Disease Resistance */}
          <div className="p-3.5 bg-[#f8faf8] border border-[#c2c9bb]/50 rounded-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#003c60] mb-1">
              <span className="material-symbols-outlined text-[18px]">shield</span>
              <span>Hastalık ve İklim Dayanımı</span>
            </div>
            <p className="text-xs text-[#42493e] leading-relaxed">{seed.diseaseResistance}</p>
          </div>

          {/* Highlights */}
          <div>
            <span className="text-xs font-bold text-[#191c1b] block mb-2">Öne Çıkan Özellikler</span>
            <div className="flex flex-wrap gap-1.5">
              {seed.highlights.map((h, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-[#e6e9e7] text-[#154212] rounded-lg text-xs font-semibold"
                >
                  ✓ {h}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Close */}
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-3 bg-[#154212] hover:bg-[#2d5a27] text-white rounded-xl font-semibold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Tamam, Kapat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
