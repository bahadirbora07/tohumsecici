import React, { useState, useMemo } from 'react';
import { FieldProfile, SeedRecommendation } from '../types';
import { SEED_DATABASE } from '../data/seedData';

interface RecommendationsScreenProps {
  field: FieldProfile;
  onOpenFieldModal: () => void;
  onSelectSeed: (seed: SeedRecommendation) => void;
  onOpenWhyModal: () => void;
  onOpenAiMatchModal: () => void;
}

export const RecommendationsScreen: React.FC<RecommendationsScreenProps> = ({
  field,
  onOpenFieldModal,
  onSelectSeed,
  onOpenWhyModal,
  onOpenAiMatchModal,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAdvice, setAiAdvice] = useState('');
  const [aiAdviceSource, setAiAdviceSource] = useState<'gemini' | 'local' | ''>('');
  const [aiError, setAiError] = useState('');

  const filterOptions = [
    { label: 'Tümü', count: SEED_DATABASE.length },
    { label: 'Meyve & Yemiş', count: SEED_DATABASE.filter(s => s.category === 'Meyve & Yemiş').length },
    { label: 'Tahıllar', count: SEED_DATABASE.filter(s => s.category === 'Tahıllar').length },
    { label: 'Baklagiller', count: SEED_DATABASE.filter(s => s.category === 'Baklagiller').length },
    { label: 'Yağlı Tohumlar', count: SEED_DATABASE.filter(s => s.category === 'Yağlı Tohumlar').length },
    { label: 'Sebzeler', count: SEED_DATABASE.filter(s => s.category === 'Sebzeler').length },
    { label: 'Yem & Tıbbi', count: SEED_DATABASE.filter(s => s.category === 'Yem Bitkileri' || s.category === 'Tıbbi & Aromatik').length },
    { label: 'Az Su İsteyenler', count: SEED_DATABASE.filter(s => s.waterRequirement === 'Az Su İsteyen' || s.waterRequirement === 'Kuraklığa Dayanıklı').length },
    { label: 'Yüksek Verimli', count: SEED_DATABASE.filter(s => s.matchPercentage >= 90).length },
  ];

  // Dynamically compute match score if field is defined
  const processedSeeds = useMemo(() => {
    return SEED_DATABASE.map(seed => {
      if (!field.isDefined || !field.city) return seed;

      let score = seed.matchPercentage;

      // Soil compatibility bonus
      const fieldSoilCapitalized = field.soilType.charAt(0).toUpperCase() + field.soilType.slice(1);
      const isSoilCompatible = seed.soilCompatibility.some(sc =>
        sc.toLowerCase().includes(field.soilType.toLowerCase()) ||
        (field.soilType === 'tinli' && sc.includes('Tınlı')) ||
        (field.soilType === 'killi' && sc.includes('Killi')) ||
        (field.soilType === 'kumlu' && sc.includes('Kumlu')) ||
        (field.soilType === 'kirecli' && sc.includes('Kireçli'))
      );

      if (isSoilCompatible) {
        score = Math.min(99, score + 2);
      } else {
        score = Math.max(65, score - 6);
      }

      // Water / irrigation fit
      if (!field.hasIrrigation && (seed.waterRequirement === 'Az Su İsteyen' || seed.waterRequirement === 'Kuraklığa Dayanıklı')) {
        score = Math.min(99, score + 3);
      } else if (!field.hasIrrigation && seed.waterRequirement === 'Yüksek Su') {
        score = Math.max(60, score - 12);
      } else if (field.hasIrrigation && seed.waterRequirement === 'Yüksek Su') {
        score = Math.min(99, score + 4);
      }

      return {
        ...seed,
        matchPercentage: score,
      };
    });
  }, [field]);

  // Filter and search seed database
  const filteredSeeds = useMemo(() => {
    return processedSeeds.filter((seed) => {
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = seed.name.toLowerCase().includes(q);
        const matchesVariety = seed.variety.toLowerCase().includes(q);
        const matchesCategory = seed.category.toLowerCase().includes(q);
        const matchesDesc = seed.description.toLowerCase().includes(q);
        const matchesLatin = seed.officialPlantRef?.latinName.toLowerCase().includes(q);
        if (!matchesName && !matchesVariety && !matchesCategory && !matchesDesc && !matchesLatin) {
          return false;
        }
      }

      // Filter category match
      if (activeFilter === 'Tümü') return true;
      if (activeFilter === 'Meyve & Yemiş') return seed.category === 'Meyve & Yemiş';
      if (activeFilter === 'Tahıllar') return seed.category === 'Tahıllar';
      if (activeFilter === 'Baklagiller') return seed.category === 'Baklagiller';
      if (activeFilter === 'Yağlı Tohumlar') return seed.category === 'Yağlı Tohumlar';
      if (activeFilter === 'Sebzeler') return seed.category === 'Sebzeler';
      if (activeFilter === 'Yem & Tıbbi') return seed.category === 'Yem Bitkileri' || seed.category === 'Tıbbi & Aromatik';
      if (activeFilter === 'Az Su İsteyenler') {
        return (
          seed.waterRequirement === 'Az Su İsteyen' ||
          seed.waterRequirement === 'Kuraklığa Dayanıklı'
        );
      }
      if (activeFilter === 'Yüksek Verimli') return seed.matchPercentage >= 90;

      return true;
    });
  }, [processedSeeds, activeFilter, searchQuery]);


  const buildLocalAdvice = () => {
    const ranked = [...processedSeeds]
      .sort((a, b) => b.matchPercentage - a.matchPercentage)
      .slice(0, 3);
    const fieldSummary = [
      'Konum: ' + (field.city ? field.city + ' / ' + (field.district || 'ilçe belirtilmedi') : 'Belirtilmedi'),
      'Rakım: ' + (field.altitude || 'Bilinmiyor') + ' m',
      'Toprak: ' + (field.soilType || 'Bilinmiyor'),
      'Sulama: ' + (field.hasIrrigation ? 'Var' : 'Yok / belirtilmedi'),
      'Önceki ürün: ' + (field.previousCrop || 'Belirtilmedi'),
      'Arazi: ' + (field.areaDekar || 'Bilinmiyor') + ' dekar',
    ].join('\\n');
    const recommendations = ranked.map((seed, index) =>
      (index + 1) + '. ' + seed.name + ' — ' + seed.variety +
      '\\n   Katalog eşleşme puanı: %' + seed.matchPercentage +
      '\\n   Su ihtiyacı: ' + seed.waterRequirement +
      '\\n   Ekim/dikim dönemi: ' + seed.sowingSeason +
      '\\n   Katalog bilgisi: ' + seed.description
    ).join('\\n\\n');
    return 'Gemini bağlantısı şu anda etkin değil; bu nedenle öneriler uygulamanın kendi kataloğu ve tarla bilgilerine göre çevrimdışı oluşturuldu.\\n\\nTarla özeti:\\n' +
      fieldSummary + '\\n\\nKatalogdaki öne çıkan seçenekler:\\n' + recommendations +
      '\\n\\nÖnemli: Bu sıralama ön elemedir; kesin verim tahmini veya ekim garantisi değildir. Ekimden önce güncel toprak analizi, bölgesel ekim takvimi ve sertifikalı tohum etiketi kontrol edilmelidir.';
  };

  const requestAiRecommendation = async () => {
    setAiLoading(true);
    setAiError('');
    setAiAdvice('');
    setAiAdviceSource('');
    const fieldSummary = [
      'Konum: ' + (field.city || 'Belirtilmedi') + ' / ' + (field.district || 'Belirtilmedi'),
      'Rakım: ' + (field.altitude || 'Bilinmiyor') + ' m',
      'Toprak: ' + (field.soilType || 'Bilinmiyor'),
      'pH: ' + (field.soilPh || 'Bilinmiyor'),
      'Sulama: ' + (field.hasIrrigation ? 'Var' : 'Yok / belirtilmedi'),
      'Önceki ürün: ' + (field.previousCrop || 'Belirtilmedi'),
      'Arazi: ' + (field.areaDekar || 'Bilinmiyor') + ' dekar',
      'Toprak nemi: ' + (field.soilMoisture ?? 'Bilinmiyor') + '%',
    ].join('\n');
    const prompt = 'Bu tarla profiline göre Tohum Seçici kataloğunda değerlendirilebilecek ürün ve çeşitleri öner. Her öneri için neden uygun olduğunu, su ihtiyacını, ekim/dikim zamanını ve dikkat edilmesi gereken riskleri açıkla. Katalogda bulunmayan çeşidi kesin varmış gibi söyleme; verim garantisi verme. Gübre veya bitki koruma ürünü için etiketsiz doz yazma. Eksik tarla verilerini belirt ve gerektiğinde yerel ziraat mühendisine/toprak analizine yönlendir. Cevabı Türkçe, kısa başlıklar ve maddelerle yaz.\n\nTarla profili:\n' + fieldSummary;
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt, history: [], field }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || ('Yapay zekâ isteği başarısız (HTTP ' + response.status + ').'));
      if (data.provider && data.provider !== 'gemini') {
        setAiAdvice(buildLocalAdvice());
        setAiAdviceSource('local');
        return;
      }
      if (!data.reply) throw new Error('Yapay zekâ boş yanıt döndürdü.');
      setAiAdvice(data.reply);
      setAiAdviceSource('gemini');
    } catch (_error) {
      setAiAdvice(buildLocalAdvice());
      setAiAdviceSource('local');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 pb-28 pt-4">
      {/* Top Header */}
      <div className="flex justify-between items-center pb-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#154212] text-[28px]">eco</span>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#154212] tracking-tight">
              Tohum & Meyve Önerileri
            </h1>
            <p className="text-xs text-[#42493e] font-medium hidden sm:block">
              Türkiye iklimine, toprağına ve resmi mevzuata uygun tohum ve meyve çeşitleri
            </p>
          </div>
        </div>

        <button
          onClick={onOpenFieldModal}
          className="text-xs font-semibold text-[#154212] bg-[#bcf0ae] hover:bg-[#a1d494] px-3.5 py-2 rounded-full transition-colors active:scale-95 flex items-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <span className="material-symbols-outlined text-[17px]">edit_location</span>
          <span>{field.isDefined && field.city ? 'Tarlayı Güncelle' : 'Tarla Tanımla'}</span>
        </button>
      </div>

      {/* Environmental Summary / Sensor Bar */}
      <section className="mt-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Temperature */}
          <div
            onClick={onOpenFieldModal}
            className="bg-[#f2f4f2] border border-[#c2c9bb]/60 p-3.5 rounded-xl flex items-center gap-3.5 cursor-pointer hover:border-[#154212]/40 transition-colors shadow-2xs"
          >
            <div className="w-11 h-11 bg-[#e6e9e7] rounded-xl flex items-center justify-center text-[#72796e]">
              <span className="material-symbols-outlined text-[24px]">device_thermostat</span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#42493e]">Sıcaklık</p>
              <p className="text-lg md:text-xl font-bold text-[#191c1b]">
                {field.isDefined && field.city ? `${field.temperature}°C` : '22°C (Ort.)'}
              </p>
            </div>
          </div>

          {/* Soil Moisture */}
          <div
            onClick={onOpenFieldModal}
            className="bg-[#f2f4f2] border border-[#c2c9bb]/60 p-3.5 rounded-xl flex items-center gap-3.5 cursor-pointer hover:border-[#154212]/40 transition-colors shadow-2xs"
          >
            <div className="w-11 h-11 bg-[#e6e9e7] rounded-xl flex items-center justify-center text-[#72796e]">
              <span className="material-symbols-outlined text-[24px]">potted_plant</span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#42493e]">Toprak Nem</p>
              <p className="text-lg md:text-xl font-bold text-[#191c1b]">
                {field.isDefined && field.city ? `%${field.soilMoisture}` : '%40 (Ort.)'}
              </p>
            </div>
          </div>

          {/* Altitude */}
          <div
            onClick={onOpenFieldModal}
            className="bg-[#f2f4f2] border border-[#c2c9bb]/60 p-3.5 rounded-xl flex items-center gap-3.5 cursor-pointer hover:border-[#154212]/40 transition-colors shadow-2xs"
          >
            <div className="w-11 h-11 bg-[#e6e9e7] rounded-xl flex items-center justify-center text-[#72796e]">
              <span className="material-symbols-outlined text-[24px]">terrain</span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#42493e]">Rakım & Toprak</p>
              <p className="text-base md:text-lg font-bold text-[#191c1b] truncate">
                {field.isDefined && field.city
                  ? `${field.altitude}m • ${field.soilType.toUpperCase()}`
                  : 'Türkiye Geneli'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Field Status Banner */}
      {field.isDefined && field.city ? (
        <div className="mt-4 bg-[#bcf0ae]/35 border border-[#2d5a27]/30 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#154212] text-[22px] shrink-0">
              verified
            </span>
            <p className="text-xs md:text-sm font-medium text-[#002201]">
              <strong>{field.city}, {field.district}</strong> ({field.altitude}m) •{' '}
              {field.soilType.toUpperCase()} Toprak • {field.hasIrrigation ? '💧 Sulama Mevcut' : '☀️ Kuru Tarım'} • Önceki: {field.previousCrop || 'Belirtilmedi'}
            </p>
          </div>
          <button
            onClick={onOpenFieldModal}
            className="text-xs text-[#154212] font-bold hover:underline cursor-pointer self-end sm:self-auto shrink-0"
          >
            Tarlayı Değiştir
          </button>
        </div>
      ) : (
        <div className="mt-4 bg-amber-50/90 border border-amber-200/90 rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-amber-700 text-[22px] shrink-0">
              lightbulb
            </span>
            <p className="text-xs text-amber-950 font-medium leading-tight">
              Tüm tohum, meyve ve sebze kataloğumuz aşağıda listelenmiştir. Kendi tarlanıza özel uyum yüzdelerini hesaplamak için tarlanızı tanımlayabilirsiniz.
            </p>
          </div>
          <button
            onClick={onOpenFieldModal}
            className="text-xs text-amber-900 font-bold bg-amber-200 hover:bg-amber-300 px-3 py-1.5 rounded-lg shrink-0 transition-colors cursor-pointer"
          >
            Tarla Tanımla
          </button>
        </div>
      )}

      {/* AI-powered personalized recommendation */}
      <section className="mt-5 rounded-2xl border border-[#b7d9ad] bg-gradient-to-br from-[#f0f8ed] to-white p-4 md:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#154212] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
            </div>
            <div>
              <h2 className="text-base md:text-lg font-bold text-[#154212]">Yapay Zekâ ile Tarlama Özel Öneri</h2>
              <p className="mt-1 text-xs md:text-sm text-[#42493e] leading-relaxed">
                Gemini; konum, rakım, toprak, sulama ve önceki ürün bilgilerini değerlendirerek sana özel tohum önerileri hazırlasın.
              </p>
            </div>
          </div>
          <button type="button" onClick={requestAiRecommendation} disabled={aiLoading} className="shrink-0 px-4 py-2.5 rounded-xl bg-[#154212] text-white text-sm font-bold hover:bg-[#2d5a27] disabled:opacity-60 disabled:cursor-wait transition-colors cursor-pointer flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[18px]">{aiLoading ? 'progress_activity' : 'psychology'}</span>
            {aiLoading ? 'Analiz ediliyor...' : 'Yapay Zekâya Sor'}
          </button>
        </div>
        {aiError && <div role="alert" className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">{aiError}</div>}
        {aiAdvice && <div className="mt-4 rounded-xl border border-[#c2c9bb]/60 bg-white p-4">
          <h3 className="text-sm font-bold text-[#154212] mb-2 flex items-center gap-2"><span className="material-symbols-outlined text-[18px]">eco</span>{aiAdviceSource === 'gemini' ? 'Gemini tarla analizi' : 'Çevrimdışı akıllı katalog önerisi'}</h3>
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#191c1b]">{aiAdvice}</div>
          <p className="mt-3 pt-2 border-t border-[#e6e9e7] text-[10px] text-[#72796e]">Öneriler genel bilgilendirmedir. Ekim kararı öncesinde güncel toprak analizi, sertifikalı tohum etiketi ve yerel uzman görüşü kontrol edilmelidir.</p>
        </div>}
      </section>

      {/* Search Bar & Filters Section */}
      <section className="mt-5 space-y-3">
        {/* Quick Search Input */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#72796e] text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Meyve veya tohum ara (örn: zeytin, ceviz, incir, elma, buğday, nohut)..."
            className="w-full pl-11 pr-10 py-2.5 rounded-xl border border-[#c2c9bb]/60 bg-white text-sm text-[#191c1b] placeholder:text-[#72796e] focus:outline-none focus:ring-2 focus:ring-[#154212]/30 focus:border-[#154212] shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Scrollable Filter Category Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 pt-0.5">
          {filterOptions.map((filter) => {
            const isActive = activeFilter === filter.label;
            return (
              <button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 active:scale-95 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#154212] text-white shadow-xs'
                    : 'bg-[#e6e9e7] text-[#42493e] hover:bg-[#e1e3e1]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white/25 text-white' : 'bg-black/10 text-[#42493e]'
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Result Count */}
        <div className="flex items-center justify-between text-xs text-[#72796e] px-1">
          <span>
            Toplam <strong className="text-[#191c1b]">{filteredSeeds.length}</strong> çeşit tohum ve meyve listeleniyor
          </span>
          {(activeFilter !== 'Tümü' || searchQuery) && (
            <button
              onClick={() => {
                setActiveFilter('Tümü');
                setSearchQuery('');
              }}
              className="text-[#154212] font-semibold hover:underline cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          )}
        </div>
      </section>

      {/* Recommendations Cards Grid */}
      <section className="mt-4">
        {filteredSeeds.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white rounded-2xl border border-[#c2c9bb]/40">
            <span className="material-symbols-outlined text-[48px] text-gray-300 mb-2">search_off</span>
            <h3 className="text-base font-bold text-gray-800">Aramanıza Uygun Çeşit Bulunamadı</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              "{searchQuery}" araması veya seçili filtre için sonuç bulunamadı. Filtreleri sıfırlayarak tüm kataloğa göz atabilirsiniz.
            </p>
            <button
              onClick={() => {
                setActiveFilter('Tümü');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-[#154212] text-white text-xs font-bold rounded-xl hover:bg-[#2d5a27] transition-all cursor-pointer"
            >
              Tüm Çeşitleri Göster
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSeeds.map((seed) => (
              <div
                key={seed.id}
                onClick={() => onSelectSeed(seed)}
                className="bg-white rounded-2xl border border-[#c2c9bb]/50 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  {/* High Quality Agricultural Photo Container */}
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <img
                      src={seed.imageUrl}
                      alt={seed.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Dark gradient for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    {/* Match Score Badge */}
                    <div className="absolute top-3 left-3 bg-[#154212]/95 backdrop-blur-xs text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px] fill">
                        auto_awesome
                      </span>
                      <span>%{seed.matchPercentage} Uygun</span>
                    </div>

                    {/* Category Tag */}
                    <div className="absolute top-3 right-3 bg-black/65 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-white/20">
                      {seed.category}
                    </div>

                    {/* Title overlay on bottom of image for sleek look */}
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <h4 className="text-base font-bold leading-snug drop-shadow-sm group-hover:text-[#bcf0ae] transition-colors">
                        {seed.name}
                      </h4>
                      <p className="text-xs text-[#bcf0ae] font-semibold drop-shadow-xs">
                        {seed.variety}
                      </p>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-4">
                    <p className="text-xs text-[#42493e] line-clamp-2 leading-relaxed">
                      {seed.description}
                    </p>

                    {/* Agronomic specs chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-[#e6e9e7] text-[#191c1b] text-[11px] font-medium">
                        💧 {seed.waterRequirement}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#e6e9e7] text-[#191c1b] text-[11px] font-medium">
                        🌾 {seed.yieldRange.split('(')[0]}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#e6e9e7] text-[#191c1b] text-[11px] font-medium">
                        ⛰️ {seed.altitudeFit}
                      </span>
                    </div>

                    {/* Official Ministry Legal Status Badge */}
                    {seed.officialPlantRef && (
                      <div className="mt-2.5 flex items-center justify-between gap-1 px-2.5 py-1.5 bg-emerald-50/90 rounded-lg border border-emerald-200 text-[11px] text-emerald-900">
                        <div className="flex items-center gap-1 truncate">
                          <span className="material-symbols-outlined text-[15px] text-emerald-700 shrink-0">verified</span>
                          <span className="font-semibold truncate">Bakanlık Listesi #{seed.officialPlantRef.siraNo}</span>
                        </div>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-200/90 text-emerald-950 font-bold text-[10px] shrink-0">
                          Yasal (İzinli)
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-4 pb-3.5 pt-2 flex justify-between items-center border-t border-[#f2f4f2]">
                  <span className="text-xs text-[#72796e] font-medium truncate">
                    {seed.sowingSeason.includes('Fidan') || seed.sowingSeason.includes('Dikim') ? 'Dikim: ' : 'Ekim: '}
                    {seed.sowingSeason.split('(')[0]}
                  </span>
                  <span className="text-xs font-semibold text-[#154212] flex items-center gap-0.5 group-hover:underline shrink-0 ml-2">
                    Detaylar
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Informational Cards */}
      <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Neden Tanımlamalısınız? */}
        <div className="bg-[#eceeec] border border-[#c2c9bb]/60 p-5 rounded-2xl flex flex-col justify-between shadow-2xs">
          <div>
            <span className="material-symbols-outlined text-[#7a5649] text-[28px] mb-2">
              info
            </span>
            <h4 className="text-base font-bold text-[#7a5649] mb-1">
              Neden Tarlanızı Tanımlamalısınız?
            </h4>
            <p className="text-xs md:text-sm text-[#42493e] leading-relaxed">
              Her meyve ve tohumun toprak pH, su, don ve rakım toleransı farklıdır. Tarlanızı tanımladığınızda sistemimiz tarlanızın koordinatlarına göre özel uyum yüzdesi hesaplar.
            </p>
          </div>

          <div className="mt-4 flex justify-between items-center pt-2">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-[#bcf0ae] shadow-2xs" />
              <div className="w-8 h-8 rounded-full border-2 border-white bg-[#ffdbcf] shadow-2xs" />
              <div className="w-8 h-8 rounded-full border-2 border-white bg-[#cee5ff] shadow-2xs" />
            </div>

            <button
              onClick={onOpenWhyModal}
              className="text-[#154212] text-xs font-semibold flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>Detayları İncele</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Akıllı Eşleşme */}
        <div className="bg-[#eceeec] border border-[#c2c9bb]/60 p-5 rounded-2xl flex flex-col justify-between shadow-2xs">
          <div>
            <span className="material-symbols-outlined text-[#003c60] text-[28px] mb-2">
              auto_awesome
            </span>
            <h4 className="text-base font-bold text-[#003c60] mb-1">Akıllı Eşleşme & Zirai Analiz</h4>
            <p className="text-xs md:text-sm text-[#42493e] leading-relaxed">
              Yapay zeka motorumuz toprak nemi, sulama durumu ve rakım verilerini T.C. Tarım Bakanlığı tescilli veritabanıyla eşleştirerek en yüksek verim alabileceğiniz çeşitleri sıralar.
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2 pt-2">
            <div className="h-2 bg-[#e1e3e1] rounded-full overflow-hidden w-full">
              <div className="w-4/5 h-full bg-[#003c60] rounded-full animate-pulse" />
            </div>

            <button
              onClick={onOpenAiMatchModal}
              className="text-[#154212] text-xs font-semibold flex items-center self-end gap-1 hover:underline cursor-pointer"
            >
              <span>Detayları İncele</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
