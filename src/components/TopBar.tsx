import React from 'react';

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onOpenApkModal: () => void;
  onOpenHistory?: () => void;
  onOpenSettings?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  title = 'Tohum Seçici',
  showBack = false,
  onBack,
  onOpenApkModal,
  onOpenHistory,
  onOpenSettings,
}) => {
  return (
    <header
      id="main-app-header"
      className="w-full top-0 sticky z-40 bg-[#f8faf8]/95 backdrop-blur-md border-b border-[#c2c9bb]/30"
    >
      <div className="flex justify-between items-center px-4 py-3 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          {showBack && onBack && (
            <button
              id="topbar-back-btn"
              onClick={onBack}
              className="p-1 -ml-1 text-[#191c1b] hover:bg-[#eceeec] rounded-full transition-colors active:scale-95"
              aria-label="Geri"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
          )}
          <span className="material-symbols-outlined text-[#154212] text-[26px]">eco</span>
          <h1 className="text-[20px] md:text-[22px] font-bold text-[#154212] tracking-tight">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* APK & PWA Install Button */}
          <button
            id="topbar-apk-badge-btn"
            onClick={onOpenApkModal}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-[#bcf0ae] hover:bg-[#a1d494] text-[#002201] rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95"
            title="APK / Uygulama İndir"
          >
            <span className="material-symbols-outlined text-[16px]">install_mobile</span>
            <span className="hidden sm:inline">APK &</span> Yükle
          </button>

          {onOpenHistory && (
            <button
              id="topbar-history-btn"
              onClick={onOpenHistory}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#eceeec] text-[#42493e] transition-colors active:scale-90"
              aria-label="Geçmiş"
            >
              <span className="material-symbols-outlined text-[22px]">history</span>
            </button>
          )}

          {onOpenSettings && (
            <button
              id="topbar-settings-btn"
              onClick={onOpenSettings}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#eceeec] text-[#42493e] transition-colors active:scale-90"
              aria-label="Ayarlar"
            >
              <span className="material-symbols-outlined text-[22px]">settings</span>
            </button>
          )}

          <button
            id="topbar-profile-btn"
            onClick={onOpenApkModal}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#eceeec] text-[#42493e] transition-colors active:scale-90"
            aria-label="Profil ve Kurulum"
          >
            <span className="material-symbols-outlined text-[26px]">account_circle</span>
          </button>
        </div>
      </div>
    </header>
  );
};
