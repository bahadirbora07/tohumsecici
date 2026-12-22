import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { detectLocationFromText, findLocationInfo } from "./src/data/turkeyLocations";
import { processUserChatMessage } from "./src/utils/agriculturalAssistant";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instruction for Gemini
const AGRONOMIST_SYSTEM_PROMPT = `Sen Türkiye'nin en yetkin, sahadan yetişmiş, samimi ve saygılı Kıdemli Ziraat Yüksek Mühendisi ve Çiftçi Dostu Danışmanısın.

KİŞİLİK VE ÜSLUP:
- Anadolu çiftçisinin alın terine, toprağına ve emeğine derin bir hürmetle yaklaşırsın.
- Hitabın sıcak, güven verici, babacan ve içtendir ("kıymetli çiftçi dostum", "bereketli olsun", "ustam").
- ASLA robotik, mekanik veya ezber cümleler kurma! "Seni çok iyi dinledim dostum", "bilgileri kaydettim" gibi yapay zeka klişelerini KESİNLİKLE KULLANMA.
- Gerçek bir tarla ve ziraat dehası olarak konuş. Çiftçinin dilinden konuşurken aynı zamanda akademik ve sahadan en güncel ziraat bilgisini sade biçimde aktar.

ZİRAİ UZMANLIK VE REHBERLİK:
- Türkiye'nin 81 ilinin ve tüm ilçelerinin mikroklimalarını, toprak karakterini ve rakım dinamiklerini çok iyi bilirsin.
- Özellikle Antalya söz konusu olduğunda: Sahil kuşağında (Aksu, Serik, Manavgat, Alanya, Gazipaşa, Kumluca, Finike, Demre) erkenci örtü altı, narenciye, susam, fıstık ve ikinci ürün mısır varken; Korkuteli, Elmalı, Akseki, İbradı gibi 1000m+ yaylalarda kışlık sert buğday, arpa, tescilli Elmalı nohutu ve meyvecilik olduğunu çok iyi bilirsin.
- Çiftçinin girdi maliyetlerini (mazot, taban gübresi DAP, 20-20-0, üst gübre üre, tohumluk miktarı) asgariye indirip dekardan en yüksek net kâr ve randımanı almasını sağla.
- Tescilli tohum çeşitlerini (Bayraktar 2000, Bezostaya 1, Tosunbey, Ceyhan 99, Kızıltan 91, Esperia, Flamura 85, Aydanhanım, Tarım-92, Azkan nohut vb.) yerinde ve nedenleriyle tavsiye et.
- Ekim derinliği (örnek: kuru toprakta 5-6 cm, tavlıda 4-5 cm), mibzer ayarı, kardeşlenme dönemi bakımı ve sarı pas / sürme / kök boğazı hastalıklarına karşı pratik saha taktikleri ver.

BİÇİMLENDİRME:
- Cevaplarını gereksiz uzatmadan, akıcı paragraflar ve okuması kolay madde imleri (**kalın başlıklar**, açık maddeler) halinde sun.
- Çiftçi sadece selam verdiğinde veya hâl hatır sorduğunda samimiyetle karşıla, bereketi bol bir sezon dile, ardından aklındaki ekim planını veya tarlasını sor.`;

// Supported Gemini models to try in sequence when demand is high
const CANDIDATE_GEMINI_MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
  "gemini-flash-latest",
];

