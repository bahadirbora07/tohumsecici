import React, { useState, useEffect } from 'react';

interface ApkInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const ApkInstallModal: React.FC<ApkInstallModalProps> = ({ isOpen, onClose }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handlePrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handlePrompt);
    return () => window.removeEventListener('beforeinstallprompt', handlePrompt);
  }, []);

  if (!isOpen) return null;

  const handleInstallPwa = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    } else {
      alert(
        'Android telefonunuzda Chrome menüsünden (sağ üstteki 3 nokta) "Uygulamayı Yükle" veya "Ana Ekrana Ekle" seçeneğine dokunarak uygulamayı doğrudan APK gibi telefonunuza kurabilirsiniz.'
      );
    }
  };

  const copyApkInstructions = () => {
    const text = `Tohum Seçici Uygulamasını APK (.apk) Yapma Adımları:
1. En Kolay Yol (PWABuilder ile 1 Dakikada APK):
   - https://www.pwabuilder.com sitesine girin.
   - Bu uygulamanın URL bağlantısını yapıştırın.
   - 'Build My PWA' -> 'Android' seçeneğini seçip hazır .apk / .aab dosyasını indirin.

2. Capacitor ile Android Studio'da APK Alma:
   - Projeyi ZIP olarak indirin.
   - Terminalde: npm install @capacitor/core @capacitor/cli @capacitor/android
   - npx cap add android
   - npx cap open android (Android Studio ile doğrudan APK derleyin).`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center border-b border-[#eceeec] pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#154212] flex items-center justify-center text-[#bcf0ae] shadow-xs">
              <span className="material-symbols-outlined text-[24px]">android</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#191c1b]">APK ve Kurulum Bilgisi</h3>
              <p className="text-xs text-[#72796e]">Telefona yükleme ve APK oluşturma yolları</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#72796e] hover:bg-[#eceeec] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Option 1: Install directly to phone (PWA - identical to APK) */}
        <div className="space-y-4">
          <div className="bg-[#bcf0ae]/30 border border-[#2d5a27]/30 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="material-symbols-outlined text-[#154212] text-[20px] fill">
                install_mobile
              </span>
              <h4 className="text-sm font-bold text-[#002201]">
                Yöntem 1: Doğrudan Telefona Yükle (PWA)
              </h4>
            </div>
            <p className="text-xs text-[#23501e] leading-relaxed mb-3">
              Bu uygulama modern <strong>Progressive Web App (PWA)</strong> altyapısına sahiptir.
              Telefona kurduğunuzda normal bir <strong>APK gibi</strong> ana ekranda uygulama ikonu
              oluşur, tarayıcı çubukları olmadan tam ekran çalışır ve çevrimdışı önbellek desteği
              sunar.
            </p>

            <button
              onClick={handleInstallPwa}
              className="w-full py-2.5 px-4 bg-[#154212] hover:bg-[#2d5a27] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">download_for_offline</span>
              <span>{isInstalled ? 'Uygulama Yüklendi ✓' : 'Uygulamayı Telefona Yükle'}</span>
            </button>
          </div>

          {/* Option 2: Standalone .apk file generator */}
          <div className="bg-[#f2f4f2] border border-[#c2c9bb]/60 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="material-symbols-outlined text-[#003c60] text-[20px]">
                app_shortcut
              </span>
              <h4 className="text-sm font-bold text-[#191c1b]">
                Yöntem 2: .apk Dosyası İndirme (PWABuilder)
              </h4>
            </div>
            <p className="text-xs text-[#42493e] leading-relaxed mb-2">
              Elinizde doğrudan kurulabilir bir <strong>.apk</strong> dosyası istiyorsanız:
            </p>
            <ol className="text-xs text-[#42493e] space-y-1.5 list-decimal list-inside bg-white p-3 rounded-xl border border-[#c2c9bb]/40">
              <li>
                <strong>PWABuilder (pwabuilder.com)</strong> sitesini açın.
              </li>
              <li>Bu uygulamanın canlı URL adresini girip "Start"a basın.</li>
              <li>
                <strong>"Package for Android"</strong> butonuna tıklayarak doğrudan imzalı{' '}
                <strong>.apk</strong> dosyanızı tek tıkla bilgisayarınıza indirin.
              </li>
            </ol>
          </div>

          {/* Option 3: Export Source Code */}
          <div className="bg-[#f8faf8] border border-[#c2c9bb]/50 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-[#7a5649] text-[20px]">
                code
              </span>
              <h4 className="text-sm font-bold text-[#191c1b]">
                Yöntem 3: Kaynak Kodları İndirme
              </h4>
            </div>
            <p className="text-xs text-[#42493e] leading-relaxed">
              Google AI Studio ekranının sağ üstündeki menüden projeyi <strong>ZIP veya GitHub</strong>{' '}
              olarak dışa aktarabilir, Capacitor veya Android Studio ile dilediğiniz gibi derleyebilirsiniz.
            </p>
          </div>

          {/* Copy Instructions Button */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={copyApkInstructions}
              className="flex-1 py-2.5 rounded-xl border border-[#c2c9bb] hover:bg-[#eceeec] text-xs font-semibold text-[#191c1b] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
              <span>{copied ? 'Kopyalandı! ✓' : 'APK Rehberini Kopyala'}</span>
            </button>

            <button
              onClick={onClose}
              className="py-2.5 px-6 rounded-xl bg-[#154212] text-white text-xs font-semibold hover:bg-[#2d5a27] transition-all cursor-pointer"
            >
              Kapat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
