# Tohum Seçici

Bu proje, mevcut Tohum Seçici arayüzünü koruyarak Vercel üzerinde çalışacak şekilde düzenlenmiştir.

## Vercel'e dağıtım

1. Bu klasörün içeriğini yeni bir GitHub deposuna yükleyin veya Vercel'e proje olarak içe aktarın.
2. Vercel proje ayarlarında Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist` olmalıdır. `vercel.json` bu ayarları tanımlar.
3. Vercel → Project → Settings → Environment Variables bölümüne `GEMINI_API_KEY` adında bir değişken ekleyin. Değer, Google AI Studio'dan alınan Gemini API anahtarıdır.
4. Değişkeni Production (ve gerekiyorsa Preview) ortamları için ekleyin ve yeniden deploy edin.
5. Site açıldıktan sonra sohbet ekranından bir mesaj gönderin. API yanıtındaki `provider: "gemini"` değeri gerçek Gemini yanıtını; `provider: "local-fallback"` ise yerel yedek yanıtı belirtir.

## Yerel geliştirme

- Node.js kurulu olmalıdır.
- `npm install`
- `.env.example` dosyasını `.env.local` olarak kopyalayın ve `GEMINI_API_KEY` değerini yerel ortamınıza güvenli şekilde ekleyin.
- `npm run dev`

## Güvenlik

- Gerçek API anahtarını `.env.example`, kaynak kodu, GitHub veya tarayıcı tarafındaki `VITE_` değişkenlerine koymayın.
- Anahtarı yalnızca Vercel'in sunucu tarafındaki Environment Variables alanında saklayın.
- API kullanımı ücretlendirilebilir; faturalandırma ve hesap ayarları için veli/hesap sahibinden yardım alın.