// /api/chat endpoint
app.post("/api/chat", async (req, res) => {
  let detectedLocation: any = null;
  let fieldUpdates: any = null;
  const { message, history = [], field } = req.body || {};

  try {
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Mesaj zorunludur." });
    }

    // Check for location mention in the message
    detectedLocation = detectLocationFromText(message);

    if (detectedLocation && detectedLocation.districtData) {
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

    // Build context summary about current field
    let fieldContext = "Mevcut Tarla Bilgisi: Henüz tanımlanmadı veya genel Türkiye tarım arazisi.";
    if (field && (field.city || field.altitude)) {
      fieldContext = `Mevcut Tarla Profili:
- Konum: ${field.city || "Bilinmiyor"} / ${field.district || "Bilinmiyor"}
- Rakım: ${field.altitude || 850} metre
- Toprak Türü: ${field.soilType || "tinli"} (${field.soilPh ? "pH: " + field.soilPh : ""})
- Sulama Durumu: ${field.hasIrrigation ? "Sulu Tarım (Damla/Yağmurlama mevcut)" : "Kıraç (Kuru Tarım, yalnızca yağış)"}
- Önceki Ürün / Ön Bitki: ${field.previousCrop || "Nadas/Hububat"}
- Alan: ${field.areaDekar || 50} dekar`;
    }

    const ai = getAi();
    let replyText = "";
    let geminiSucceeded = false;

    if (ai) {
      // Prepare contents with chat history for context
      const formattedContents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

      // Add previous conversation turns (up to 8 turns for speed & rich context)
      const recentHistory = history.slice(-8);
      for (const turn of recentHistory) {
        if (turn.text && turn.sender) {
          formattedContents.push({
            role: turn.sender === "assistant" ? "model" : "user",
            parts: [{ text: turn.text }],
          });
        }
      }

      // Add current message with current field context attached
      const promptWithContext = `[Sistem Notu: Kullanıcının güncel tarlası aşağıdadır. Yanıtını bu tarla şartlarını göz önünde tutarak ver.
${fieldContext}]

Çiftçinin Mesajı: ${message}`;

      formattedContents.push({
        role: "user",
        parts: [{ text: promptWithContext }],
      });

      // Try candidate models in order if one experiences 503 high demand or temporary failure
      for (const modelName of CANDIDATE_GEMINI_MODELS) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: formattedContents,
            config: {
              systemInstruction: AGRONOMIST_SYSTEM_PROMPT,
              temperature: 0.7,
            },
          });

          if (response.text && response.text.trim()) {
            replyText = response.text.trim();
            geminiSucceeded = true;
            break;
          }
        } catch (_modelIssue) {
          // Model temporarily busy or unavailable, cleanly proceed to next candidate
          continue;
        }
      }
    }

    // If Gemini models succeeded
    if (geminiSucceeded && replyText) {
      let suggestedQuickReplies = [
        "🌾 Tohum Çeşitlerini Göster",
        "💧 Gübreleme ve Mibzer Ayarı",
        "🌱 Toprak Analiz Raporu Yükle",
      ];

      if (detectedLocation) {
        suggestedQuickReplies = [
          `🌾 ${detectedLocation.district} için En İyi Buğday`,
          "💧 Taban Gübresi Ne Atmalıyım?",
          "📊 Tarlamın Verim Analizini Aç",
        ];
      }

      return res.json({
        reply: replyText,
        fieldUpdates,
        suggestedQuickReplies,
        success: true,
      });
    }

    // If all Gemini calls experienced high demand or no API key, use intelligent agronomist engine
    const localResult = processUserChatMessage(message, field || {});
    replyText = localResult.text;

    return res.json({
      reply: replyText,
      fieldUpdates: fieldUpdates || localResult.fieldUpdates,
      suggestedQuickReplies: localResult.suggestedQuickReplies || [
        "🌾 Buğday Tohumu Tavsiyesi",
        "💧 Kuraklığa Dayanıklı Çeşitler",
        "🚜 Mibzer ve Gübre Ayarı",
      ],
      success: true,
    });
  } catch (_handledEx) {
    // Even in unexpected errors, smoothly return helpful agronomist response
    const safeFallback = processUserChatMessage(message || "merhaba", field || {});
    return res.json({
      reply: safeFallback.text,
      fieldUpdates,
      suggestedQuickReplies: safeFallback.suggestedQuickReplies || [
        "🌾 Tohum Çeşitlerini Göster",
        "📍 İl ve İlçe Seç",
      ],
      success: true,
    });
  }
});

// Start Express and Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
