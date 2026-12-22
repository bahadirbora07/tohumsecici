import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FieldProfile } from '../types';
import { TURKEY_AGRICULTURAL_CITIES, findLocationInfo } from '../data/turkeyLocations';
import { processUserChatMessage } from '../utils/agriculturalAssistant';
import { requestDeviceGpsLocation } from '../utils/gpsService';

interface ChatScreenProps {
  field: FieldProfile;
  onGoToRecommendations: () => void;
  onGoHome: () => void;
  onUpdateFieldFromChat: (updates: Partial<FieldProfile>) => void;
  onOpenSoilReportModal: () => void;
}

// Formats AI messages with bold and bullet highlights
function renderFormattedMessage(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-sm md:text-[15px] leading-relaxed">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={lineIdx} className="h-1" />;
        }

        const isBullet = trimmed.startsWith('•') || trimmed.startsWith('- ') || trimmed.startsWith('* ');
        const cleanContent = isBullet ? trimmed.replace(/^[•\-*]\s*/, '') : trimmed;

        const parts = cleanContent.split(/(\*\*[^*]+\*\*)/g);
        const renderedParts = parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="font-bold text-[#154212]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={partIdx}>{part}</span>;
        });

        if (isBullet) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-1">
              <span className="text-[#154212] font-bold mt-0.5">•</span>
              <span className="flex-1">{renderedParts}</span>
            </div>
          );
        }

        return <p key={lineIdx}>{renderedParts}</p>;
      })}
    </div>
  );
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  field,
  onGoToRecommendations,
  onGoHome,
  onUpdateFieldFromChat,
  onOpenSoilReportModal,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: 'Merhaba çiftçi dostum iyi günler dilerim. 🌾 Ben senin akıllı tohum ve tarla danışmanınım. Toprağına en çok yakışacak, az masrafla yüksek verim getirecek tohumu birlikte seçelim. Halin hatırın nasıl, tarlan hangi il ve ilçemizde?',
      timestamp: '10:00',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isGpsLocating, setIsGpsLocating] = useState(false);
  const [quickReplies, setQuickReplies] = useState<string[]>([
    '🌾 Merhaba, kolay gelsin!',
    '📍 GPS ile tarlamı belirle',
    '💧 Kuraklığa dayanıklı tohumlar',
    '🌱 Tınlı toprak için ne ekmeliyim?',
    '🏔️ Yüksek rakım buğdayı',
  ]);

  // Location selector sheet state inside chat
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [pickerCity, setPickerCity] = useState(field.city || 'Ankara');
  const [pickerDistrict, setPickerDistrict] = useState(field.district || 'Polatlı');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // City & District options for inline selector
  const cityData = TURKEY_AGRICULTURAL_CITIES.find(
    (c) => c.name.toLowerCase() === pickerCity.toLowerCase()
  );
  const districtList = cityData ? cityData.districts : [];

  const handleCityPick = (newCity: string) => {
    setPickerCity(newCity);
    const found = TURKEY_AGRICULTURAL_CITIES.find((c) => c.name === newCity);
    if (found && found.districts.length > 0) {
      setPickerDistrict(found.districts[0].name);
    }
  };

  const handleGpsInChat = async () => {
    setIsGpsLocating(true);
    try {
      const res = await requestDeviceGpsLocation();
      const updates: Partial<FieldProfile> = {
        city: res.city,
        district: res.district,
        altitude: res.altitude,
        soilType: res.soilType,
        soilPh: res.soilPh,
        soilMoisture: res.soilMoisture,
        temperature: res.temperature,
        latitude: res.latitude,
        longitude: res.longitude,
        isDefined: true,
      };
      onUpdateFieldFromChat(updates);
      setPickerCity(res.city);
      setPickerDistrict(res.district);
      setShowLocationPicker(false);
      handleSend(
        `Tarlamın GPS konumunu aldım: ${res.city} / ${res.district} (${res.altitude}m rakım, koordinatlar: ${res.latitude.toFixed(4)}, ${res.longitude.toFixed(4)}). Buradaki toprak ve iklime göre bana en uygun tohumları önerir misin?`
      );
    } catch (err: any) {
      alert(err.message || 'GPS konumu alınamadı. Lütfen cihaz konum iznini kontrol edin.');
    } finally {
      setIsGpsLocating(false);
    }
  };

  const handleApplyLocation = () => {
    const loc = findLocationInfo(pickerCity, pickerDistrict);
    if (loc) {
      const updates: Partial<FieldProfile> = {
        city: loc.city.name,
        district: loc.district.name,
        altitude: loc.district.altitude,
        soilType: loc.district.typicalSoil,
        temperature: loc.district.temperatureAvg,
        soilMoisture: loc.district.soilMoistureAvg,
        isDefined: true,
      };
      onUpdateFieldFromChat(updates);
    }

    setShowLocationPicker(false);

    // Send as user prompt so AI replies with emotion and local knowledge
    handleSend(`Tarlam ${pickerCity} / ${pickerDistrict} bölgesindedir, toprağı ve rakımı buna göre ayarla.`);
  };

  const handleSend = async (overrideText?: string) => {
    const textToSend = (overrideText || inputVal).trim();
    if (!textToSend) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!overrideText) setInputVal('');
    setIsTyping(true);

    try {
      // Build conversation history payload for Gemini context
      const historyPayload = newMessages.slice(-8).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload,
          field,
        }),
      });

      if (!res.ok) {
        throw new Error(`API hatası: ${res.status}`);
      }

      const data = await res.json();

      if (data.fieldUpdates) {
        onUpdateFieldFromChat(data.fieldUpdates);
      }

      if (data.suggestedQuickReplies && data.suggestedQuickReplies.length > 0) {
        setQuickReplies(data.suggestedQuickReplies);
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'Kıymetli çiftçi dostum, sorunuzu aldım.',
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        actionButton: data.fieldUpdates
          ? { label: 'Tarlanın Tohum Önerilerini İncele', action: 'view_analysis' }
          : undefined,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (_err) {
      // Seamless local agronomist fallback
      const response = processUserChatMessage(textToSend, field);

      if (response.fieldUpdates) {
        onUpdateFieldFromChat(response.fieldUpdates);
      }

      if (response.suggestedQuickReplies && response.suggestedQuickReplies.length > 0) {
        setQuickReplies(response.suggestedQuickReplies);
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: response.text,
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        hasChecklist: response.hasChecklist,
        actionButton: response.actionButton,
      };

      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleActionClick = (action: string) => {
    if (action === 'view_analysis') {
      onGoToRecommendations();
    }
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-[#f8faf8]">
      {/* TopAppBar for Chat */}
      <header className="w-full top-0 sticky bg-white/95 backdrop-blur-md z-40 border-b border-[#c2c9bb]/30 shadow-xs">
        <div className="flex justify-between items-center px-4 py-2.5 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={onGoHome}
              className="p-1 -ml-1 text-[#191c1b] hover:bg-[#eceeec] rounded-full transition-colors active:scale-95 cursor-pointer"
              aria-label="Ana Sayfaya Dön"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#154212] flex items-center justify-center text-white shadow-xs">
                <span className="material-symbols-outlined text-[18px]">psychology</span>
              </div>
              <div>
                <h1 className="text-[16px] font-bold text-[#154212] leading-tight">
                  Çiftçi Dostu Ziraat Asistanı
                </h1>
                <p className="text-[11px] text-[#42493e] flex items-center gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Gemini Ziraat Zekası • Canlı Danışman
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="px-2.5 py-1.5 bg-[#bcf0ae]/30 hover:bg-[#bcf0ae]/60 text-[#154212] rounded-xl text-xs font-semibold flex items-center gap-1 transition-all border border-[#154212]/20 cursor-pointer"
              title="İl ve İlçe Seç"
            >
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              <span className="hidden sm:inline">İl / İlçe Seç</span>
            </button>

            <button
              onClick={onOpenSoilReportModal}
              className="px-2.5 py-1.5 bg-[#f2f4f2] text-[#154212] hover:bg-[#e6e9e7] rounded-xl text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
              title="Rapor Yükle"
            >
              <span className="material-symbols-outlined text-[16px]">upload_file</span>
              <span className="hidden sm:inline">Rapor</span>
            </button>

            <button
              onClick={() => {
                setMessages([
                  {
                    id: 'msg-reset',
                    sender: 'assistant',
                    text: 'Sohbetimiz yenilendi kıymetli çiftçi dostum. Aklındaki soruyu veya tarlanın yeni durumunu dilediğin gibi sorabilirsin, dinliyorum.',
                    timestamp: 'Şimdi',
                  },
                ]);
              }}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#eceeec] text-[#42493e] transition-colors cursor-pointer"
              title="Sohbeti Sıfırla"
            >
              <span className="material-symbols-outlined text-[20px]">refresh</span>
            </button>
          </div>
        </div>

        {/* Current Field Context Sub-strip */}
        <div className="bg-[#f2f4f2] border-t border-[#c2c9bb]/25 px-4 py-1.5 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#42493e] truncate">
            <span className="material-symbols-outlined text-[15px] text-[#154212] shrink-0">
              pin_drop
            </span>
            {field.isDefined && field.city ? (
              <>
                <span className="font-semibold text-[#154212]">
                  {field.city} / {field.district}
                </span>
                <span className="text-[#72796e]">• {field.altitude}m rakım</span>
                <span className="text-[#72796e] hidden xs:inline">• {field.soilType.toUpperCase()} toprak</span>
              </>
            ) : (
              <span className="text-[#72796e] italic">
                Tarla konumu seçilmedi (GPS veya Değiştir'e dokunun)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleGpsInChat}
              disabled={isGpsLocating}
              className="text-[11px] font-bold text-[#154212] hover:underline shrink-0 flex items-center gap-0.5 cursor-pointer disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[13px]">my_location</span>
              <span>{isGpsLocating ? 'Alınıyor...' : 'GPS'}</span>
            </button>
            <button
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="text-[11px] font-bold text-[#154212] hover:underline shrink-0 ml-1 cursor-pointer"
            >
              {showLocationPicker ? 'Kapat' : 'Değiştir'}
            </button>
          </div>
        </div>

        {/* Quick Inline Location Selector Drawer */}
        {showLocationPicker && (
          <div className="bg-white border-b border-[#c2c9bb]/40 p-3 shadow-md animate-in slide-in-from-top-2 duration-150">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#154212] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">my_location</span>
                  Tarlanızın İl ve İlçesini Seçin
                </span>
                <span className="text-[11px] text-[#72796e]">
                  Seçtiğinizde rakım ve toprak otomatik uyarlanır
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                {/* City select */}
                <div>
                  <label className="block text-[10px] font-semibold text-[#42493e] uppercase mb-0.5">
                    İl / Şehir
                  </label>
                  <select
                    value={pickerCity}
                    onChange={(e) => handleCityPick(e.target.value)}
                    className="w-full bg-[#f8faf8] border border-[#c2c9bb] rounded-xl px-2.5 py-1.5 text-xs text-[#191c1b] font-medium focus:outline-none focus:ring-2 focus:ring-[#154212] cursor-pointer"
                  >
                    {TURKEY_AGRICULTURAL_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.region})
                      </option>
                    ))}
                  </select>
                </div>

                {/* District select */}
                <div>
                  <label className="block text-[10px] font-semibold text-[#42493e] uppercase mb-0.5">
                    İlçe
                  </label>
                  <select
                    value={pickerDistrict}
                    onChange={(e) => setPickerDistrict(e.target.value)}
                    className="w-full bg-[#f8faf8] border border-[#c2c9bb] rounded-xl px-2.5 py-1.5 text-xs text-[#191c1b] font-medium focus:outline-none focus:ring-2 focus:ring-[#154212] cursor-pointer"
                  >
                    {districtList.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name} ({d.altitude}m • {d.typicalSoil})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-between items-center gap-2">
                <button
                  type="button"
                  disabled={isGpsLocating}
                  onClick={handleGpsInChat}
                  className="px-3 py-1.5 rounded-xl bg-[#eef7ec] text-[#154212] border border-[#bcf0ae] text-xs font-bold hover:bg-[#bcf0ae]/50 transition-colors cursor-pointer flex items-center gap-1 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {isGpsLocating ? 'sync' : 'my_location'}
                  </span>
                  <span>{isGpsLocating ? 'GPS Alınıyor...' : 'GPS İle Tarlayı Bul'}</span>
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowLocationPicker(false)}
                    className="px-3 py-1.5 rounded-xl border border-[#c2c9bb] text-xs font-semibold text-[#42493e] hover:bg-[#eceeec] transition-colors cursor-pointer"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyLocation}
                    className="px-4 py-1.5 rounded-xl bg-[#154212] hover:bg-[#2d5a27] text-white text-xs font-semibold shadow-xs flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]">check</span>
                    Seçimi Tarlaya Uygula & Sor
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Messages Scroll Area */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 pt-4 pb-44 overflow-y-auto">
        <div className="space-y-4 flex flex-col">
          {messages.map((msg) => {
            const isAi = msg.sender === 'assistant';

            if (isAi) {
              return (
                <div
                  key={msg.id}
                  className="flex flex-col items-start max-w-[94%] sm:max-w-[88%] animate-in fade-in duration-200"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-7 h-7 rounded-full bg-[#154212] flex items-center justify-center shadow-xs">
                      <span className="material-symbols-outlined text-white text-[16px] fill">
                        psychology
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#154212]">
                      Ziraat Asistanı
                    </span>
                    <span className="text-[10px] text-[#72796e] ml-1">{msg.timestamp}</span>
                  </div>

                  <div className="bg-[#e6e9e7] rounded-2xl rounded-bl-sm p-4 text-[#191c1b] shadow-xs border border-[#c2c9bb]/30">
                    {renderFormattedMessage(msg.text)}

                    {msg.hasChecklist && (
                      <div className="mt-3 space-y-1.5 bg-[#f8faf8]/80 p-3 rounded-xl border border-[#c2c9bb]/40">
                        <p className="text-xs font-bold text-[#154212]">
                          Tarlana en uygun tohumu bulmak için şu detayları konuşabiliriz:
                        </p>
                        <ul className="space-y-1 mt-1 text-xs text-[#191c1b]">
                          <li className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[16px] text-[#154212] fill">
                              check_circle
                            </span>
                            <span>İl ve ilçe konumunuz (veya rakımınız)</span>
                          </li>
                          <li className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[16px] text-[#154212] fill">
                              check_circle
                            </span>
                            <span>Toprağınızın yapısı (Killi, tınlı, kumlu)</span>
                          </li>
                          <li className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[16px] text-[#154212] fill">
                              check_circle
                            </span>
                            <span>Sulama imkanınız ve önceki sezon hasadı</span>
                          </li>
                        </ul>
                      </div>
                    )}

                    {msg.actionButton && (
                      <div className="mt-3 pt-2 border-t border-[#c2c9bb]/30">
                        <button
                          onClick={() => handleActionClick(msg.actionButton!.action)}
                          className="w-full bg-[#154212] hover:bg-[#2d5a27] text-white py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">dataset</span>
                          <span>{msg.actionButton.label}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            // User Message
            return (
              <div
                key={msg.id}
                className="flex flex-col items-end self-end max-w-[90%] sm:max-w-[85%] animate-in fade-in duration-200"
              >
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-xs font-semibold text-[#42493e]">Siz</span>
                  <span className="text-[10px] text-[#72796e] ml-1">{msg.timestamp}</span>
                </div>
                <div className="bg-[#154212] text-white rounded-2xl rounded-br-sm p-3.5 shadow-xs">
                  <p className="text-sm md:text-base leading-relaxed">{msg.text}</p>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-[#72796e] p-2 bg-[#eceeec]/60 rounded-xl w-fit animate-pulse">
              <span className="material-symbols-outlined text-[18px] text-[#154212]">psychology</span>
              <span>Asistan düşünüyor ve yanıt yazıyor...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Dynamic Suggestion Quick Chips */}
        <div className="mt-6 pt-2">
          <p className="text-[11px] font-semibold text-[#72796e] uppercase tracking-wider mb-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-[#154212]">tips_and_updates</span>
            Hızlı Öneriler & Sorular
          </p>
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((chip, idx) => (
              <button
                key={idx}
                disabled={isGpsLocating}
                onClick={() => (chip.includes('GPS') ? handleGpsInChat() : handleSend(chip))}
                className="bg-white border border-[#c2c9bb] px-3 py-1.5 rounded-full text-xs font-medium text-[#42493e] hover:bg-[#bcf0ae]/40 hover:border-[#154212] transition-all active:scale-95 shadow-xs cursor-pointer text-left flex items-center gap-1"
              >
                {chip.includes('GPS') && isGpsLocating ? (
                  <span className="material-symbols-outlined text-[14px] animate-spin text-[#154212]">
                    sync
                  </span>
                ) : null}
                <span>{chip}</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Fixed Chat Input Field (Positioned above bottom navbar) */}
      <div className="fixed bottom-16 left-0 w-full px-4 z-40 pointer-events-none">
        <div className="max-w-2xl mx-auto w-full pointer-events-auto">
          <div className="bg-white border border-[#c2c9bb] rounded-2xl shadow-lg p-1.5 flex items-center gap-1 focus-within:ring-2 focus-within:ring-[#154212] transition-all">
            <button
              onClick={handleGpsInChat}
              disabled={isGpsLocating}
              className="p-2 text-[#154212] hover:bg-[#bcf0ae]/30 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
              title="GPS Konumumu Tara ve Tarlamı Belirle"
            >
              <span className="material-symbols-outlined text-[22px]">
                {isGpsLocating ? 'sync' : 'my_location'}
              </span>
            </button>

            <button
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="p-2 text-[#42493e] hover:bg-[#eceeec] rounded-xl transition-colors cursor-pointer"
              title="İl / İlçe Listeden Seç"
            >
              <span className="material-symbols-outlined text-[22px]">tune</span>
            </button>

            <button
              onClick={onOpenSoilReportModal}
              className="p-2 text-[#42493e] hover:bg-[#eceeec] rounded-xl transition-colors cursor-pointer"
              title="Toprak Raporu veya Belge Ekle"
            >
              <span className="material-symbols-outlined text-[22px]">attach_file</span>
            </button>

            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              placeholder="Sorunuzu yazın, selam verin veya il/ilçe belirtin..."
              className="flex-grow bg-transparent border-none focus:outline-none text-sm md:text-base py-2 px-1 text-[#191c1b] placeholder:text-[#72796e]/60"
            />

            <button
              onClick={() => handleSend()}
              disabled={!inputVal.trim()}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                inputVal.trim()
                  ? 'bg-[#154212] text-white hover:bg-[#2d5a27] active:scale-90 shadow-sm'
                  : 'bg-[#eceeec] text-[#c2c9bb]'
              }`}
              aria-label="Gönder"
            >
              <span className="material-symbols-outlined text-[20px] fill">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
