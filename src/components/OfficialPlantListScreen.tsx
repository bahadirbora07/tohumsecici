import React, { useState, useMemo } from 'react';
import {
  OFFICIAL_PLANT_DATABASE,
  OFFICIAL_FOOTNOTES,
  OFFICIAL_TERMS,
  OFFICIAL_PLANT_UPDATE_DATE,
  OFFICIAL_AUTHORITY,
  searchOfficialPlants
} from '../data/officialPlantList';
import { OfficialPlant } from '../types';

export const OfficialPlantListScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | 'P' | 'N'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [activeTab, setActiveTab] = useState<'list' | 'footnotes' | 'glossary'>('list');
  const [selectedPlant, setSelectedPlant] = useState<OfficialPlant | null>(null);

  const categories = [
    'Tümü',
    'Tahıllar',
    'Baklagiller',
    'Yağlı Tohumlar',
    'Tıbbi & Aromatik',
    'Meyve & Yemiş',
    'Sebze',
    'Mantar',
    'Diğer'
  ];

  const filteredPlants = useMemo(() => {
    return searchOfficialPlants(searchQuery, selectedStatus, selectedCategory);
  }, [searchQuery, selectedStatus, selectedCategory]);

  const stats = useMemo(() => {
    const total = OFFICIAL_PLANT_DATABASE.length;
    const positive = OFFICIAL_PLANT_DATABASE.filter((p) => p.status === 'P').length;
    const negative = OFFICIAL_PLANT_DATABASE.filter((p) => p.status === 'N').length;
    return { total, positive, negative };
  }, []);

  return (
    <div id="official-plant-screen" className="w-full max-w-7xl mx-auto px-4 py-6 pb-28">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#1b3d17] via-[#244e20] to-[#153012] text-white rounded-2xl p-5 md:p-6 shadow-md mb-6 border border-[#2f5e29]/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-2 border border-emerald-400/30">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              {OFFICIAL_AUTHORITY}
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              Resmi Bitki Listesi (Yasal / Yasaklı)
            </h2>
            <p className="text-xs md:text-sm text-emerald-100/90 mt-1 max-w-2xl">
              T.C. Tarım ve Orman Bakanlığı verilerine göre gıda, çay, takviye ve tohumluk üretiminde <strong>Yasal (İzinli)</strong> ve sağlığa zararları nedeniyle <strong>Yasaklı</strong> olan bitkiler, kullanılan kısımları ve yasaklanma nedenleri rehberi.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-black/25 px-3 py-2 rounded-xl border border-white/10 text-xs self-start md:self-center">
            <span className="material-symbols-outlined text-emerald-400 text-[18px]">update</span>
            <div>
              <div className="text-white/60 text-[10px]">Güncelleme Tarihi</div>
              <div className="font-bold text-white">{OFFICIAL_PLANT_UPDATE_DATE}</div>
            </div>
          </div>
        </div>

        {/* Counter Badges */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-5 pt-4 border-t border-white/15 text-center">
          <div className="bg-white/10 rounded-xl p-2 sm:p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-2xl font-black text-white">{stats.total}</div>
            <div className="text-[11px] text-emerald-200 font-medium">Kayıtlı Bitki</div>
          </div>
          <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-2 sm:p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-2xl font-black text-emerald-300">{stats.positive}</div>
            <div className="text-[11px] text-emerald-100 font-medium">Yasal (İzinli)</div>
          </div>
          <div className="bg-rose-500/20 border border-rose-400/30 rounded-xl p-2 sm:p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-2xl font-black text-rose-300">{stats.negative}</div>
            <div className="text-[11px] text-rose-100 font-medium">Yasaklı (Kısıtlı)</div>
          </div>
        </div>
      </div>

      {/* Main Tabs (List, Footnotes, Glossary) */}
      <div className="flex border-b border-[#c2c9bb]/60 mb-5 gap-2">
        <button
          onClick={() => setActiveTab('list')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'list'
              ? 'border-[#154212] text-[#154212]'
              : 'border-transparent text-[#42493e] hover:text-[#191c1b]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">potted_plant</span>
          Bitkiler ve Durumları ({filteredPlants.length})
        </button>

        <button
          onClick={() => setActiveTab('footnotes')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'footnotes'
              ? 'border-[#154212] text-[#154212]'
              : 'border-transparent text-[#42493e] hover:text-[#191c1b]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">menu_book</span>
          Bakanlık Dipnotları (1 - 10)
        </button>

        <button
          onClick={() => setActiveTab('glossary')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'glossary'
              ? 'border-[#154212] text-[#154212]'
              : 'border-transparent text-[#42493e] hover:text-[#191c1b]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">dictionary</span>
          Terimler Sözlüğü
        </button>
      </div>

      {activeTab === 'list' && (
        <div>
          {/* Search and Filter Controls */}
          <div className="bg-[#f0f3ee] p-3 sm:p-4 rounded-xl border border-[#c2c9bb]/50 mb-5 space-y-3">
            {/* Search Input */}
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#72796e] text-[20px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Bitki adı, Latince adı (örn: Triticum, Cannabis, Peganum), kısım veya sıra no..."
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-lg border border-[#c2c9bb] text-sm text-[#191c1b] placeholder:text-[#72796e] focus:outline-none focus:ring-2 focus:ring-[#154212] shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              )}
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {/* Status Segment */}
              <div className="flex bg-white rounded-lg p-1 border border-[#c2c9bb]/60 shadow-xs text-xs">
                <button
                  onClick={() => setSelectedStatus('ALL')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all ${
                    selectedStatus === 'ALL'
                      ? 'bg-[#154212] text-white'
                      : 'text-[#42493e] hover:bg-[#eceeec]'
                  }`}
                >
                  Tümü ({OFFICIAL_PLANT_DATABASE.length})
                </button>
                <button
                  onClick={() => setSelectedStatus('P')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    selectedStatus === 'P'
                      ? 'bg-emerald-600 text-white'
                      : 'text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Yasal (İzinli)
                </button>
                <button
                  onClick={() => setSelectedStatus('N')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    selectedStatus === 'N'
                      ? 'bg-rose-600 text-white'
                      : 'text-rose-800 hover:bg-rose-50'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">dangerous</span>
                  Yasaklı (Kısıtlı)
                </button>
              </div>

              {/* Category Dropdown/Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-full whitespace-nowrap border transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#2d5a27] text-white border-[#2d5a27] font-semibold'
                        : 'bg-white text-[#42493e] border-[#c2c9bb]/70 hover:bg-[#e6e9e7]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Plant Cards Grid */}
          {filteredPlants.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#c2c9bb] p-6">
              <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">search_off</span>
              <h3 className="font-bold text-gray-700">Aramanızla Eşleşen Bitki Bulunamadı</h3>
              <p className="text-xs text-gray-500 mt-1">
                Farklı bir Türkçe isim, Latince cins/tür adı veya sıra no ile aramayı deneyebilirsiniz.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('ALL');
                  setSelectedCategory('Tümü');
                }}
                className="mt-3 px-4 py-1.5 bg-[#154212] text-white text-xs font-semibold rounded-lg"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredPlants.map((plant) => (
                <div
                  key={`${plant.siraNo}-${plant.latinName}`}
                  onClick={() => setSelectedPlant(plant)}
                  className={`bg-white rounded-xl border p-4 shadow-xs hover:shadow-md transition-all cursor-pointer relative ${
                    plant.status === 'P'
                      ? 'border-emerald-200/80 hover:border-emerald-400'
                      : 'border-rose-300 hover:border-rose-400 bg-rose-50/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                        Sıra #{plant.siraNo}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#ebf1e8] text-[#1b3d17] font-medium">
                        {plant.category}
                      </span>
                    </div>

                    {plant.status === 'P' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        <span className="material-symbols-outlined text-[14px]">check_circle</span>
                        YASAL (İZİNLİ)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
                        <span className="material-symbols-outlined text-[14px]">dangerous</span>
                        YASAKLI (KISITLI)
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-[#191c1b] text-base leading-snug">
                    {plant.turkishName}
                  </h3>

                  <div className="text-xs italic text-[#42493e] font-serif mt-0.5">
                    {plant.latinName}
                    {plant.synonyms && (
                      <span className="text-[11px] text-gray-500 not-italic block font-sans">
                        Sinonim: {plant.synonyms}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-gray-100 text-xs space-y-1.5">
                    <div className="flex items-start gap-1.5">
                      <span className="font-semibold text-gray-600 min-w-[100px]">Kullanılan Kısım:</span>
                      <span className="text-gray-900 font-medium">{plant.usedPart}</span>
                    </div>

                    {plant.conditions && (
                      <div className="flex items-start gap-1.5 text-emerald-900 bg-emerald-50/70 p-2 rounded-lg border border-emerald-100 mt-1">
                        <span className="material-symbols-outlined text-[15px] text-emerald-600 shrink-0 mt-0.5">
                          verified
                        </span>
                        <span className="text-[11px] leading-tight font-medium">{plant.conditions}</span>
                      </div>
                    )}

                    {/* Prominent Neden Yasaklandı? box for prohibited plants */}
                    {plant.status === 'N' && (
                      <div className="bg-rose-50 border border-rose-200/90 rounded-lg p-2.5 mt-1.5 text-rose-950">
                        <div className="flex items-center gap-1 font-bold text-xs text-rose-800 mb-0.5">
                          <span className="material-symbols-outlined text-[15px] text-rose-600">dangerous</span>
                          NEDEN YASAKLANDI?
                        </div>
                        <p className="text-[11px] leading-relaxed text-rose-900 font-medium">
                          {plant.banReason || plant.warnings || 'Toksik bileşikler ve insan sağlığına ciddi riskleri nedeniyle gıda ve takviye amaçlı kullanımı yasaklanmıştır.'}
                        </p>
                      </div>
                    )}

                    {plant.footnoteRefs && plant.footnoteRefs.length > 0 && (
                      <div className="flex items-center gap-1 mt-1 text-[11px] text-[#2d5a27] font-semibold">
                        <span className="material-symbols-outlined text-[14px]">note</span>
                        Bakanlık Dipnot Referansı: Dipnot ({plant.footnoteRefs.join(', ')})
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FOOTNOTES TAB */}
      {activeTab === 'footnotes' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-xs">
            <div className="font-bold text-sm mb-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-amber-600">info</span>
              Resmi Liste Açıklamaları ve Dipnotlar (Sayfa 58 - 59)
            </div>
            Bu notlar, T.C. Tarım ve Orman Bakanlığı Bitki Listesi’nde yer alan drog ve bitkilerin gıda mevzuatına göre hangi koşullarla kullanılabileceğini belirten bağlayıcı yasal kurallardır.
          </div>

          <div className="grid grid-cols-1 gap-3">
            {OFFICIAL_FOOTNOTES.map((fn) => (
              <div key={fn.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-[#154212] text-white flex items-center justify-center text-xs font-bold">
                    {fn.id}
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm">Dipnot ({fn.id}): {fn.title}</h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed pl-8">
                  {fn.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* GLOSSARY TAB */}
      {activeTab === 'glossary' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-blue-900 text-xs">
            <div className="font-bold text-sm mb-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-blue-600">school</span>
              Bitki Listesinde Kullanılan Terimler Kılavuzu (Sayfa 60 - 73)
            </div>
            Taksonomik sınıflandırma, kullanılan bitki kısımları (droglar) ve bitkisel preparat tanımları.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {OFFICIAL_TERMS.map((term, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-semibold">
                    {term.category}
                  </span>
                  {term.latinName && (
                    <span className="text-[11px] italic font-serif text-gray-500">
                      {term.latinName}
                    </span>
                  )}
                </div>
                <h4 className="font-bold text-gray-900 text-sm">
                  {term.turkishName} <span className="text-xs font-normal text-gray-500">({term.englishName})</span>
                </h4>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  {term.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Plant Detail Modal */}
      {selectedPlant && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedPlant(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 p-1"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-1 bg-gray-100 text-gray-800 text-xs font-bold rounded-lg">
                Resmi Liste Sıra #{selectedPlant.siraNo}
              </span>
              {selectedPlant.status === 'P' ? (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  YASAL (İZİNLİ)
                </span>
              ) : (
                <span className="px-3 py-1 bg-rose-100 text-rose-800 text-xs font-bold rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">dangerous</span>
                  YASAKLI (KISITLI)
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedPlant.turkishName}</h3>
            <p className="text-sm font-serif italic text-gray-600 mb-4">{selectedPlant.latinName}</p>

            <div className="space-y-3 text-xs bg-gray-50 p-4 rounded-xl border border-gray-200">
              <div>
                <span className="text-gray-500 block">İngilizce Adı / English Name:</span>
                <span className="font-semibold text-gray-900">{selectedPlant.englishName}</span>
              </div>

              <div>
                <span className="text-gray-500 block">Kullanılan Kısmı (Drog):</span>
                <span className="font-semibold text-gray-900">{selectedPlant.usedPart}</span>
              </div>

              <div>
                <span className="text-gray-500 block">Kategori:</span>
                <span className="font-semibold text-gray-900">{selectedPlant.category}</span>
              </div>

              {selectedPlant.synonyms && (
                <div>
                  <span className="text-gray-500 block">Bilimsel Sinonimleri:</span>
                  <span className="text-gray-700">{selectedPlant.synonyms}</span>
                </div>
              )}
            </div>

            {/* If prohibited, show rich "Neden Yasaklandı?" explanation */}
            {selectedPlant.status === 'N' && (
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-rose-50 to-red-50/70 border-2 border-rose-300 text-rose-950 shadow-xs">
                <div className="font-bold text-sm text-rose-800 flex items-center gap-1.5 mb-2">
                  <span className="material-symbols-outlined text-rose-600 text-[20px]">dangerous</span>
                  Bu Bitki Neden Yasaklandı? (Bakanlık ve Sağlık Gerekçesi)
                </div>
                <p className="text-xs leading-relaxed text-rose-900 font-medium">
                  {selectedPlant.banReason || selectedPlant.warnings || 'İnsan sağlığına yönelik toksikolojik riskler ve organ hasarı tehlikesi nedeniyle Bakanlığımızca gıda ve takviyede yasaklanmıştır.'}
                </p>
                {selectedPlant.warnings && selectedPlant.banReason && (
                  <div className="mt-2.5 pt-2 border-t border-rose-200/90 text-[11px] text-rose-800">
                    <span className="font-bold">Mevzuat Uyarısı:</span> {selectedPlant.warnings}
                  </div>
                )}
              </div>
            )}

            {/* If legal, show usage conditions */}
            {selectedPlant.status === 'P' && (
              <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                <div className="font-bold mb-1 flex items-center gap-1 text-emerald-800">
                  <span className="material-symbols-outlined text-emerald-600 text-[16px]">verified</span>
                  Yasal İzin ve Kullanım Kapsamı
                </div>
                <p className="leading-relaxed">
                  {selectedPlant.conditions || 'Bu bitki ve belirtilen kısımları, Türk Gıda Kodeksi mevzuatına uygun olarak gıda, çay, baharat veya gıda takviyesi üretiminde yasal olarak serbesttir.'}
                </p>
              </div>
            )}

            {selectedPlant.footnoteRefs && selectedPlant.footnoteRefs.length > 0 && (
              <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-1.5">
                <span className="material-symbols-outlined text-amber-700 text-[16px] shrink-0 mt-0.5">menu_book</span>
                <div>
                  <span className="font-bold">Bakanlık Dipnotu ({selectedPlant.footnoteRefs.join(', ')}):</span> Bu bitki için özel proses veya analiz şartları uygulanır. Ayrıntılar için "Bakanlık Dipnotları" sekmesine bakabilirsiniz.
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setSelectedPlant(null)}
                className="px-5 py-2 bg-[#154212] text-white font-semibold text-xs rounded-xl hover:bg-[#10330e] transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
