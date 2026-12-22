import React, { useState, useEffect } from 'react';
import { FieldProfile, SoilType } from '../types';
import { TURKEY_AGRICULTURAL_CITIES, findLocationInfo } from '../data/turkeyLocations';
import { requestDeviceGpsLocation } from '../utils/gpsService';

interface FieldSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentField: FieldProfile;
  onSaveField: (field: FieldProfile) => void;
}

export const FieldSetupModal: React.FC<FieldSetupModalProps> = ({
  isOpen,
  onClose,
  currentField,
  onSaveField,
}) => {
  const [selectedCityName, setSelectedCityName] = useState(currentField.city || 'Ankara');
  const [selectedDistrictName, setSelectedDistrictName] = useState(currentField.district || 'Polatlı');
  const [customCityMode, setCustomCityMode] = useState(false);
  const [customCity, setCustomCity] = useState('');
  const [customDistrict, setCustomDistrict] = useState('');

  const [altitude, setAltitude] = useState(currentField.altitude || 850);
  const [soilType, setSoilType] = useState<SoilType>(currentField.soilType || 'tinli');
  const [previousCrop, setPreviousCrop] = useState(currentField.previousCrop || 'Nadas');
  const [hasIrrigation, setHasIrrigation] = useState(currentField.hasIrrigation || false);
  const [isLocating, setIsLocating] = useState(false);
  const [gpsStatusMsg, setGpsStatusMsg] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat?: number; lon?: number }>({
    lat: currentField.latitude,
    lon: currentField.longitude,
  });

  // Available districts for chosen city
  const currentCityData = TURKEY_AGRICULTURAL_CITIES.find(
    (c) => c.name.toLowerCase() === selectedCityName.toLowerCase()
  );

  const availableDistricts = currentCityData ? currentCityData.districts : [];
  const currentDistrictData = availableDistricts.find(
    (d) => d.name.toLowerCase() === selectedDistrictName.toLowerCase()
  );

  // Auto-calibrate altitude & soil when city/district changes
  const handleCityChange = (cityName: string) => {
    if (cityName === '__custom__') {
      setCustomCityMode(true);
      return;
    }
    setCustomCityMode(false);
    setSelectedCityName(cityName);

    const city = TURKEY_AGRICULTURAL_CITIES.find((c) => c.name === cityName);
    if (city && city.districts.length > 0) {
      const firstDistrict = city.districts[0];
      setSelectedDistrictName(firstDistrict.name);
      setAltitude(firstDistrict.altitude);
      setSoilType(firstDistrict.typicalSoil);
    }
  };

  const handleDistrictChange = (districtName: string) => {
    setSelectedDistrictName(districtName);
    const district = availableDistricts.find((d) => d.name === districtName);
    if (district) {
      setAltitude(district.altitude);
      setSoilType(district.typicalSoil);
    }
  };

  useEffect(() => {
    if (isOpen) {
      const loc = findLocationInfo(currentField.city, currentField.district);
      if (loc) {
        setSelectedCityName(loc.city.name);
        setSelectedDistrictName(loc.district.name);
        setCustomCityMode(false);
      } else if (currentField.city) {
        setCustomCityMode(true);
        setCustomCity(currentField.city);
        setCustomDistrict(currentField.district);
      }
      setAltitude(currentField.altitude || 850);
      setSoilType(currentField.soilType || 'tinli');
      setPreviousCrop(currentField.previousCrop || 'Mısır');
      setHasIrrigation(currentField.hasIrrigation || false);
    }
  }, [isOpen, currentField]);

  if (!isOpen) return null;

  const handleGpsLocate = async () => {
    setIsLocating(true);
    setGpsStatusMsg('GPS uyduları taranıyor, koordinatlar alınıyor...');
    try {
      const res = await requestDeviceGpsLocation();
      setSelectedCityName(res.city);
      setSelectedDistrictName(res.district);
      setAltitude(res.altitude);
      setSoilType(res.soilType);
      setCoords({ lat: res.latitude, lon: res.longitude });
      setCustomCityMode(false);
      setGpsStatusMsg(`✓ GPS Konumunuz Belirlendi: ${res.city}, ${res.district} (${res.altitude} m)`);
      setTimeout(() => setGpsStatusMsg(null), 6000);
    } catch (err: any) {
      alert(err.message || 'GPS konumuna erişilemedi. Lütfen izinleri kontrol edip tekrar deneyin.');
      setGpsStatusMsg(null);
    } finally {
      setIsLocating(false);
    }
  };

  const handleApplyPreset = (preset: {
    city: string;
    district: string;
    altitude: number;
    soilType: SoilType;
    previousCrop: string;
    hasIrrigation: boolean;
  }) => {
    setSelectedCityName(preset.city);
    setSelectedDistrictName(preset.district);
    setCustomCityMode(false);
    setAltitude(preset.altitude);
    setSoilType(preset.soilType);
    setPreviousCrop(preset.previousCrop);
    setHasIrrigation(preset.hasIrrigation);
    setGpsStatusMsg(null);
  };

  const handleSave = () => {
    const finalCity = customCityMode ? (customCity.trim() || 'Özel Konum') : selectedCityName;
    const finalDistrict = customCityMode ? (customDistrict.trim() || 'Mevki') : selectedDistrictName;

    const updated: FieldProfile = {
      ...currentField,
      city: finalCity,
      district: finalDistrict,
      altitude,
      soilType,
      previousCrop,
      hasIrrigation,
      soilMoisture: soilType === 'tinli' ? 38 : soilType === 'killi' ? 44 : 26,
      temperature: altitude > 1000 ? 21 : 25,
      latitude: coords.lat,
      longitude: coords.lon,
      isDefined: true,
    };
    onSaveField(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center border-b border-[#eceeec] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#bcf0ae] flex items-center justify-center text-[#154212]">
              <span className="material-symbols-outlined text-[22px]">add_location_alt</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#191c1b]">Tarla & Konum Tanımla</h3>
              <p className="text-xs text-[#72796e]">İl ve ilçe seçerek toprak/iklim değerlerini eşleyin</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#72796e] hover:bg-[#eceeec] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Dedicated GPS Auto-Detect Banner */}
        <div className="mb-4 bg-[#eef7ec] border border-[#bcf0ae] rounded-2xl p-3.5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#154212] flex items-center justify-center text-[#bcf0ae] shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  {isLocating ? 'explore' : 'my_location'}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-[#154212]">
                  {isLocating ? 'GPS Konumu Taranıyor...' : 'GPS İle Tarlamı Otomatik Bul'}
                </p>
                <p className="text-[11px] text-[#42493e]">
                  {gpsStatusMsg || 'Cihazınızın uydusundan il, ilçe, gerçek rakım ve toprak türünü otomatik belirler.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={isLocating}
              onClick={handleGpsLocate}
              className="w-full sm:w-auto px-4 py-2.5 bg-[#154212] hover:bg-[#205b1c] active:scale-95 text-[#bcf0ae] text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-60 shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isLocating ? 'sync' : 'near_me'}
              </span>
              <span>{isLocating ? 'Taranıyor...' : 'GPS Konumumu Al'}</span>
            </button>
          </div>
          {coords.lat && coords.lon && (
            <div className="mt-2 pt-2 border-t border-[#bcf0ae]/60 flex items-center gap-2 text-[10px] text-[#2d5a27]">
              <span className="material-symbols-outlined text-[12px]">pin_drop</span>
              <span>Koordinat: {coords.lat.toFixed(4)}° K, {coords.lon.toFixed(4)}° D</span>
            </div>
          )}
        </div>

        {/* Quick Presets */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-[#72796e] uppercase tracking-wider mb-2">
            Örnek Tarımsal Havzalar
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                handleApplyPreset({
                  city: 'Ankara',
                  district: 'Polatlı',
                  altitude: 850,
                  soilType: 'killi',
                  previousCrop: 'Nadas',
                  hasIrrigation: false,
                })
              }
              className="p-2.5 bg-[#f2f4f2] hover:bg-[#bcf0ae]/40 text-left rounded-xl border border-[#c2c9bb]/40 text-xs text-[#191c1b] transition-all cursor-pointer"
            >
              <span className="font-bold text-[#154212] block">Ankara / Polatlı Kıraç</span>
              850m • Killi • Nadas Sonrası (Kuru Tarım)
            </button>

            <button
              type="button"
              onClick={() =>
                handleApplyPreset({
                  city: 'Tekirdağ',
                  district: 'Hayrabolu',
                  altitude: 110,
                  soilType: 'tinli',
                  previousCrop: 'Ayçiçeği',
                  hasIrrigation: false,
                })
              }
              className="p-2.5 bg-[#f2f4f2] hover:bg-[#bcf0ae]/40 text-left rounded-xl border border-[#c2c9bb]/40 text-xs text-[#191c1b] transition-all cursor-pointer"
            >
              <span className="font-bold text-[#154212] block">Tekirdağ / Hayrabolu</span>
              110m • Tınlı • Ayçiçeği Münavebesi
            </button>

            <button
              type="button"
              onClick={() =>
                handleApplyPreset({
                  city: 'Adana',
                  district: 'Ceyhan',
                  altitude: 32,
                  soilType: 'killi',
                  previousCrop: 'Mısır',
                  hasIrrigation: true,
                })
              }
              className="p-2.5 bg-[#f2f4f2] hover:bg-[#bcf0ae]/40 text-left rounded-xl border border-[#c2c9bb]/40 text-xs text-[#191c1b] transition-all cursor-pointer"
            >
              <span className="font-bold text-[#154212] block">Adana / Ceyhan Ovası</span>
              32m • Alüvyon/Killi • Sulu Tarım
            </button>

            <button
              type="button"
              onClick={() =>
                handleApplyPreset({
                  city: 'Şanlıurfa',
                  district: 'Harran',
                  altitude: 375,
                  soilType: 'killi',
                  previousCrop: 'Pamuk',
                  hasIrrigation: true,
                })
              }
              className="p-2.5 bg-[#f2f4f2] hover:bg-[#bcf0ae]/40 text-left rounded-xl border border-[#c2c9bb]/40 text-xs text-[#191c1b] transition-all cursor-pointer"
            >
              <span className="font-bold text-[#154212] block">Şanlıurfa / Harran Ovası</span>
              375m • Killi • Sulu Pamuk-Buğday
            </button>
          </div>
        </div>

        {/* Form Inputs */}
        <div className="space-y-4">
          {/* City and District Selection */}
          {!customCityMode ? (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-3">
                {/* Province Dropdown */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-[#42493e]">Şehir / İl Seçin</label>
                    <button
                      type="button"
                      onClick={() => setCustomCityMode(true)}
                      className="text-[10px] text-[#154212] font-semibold hover:underline"
                    >
                      Elle Yaz
                    </button>
                  </div>
                  <div className="relative">
                    <select
                      value={selectedCityName}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="w-full bg-[#f8faf8] border border-[#c2c9bb] rounded-xl px-3 py-2 text-sm text-[#191c1b] font-medium focus:outline-none focus:ring-2 focus:ring-[#154212] appearance-none pr-8 cursor-pointer"
                    >
                      {TURKEY_AGRICULTURAL_CITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name} ({c.region})
                        </option>
                      ))}
                      <option value="__custom__">+ Başka İl Gir...</option>
                    </select>
                    <span className="material-symbols-outlined text-[18px] text-[#72796e] absolute right-2.5 top-2.5 pointer-events-none">
                      arrow_drop_down
                    </span>
                  </div>
                </div>

                {/* District Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-[#42493e] mb-1">İlçe Seçin</label>
                  <div className="relative">
                    <select
                      value={selectedDistrictName}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="w-full bg-[#f8faf8] border border-[#c2c9bb] rounded-xl px-3 py-2 text-sm text-[#191c1b] font-medium focus:outline-none focus:ring-2 focus:ring-[#154212] appearance-none pr-8 cursor-pointer"
                    >
                      {availableDistricts.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name} ({d.altitude}m)
                        </option>
                      ))}
                    </select>
                    <span className="material-symbols-outlined text-[18px] text-[#72796e] absolute right-2.5 top-2.5 pointer-events-none">
                      arrow_drop_down
                    </span>
                  </div>
                </div>
              </div>

              {/* District Agronomic Info Card */}
              {currentDistrictData && (
                <div className="bg-[#bcf0ae]/25 border border-[#2d5a27]/25 rounded-xl p-2.5 flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#154212] text-[18px] shrink-0 mt-0.5">
                    info
                  </span>
                  <div className="text-[11px] text-[#23501e] leading-snug">
                    <strong>{selectedCityName} / {selectedDistrictName}</strong>: Ortalama {currentDistrictData.altitude}m rakım, {currentDistrictData.typicalSoil.toUpperCase()} toprak. {currentDistrictData.climateNote}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Custom City & District Freeform Mode */
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#154212]">Özel Konum Girişi</span>
                <button
                  type="button"
                  onClick={() => setCustomCityMode(false)}
                  className="text-xs text-[#154212] font-semibold hover:underline flex items-center gap-0.5"
                >
                  <span className="material-symbols-outlined text-[14px]">list</span>
                  Listeden İl Seç
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#42493e] mb-1">İl Adı</label>
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    placeholder="Örn. Çorum"
                    className="w-full bg-[#f8faf8] border border-[#c2c9bb] rounded-xl px-3 py-2 text-sm text-[#191c1b] focus:outline-none focus:ring-2 focus:ring-[#154212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#42493e] mb-1">İlçe / Köy</label>
                  <input
                    type="text"
                    value={customDistrict}
                    onChange={(e) => setCustomDistrict(e.target.value)}
                    placeholder="Örn. Alaca"
                    className="w-full bg-[#f8faf8] border border-[#c2c9bb] rounded-xl px-3 py-2 text-sm text-[#191c1b] focus:outline-none focus:ring-2 focus:ring-[#154212]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Altitude */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-[#42493e]">
                Rakım (Denizden Yükseklik): <span className="font-bold text-[#154212]">{altitude} m</span>
              </label>
              <button
                type="button"
                onClick={handleGpsLocate}
                className="text-[11px] font-semibold text-[#154212] flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">my_location</span>
                {isLocating ? 'Alınıyor...' : 'GPS Konumu Al'}
              </button>
            </div>
            <input
              type="range"
              min={10}
              max={2200}
              step={10}
              value={altitude}
              onChange={(e) => setAltitude(Number(e.target.value))}
              className="w-full accent-[#154212] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#72796e] mt-1">
              <span>Ova (100m)</span>
              <span>Geçit (850m)</span>
              <span>Yayla (1800m+)</span>
            </div>
          </div>

          {/* Soil Type */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-[#42493e]">Toprak Tipi</label>
              <span className="text-[10px] text-[#72796e]">Bölgeye göre otomatik önerildi</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'tinli', label: 'Tınlı (Dengeli)' },
                { key: 'killi', label: 'Killi (Ağır)' },
                { key: 'kumlu', label: 'Kumlu (Hafif)' },
                { key: 'kirecli', label: 'Kireçli' },
                { key: 'humuslu', label: 'Humuslu (Zengin)' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSoilType(item.key as SoilType)}
                  className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    soilType === item.key
                      ? 'bg-[#154212] text-white border-[#154212] shadow-xs font-bold'
                      : 'bg-[#f8faf8] text-[#42493e] border-[#c2c9bb] hover:bg-[#eceeec]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Previous Crop */}
          <div>
            <label className="block text-xs font-semibold text-[#42493e] mb-1">
              Geçen Sezon Ekilen Ürün (Münavebe / Ön Bitki)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['Mısır', 'Buğday', 'Nadas', 'Ayçiçeği'].map((crop) => (
                <button
                  key={crop}
                  type="button"
                  onClick={() => setPreviousCrop(crop)}
                  className={`py-2 px-1 rounded-xl text-xs font-medium border transition-all cursor-pointer text-center ${
                    previousCrop === crop
                      ? 'bg-[#2d5a27] text-white border-[#2d5a27] font-bold'
                      : 'bg-[#f8faf8] text-[#42493e] border-[#c2c9bb] hover:bg-[#eceeec]'
                  }`}
                >
                  {crop}
                </button>
              ))}
            </div>
          </div>

          {/* Irrigation Capability */}
          <div className="flex items-center justify-between p-3 bg-[#f2f4f2] rounded-xl border border-[#c2c9bb]/40">
            <div>
              <p className="text-xs font-bold text-[#191c1b]">Sulama İmkânı Var mı?</p>
              <p className="text-[11px] text-[#72796e]">Kuyu, kanal veya damlama sulama</p>
            </div>
            <button
              type="button"
              onClick={() => setHasIrrigation(!hasIrrigation)}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                hasIrrigation ? 'bg-[#154212]' : 'bg-[#c2c9bb]'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  hasIrrigation ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-3 border-t border-[#eceeec] flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-[#c2c9bb] text-xs font-semibold text-[#42493e] hover:bg-[#eceeec] transition-colors cursor-pointer"
          >
            İptal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl bg-[#154212] hover:bg-[#2d5a27] text-white text-xs font-semibold shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Kaydet & Tohumları Getir
          </button>
        </div>
      </div>
    </div>
  );
};

