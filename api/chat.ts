import { GoogleGenAI } from '@google/genai';
import { detectLocationFromText } from '../src/data/turkeyLocations';
import { processUserChatMessage } from '../src/utils/agriculturalAssistant';

const AGRONOMIST_SYSTEM_PROMPT = `Sen Türkiye'nin yetkin, sahadan yetişmiş, samimi ve saygılı bir ziraat mühendisi ve çiftçi dostu danışmanısın.

ÇİFTÇİYE YAKLAŞIM:
- Saygılı, sıcak ve güven verici bir Türkçe kullan. Gereksiz klişelerden kaçın.
- Bilgiyi sade, uygulanabilir ve anlaşılır biçimde aktar.
- Türkiye'nin bölgesel iklim, rakım ve toprak farklılıklarını dikkate al.
- Tohum çeşidi, ekim zamanı, ekim derinliği, gübreleme, sulama ve hastalıklar hakkında kesin olmayan konularda belirsizliği açıkça belirt.
- Etiket ve resmi tarımsal tavsiyelere aykırı doz veya ilaçlama önerme. Gerekli olduğunda yerel ziraat mühendisine ve resmi kaynaklara yönlendir.
- Kullanıcı yalnızca selam verirse kısa ve samimi karşılık ver.
- Yanıtları Türkçe, anlaşılır, kısa paragraflar ve maddeler halinde yaz.`;

function send(res: any, status: number, body: unknown) {
  return res.status(status).json(body);
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Yalnızca POST isteği desteklenir.' });
  }

  const { message, history = [], field } = req.body || {};
  if (typeof message !== 'string' || !message.trim()) {
    return send(res, 400, { error: 'Mesaj zorunludur.' });
  }

  let detectedLocation: any = null;
  let fieldUpdates: any = null;

  try {
    detectedLocation = detectLocationFromText(message);
    if (detectedLocation?.districtData) {
      fieldUpdates = {
        city: detectedLocation.city,
        district: detectedLocation.district,
        altitude: detectedLocation.districtData.altitude,
        soilType: detectedLocation.districtData.typicalSoil,
        temperature: detectedLocation.districtData.temperatureAvg,
        soilMoisture: detectedLocation.districtData.soilMoistureAvg,
        isDefined: true,
      };
    }

    let fieldContext = 'Mevcut Tarla Bilgisi: Henüz tanımlanmadı veya genel Türkiye tarım arazisi.';
    if (field && (field.city || field.altitude)) {
      fieldContext = `Mevcut Tarla Profili:\n- Konum: ${field.city || 'Bilinmiyor'} / ${field.district || 'Bilinmiyor'}\n- Rakım: ${field.altitude || 850} metre\n- Toprak Türü: ${field.soilType || 'bilinmiyor'} ${field.soilPh ? `(pH: ${field.soilPh})` : ''}\n- Sulama: ${field.hasIrrigation ? 'Sulu tarım' : 'Kıraç tarım'}\n- Önceki Ürün: ${field.previousCrop || 'Belirtilmedi'}\n- Alan: ${field.areaDekar || 50} dekar`;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return send(res, 503, { error: 'GEMINI_API_KEY Vercel ortam değişkenlerinde tanımlı değil.', success: false, provider: 'unavailable' });
    }
    {
      const ai = new GoogleGenAI({ apiKey });
      const safeHistory = Array.isArray(history) ? history.slice(-8) : [];
      const contents = safeHistory
        .filter((turn: any) => turn && typeof turn.text === 'string' && (turn.sender === 'assistant' || turn.sender === 'user'))
        .map((turn: any) => ({
          role: turn.sender === 'assistant' ? 'model' : 'user',
          parts: [{ text: turn.text.slice(0, 5000) }],
        }));
      contents.push({
        role: 'user',
        parts: [{ text: `[Tarla bilgisi]\n${fieldContext}\n\nÇiftçinin mesajı: ${message.slice(0, 5000)}` }],
      });

      let response: any = null;
      let lastModelError: unknown = null;
      for (const model of ['gemini-3.8-flash', 'gemini-3.5-flash-lite']) {
        try {
          response = await ai.models.generateContent({
            model,
            contents,
            config: { systemInstruction: AGRONOMIST_SYSTEM_PROMPT, temperature: 0.7 },
          });
          if (response.text?.trim()) break;
        } catch (modelError) {
          lastModelError = modelError;
        }
      }
      if (!response?.text?.trim() && lastModelError) throw lastModelError;

      const reply = response.text?.trim();
      if (reply) {
        const suggestedQuickReplies = detectedLocation
          ? [`🌾 ${detectedLocation.district} için En İyi Buğday`, '💧 Taban Gübresi Ne Atmalıyım?', '📊 Tarlamın Verim Analizini Aç']
          : ['🌾 Tohum Çeşitlerini Göster', '💧 Gübreleme ve Mibzer Ayarı', '🌱 Toprak Analiz Raporu Yükle'];
        return send(res, 200, { reply, fieldUpdates, suggestedQuickReplies, success: true, provider: 'gemini' });
      }
    }

    const localResult = processUserChatMessage(message, field || {});
    return send(res, 200, {
      reply: localResult.text,
      fieldUpdates: fieldUpdates || localResult.fieldUpdates,
      suggestedQuickReplies: localResult.suggestedQuickReplies || ['🌾 Buğday Tohumu Tavsiyesi', '💧 Kuraklığa Dayanıklı Çeşitler', '🚜 Mibzer ve Gübre Ayarı'],
      success: true,
      provider: 'local-fallback',
    });
  } catch (error) {
    console.error('Chat API error:', error instanceof Error ? error.message : 'Unknown error');
    const fallback = processUserChatMessage(message, field || {});
    return send(res, 200, {
      reply: fallback.text,
      fieldUpdates: fieldUpdates || fallback.fieldUpdates,
      suggestedQuickReplies: fallback.suggestedQuickReplies || ['🌾 Tohum Çeşitlerini Göster', '📍 İl ve İlçe Seç'],
      success: true,
      provider: 'local-fallback',
    });
  }
}
