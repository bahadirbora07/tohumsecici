import React from 'react';
import { FieldProfile } from '../types';

interface HomeScreenProps {
  field: FieldProfile;
  onOpenFieldModal: () => void;
  onOpenSoilReportModal: () => void;
  onOpenHistoryModal: () => void;
  onStartAnalysis: () => void;
  onGoToChat: () => void;
  onGoToPlantList?: () => void;
  onTriggerGps?: () => void;
  isGpsLocating?: boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  field,
  onOpenFieldModal,
  onOpenSoilReportModal,
  onOpenHistoryModal,
  onStartAnalysis,
  onGoToChat,
  onGoToPlantList,
  onTriggerGps,
  isGpsLocating = false,
}) => {
  // Format current date in Turkish
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const currentDateFormatted = new Date()
    .toLocaleDateString('tr-TR', dateOptions)
    .toUpperCase();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 pb-28 pt-4">
      {/* Greeting & Date */}
      <section className="mt-2">
        <p
          id="home-current-date"
          className="text-xs font-semibold text-[#154212] mb-1 uppercase tracking-wider"
        >
          {currentDateFormatted}
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-[#154212] tracking-tight">
          Merhaba, Çiftçi
        </h2>
      </section>

      {/* Location Selector */}
      <section className="mt-5">
        <div
          id="home-location-card"
          className="bg-white rounded-xl p-4 shadow-[0_4px_12px_rgba(122,86,73,0.04)] border border-[#c2c9bb]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
        >
          <div
            onClick={onOpenFieldModal}
            className="flex items-center gap-3.5 cursor-pointer flex-1 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#bcf0ae] flex items-center justify-center text-[#154212] shadow-xs shrink-0 group-hover:bg-[#a1e68d] transition-colors">
              <span className="material-symbols-outlined text-[26px]">
                {field.isDefined ? 'pin_drop' : 'location_on'}
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#42493e]">Tarla Konumu</p>
              <p className="text-base md:text-lg font-bold text-[#191c1b]">
                {field.isDefined && field.city
                  ? `${field.city}, ${field.district} (${field.altitude}m)`
                  : 'Konumunuzu Belirleyin'}
              </p>
              {field.isDefined && field.city ? (
                <p className="text-xs text-[#2d5a27] font-medium mt-0.5">
                  Toprak: {field.soilType.toUpperCase()} • Önceki Ürün: {field.previousCrop || 'Belirtilmedi'}
                </p>
              ) : (
                <p className="text-xs text-[#72796e] font-medium mt-0.5">
                  GPS ile anında tarla koordinatınızı veya il/ilçenizi seçin
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#eceeec]">
            {onTriggerGps && (
              <button
                type="button"
                disabled={isGpsLocating}
                onClick={onTriggerGps}
                className="flex-1 sm:flex-initial px-3.5 py-2 bg-[#154212] hover:bg-[#205b1c] active:scale-95 text-[#bcf0ae] text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isGpsLocating ? 'sync' : 'my_location'}
                </span>
                <span>{isGpsLocating ? 'Alınıyor...' : 'GPS İle Bul'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenFieldModal}
              className="px-3 py-2 bg-[#f2f4f2] hover:bg-[#e6e9e7] active:scale-95 text-[#191c1b] text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer border border-[#c2c9bb]/40"
            >
              <span>{field.isDefined && field.city ? 'Değiştir' : 'Listeden Seç'}</span>
              <span className="material-symbols-outlined text-[16px]">tune</span>
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Grid (Bento style) */}
      <section className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-3.5">
        {/* Weather MGM */}
        <div
          id="metric-weather-card"
          onClick={onOpenFieldModal}
          className="col-span-2 lg:col-span-1 bg-white rounded-xl p-4 shadow-[0_4px_12px_rgba(122,86,73,0.04)] border border-[#c2c9bb]/50 flex flex-col justify-between min-h-[145px] cursor-pointer hover:border-[#154212]/30 transition-all"
        >
          <div className="flex justify-between items-start">
            <div className="bg-blue-50 p-2 rounded-lg">
              <span className="material-symbols-outlined text-blue-600 text-[22px]">cloud</span>
            </div>
            <span className="text-[11px] font-semibold text-[#72796e] uppercase tracking-wider">
              MGM VERİSİ
            </span>
          </div>
          <div className="mt-3">
            <p className="text-[26px] font-bold text-[#191c1b] leading-tight">
              {field.isDefined ? `${field.temperature}°C` : '--°C'}
            </p>
            <p className="text-xs font-medium text-[#42493e] mt-0.5">
              {field.isDefined ? 'Mevsimsel Ortalama Hava' : 'Hava Durumu'}
            </p>
          </div>
        </div>

        {/* Soil Moisture */}
        <div
          id="metric-moisture-card"
          onClick={onOpenFieldModal}
          className="bg-white rounded-xl p-4 shadow-[0_4px_12px_rgba(122,86,73,0.04)] border border-[#c2c9bb]/50 flex flex-col justify-between min-h-[145px] cursor-pointer hover:border-[#154212]/30 transition-all"
        >
          <div className="flex justify-between items-start">
            <div className="bg-[#bcf0ae] p-2 rounded-lg">
              <span className="material-symbols-outlined text-[#154212] text-[22px]">water_drop</span>
            </div>
            <span className="text-[11px] font-semibold text-[#72796e] uppercase tracking-wider">
              SENSOR
            </span>
          </div>
          <div className="mt-3">
            <p className="text-[26px] font-bold text-[#191c1b] leading-tight">
              {field.isDefined ? `%${field.soilMoisture}` : '--%'}
            </p>
            <p className="text-xs font-medium text-[#42493e] mt-0.5">Toprak Nemi</p>
          </div>
        </div>

        {/* Altitude */}
        <div
          id="metric-altitude-card"
          onClick={onOpenFieldModal}
          className="bg-white rounded-xl p-4 shadow-[0_4px_12px_rgba(122,86,73,0.04)] border border-[#c2c9bb]/50 flex flex-col justify-between min-h-[145px] cursor-pointer hover:border-[#154212]/30 transition-all"
        >
          <div className="flex justify-between items-start">
            <div className="bg-[#ffdbcf] p-2 rounded-lg">
              <span className="material-symbols-outlined text-[#7a5649] text-[22px]">landscape</span>
            </div>
            <span className="text-[11px] font-semibold text-[#72796e] uppercase tracking-wider">
              GPS
            </span>
          </div>
          <div className="mt-3">
            <p className="text-[26px] font-bold text-[#191c1b] leading-tight">
              {field.isDefined ? `${field.altitude} m` : '-- m'}
            </p>
            <p className="text-xs font-medium text-[#42493e] mt-0.5">Rakım</p>
          </div>
        </div>
      </section>

      {/* Main AI Analysis Section */}
      <section className="mt-6">
        <div
          id="home-ai-hero-card"
          className="relative overflow-hidden rounded-2xl bg-[#154212] min-h-[290px] md:min-h-[320px] flex flex-col justify-end p-6 md:p-8 shadow-md"
        >
          {/* Abstract Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1.5px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 w-full md:max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-[#2d5a27] text-[#bcf0ae] px-3 py-1 rounded-full mb-3 shadow-xs">
              <span className="material-symbols-outlined text-[16px] fill">auto_awesome</span>
              <span className="text-xs font-semibold tracking-wide">
                Yapay Zeka Destekli Seçici
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
              Toprağınız İçin En Uygun Tohumu Keşfedin
            </h3>

            <p className="text-sm md:text-base text-[#a1d494] mb-6 leading-relaxed opacity-95">
              Verilerinizi girerek bölgenize, ikliminize ve toprak analizinize en uygun ürün
              önerilerini saniyeler içinde alın.
            </p>

            <button
              id="hero-analyze-btn"
              onClick={onStartAnalysis}
              className="group w-full md:w-auto bg-[#bcf0ae] text-[#002201] hover:bg-white transition-all px-6 py-3 rounded-xl font-semibold text-base flex items-center justify-center gap-2 active:scale-95 duration-200 shadow-md cursor-pointer"
            >
              <span>Verilerimle Analiz Et</span>
              <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>

          {/* Subtle Decorative Sprout Image */}
          <div className="absolute top-0 right-0 h-full w-2/5 hidden sm:block opacity-35 pointer-events-none">
            <img
              alt="Sağlıklı filizler"
              className="h-full w-full object-cover rounded-r-2xl"
              src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80"
            />
          </div>
        </div>
      </section>

      {/* Secondary Information / Action Cards */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <button
          id="btn-soil-report"
          onClick={onOpenSoilReportModal}
          className="flex text-left w-full gap-3.5 p-4 bg-[#e6e9e7] hover:bg-[#e1e3e1] rounded-xl transition-all active:scale-[0.98] duration-200 border border-[#c2c9bb]/40 cursor-pointer shadow-xs"
        >
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#154212] shadow-sm">
            <span className="material-symbols-outlined text-[24px]">description</span>
          </div>
          <div>
            <h4 className="text-base font-semibold text-[#191c1b]">Toprak Analiz Raporu</h4>
            <p className="text-xs text-[#42493e] mt-0.5 leading-relaxed">
              Elinizdeki raporu taratarak verileri otomatik doldurabilirsiniz.
            </p>
          </div>
        </button>

        {onGoToPlantList ? (
          <button
            id="btn-official-plant-list"
            onClick={onGoToPlantList}
            className="flex text-left w-full gap-3.5 p-4 bg-[#ebf1e8] hover:bg-[#dfe7dc] rounded-xl transition-all active:scale-[0.98] duration-200 border border-emerald-300/60 cursor-pointer shadow-xs"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#154212] flex items-center justify-center text-[#bcf0ae] shadow-sm">
              <span className="material-symbols-outlined text-[24px]">verified</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-base font-semibold text-[#191c1b]">Resmi Bitki Listesi</h4>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                  Yasal & Yasaklı
                </span>
              </div>
              <p className="text-xs text-[#42493e] mt-0.5 leading-relaxed">
                T.C. Tarım Bakanlığı izinli ve yasaklı bitkiler rehberi ve yasaklanma nedenleri.
              </p>
            </div>
          </button>
        ) : (
          <button
            id="btn-history-analyses"
            onClick={onOpenHistoryModal}
            className="flex text-left w-full gap-3.5 p-4 bg-[#e6e9e7] hover:bg-[#e1e3e1] rounded-xl transition-all active:scale-[0.98] duration-200 border border-[#c2c9bb]/40 cursor-pointer shadow-xs"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#154212] shadow-sm">
              <span className="material-symbols-outlined text-[24px]">history</span>
            </div>
            <div>
              <h4 className="text-base font-semibold text-[#191c1b]">Geçmiş Analizler</h4>
              <p className="text-xs text-[#42493e] mt-0.5 leading-relaxed">
                Daha önce yaptığınız tohum seçimlerine göz atın.
              </p>
            </div>
          </button>
        )}
      </section>
    </div>
  );
};
