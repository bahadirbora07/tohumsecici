import { useState, useEffect } from 'react';
import { TabType, FieldProfile, SeedRecommendation } from './types';
import { TopBar } from './components/TopBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeScreen } from './components/HomeScreen';
import { ChatScreen } from './components/ChatScreen';
import { RecommendationsScreen } from './components/RecommendationsScreen';
import { FieldSetupModal } from './components/FieldSetupModal';
import { SoilReportModal } from './components/SoilReportModal';
import { SeedDetailModal } from './components/SeedDetailModal';
import { ApkInstallModal } from './components/ApkInstallModal';
import { HistoryModal } from './components/HistoryModal';
import { InfoModals } from './components/InfoModals';
import { OfficialPlantListScreen } from './components/OfficialPlantListScreen';
import { requestDeviceGpsLocation } from './utils/gpsService';
import { SavedFieldsPanel } from './components/SavedFieldsPanel';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');

  // Field profile state with localStorage persistence and no hardcoded Konya
  const [field, setField] = useState<FieldProfile>(() => {
    try {
      const saved = localStorage.getItem('tohum_field_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // Ignore parse error
    }
    return {
      id: 'field-1',
      name: 'Tarlam',
      city: '',
      district: '',
      altitude: 0,
      soilType: 'tinli',
      soilPh: 7.2,
      soilMoisture: 40,
      temperature: 22,
      previousCrop: '',
      hasIrrigation: false,
      areaDekar: 50,
      isDefined: false,
    };
  });

  // Modal states
  const [isFieldModalOpen, setIsFieldModalOpen] = useState(false);
  const [isSoilReportModalOpen, setIsSoilReportModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);
  const [selectedSeed, setSelectedSeed] = useState<SeedRecommendation | null>(null);
  const [infoModalType, setInfoModalType] = useState<'why' | 'aiMatch' | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [gpsNotice, setGpsNotice] = useState<string | null>(null);

  useEffect(() => {
    if (field.isDefined && field.city) {
      localStorage.setItem('tohum_field_profile', JSON.stringify(field));
    }
  }, [field]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleTriggerGps = async () => {
    setIsGpsLoading(true);
    try {
      const res = await requestDeviceGpsLocation();
      setField((prev) => ({
        ...prev,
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
      }));
      setGpsNotice(`📍 Konumunuz belirlendi: ${res.city} / ${res.district} (${res.altitude} m)`);
      setTimeout(() => setGpsNotice(null), 5000);
    } catch (err: any) {
      alert(err.message || 'GPS konumu alınamadı.');
    } finally {
      setIsGpsLoading(false);
    }
  };

  const handleStartAnalysis = () => {
    if (!field.isDefined || !field.city) {
      // Prompt user to pick location or use GPS directly instead of hardcoding
      setIsFieldModalOpen(true);
      return;
    }
    setCurrentTab('recommendations');
  };

  const handleUpdateField = (updates: Partial<FieldProfile>) => {
    setField((prev) => ({
      ...prev,
      ...updates,
      isDefined: true,
    }));
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-[#191c1b] flex flex-col font-sans selection:bg-[#bcf0ae] selection:text-[#002201]">
      {/* GPS Notification Toast */}
      {gpsNotice && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 bg-[#154212] text-[#bcf0ae] text-xs font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-[#bcf0ae]/40 animate-in fade-in slide-in-from-top-2">
          <span className="material-symbols-outlined text-[16px]">check_circle</span>
          <span>{gpsNotice}</span>
        </div>
      )}

      {/* Offline Status Toast */}
      {!isOnline && (
        <div className="fixed top-2 left-1/2 -translate-x-1/2 z-50 bg-[#7a5649] text-white text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
          <span>Çevrimdışı mod — Kayıtlı veriler kullanılıyor.</span>
        </div>
      )}

      {/* Screen Headers (TopBar) */}
      {currentTab === 'home' && (
        <TopBar
          title="Tohum Seçici"
          onOpenApkModal={() => setIsApkModalOpen(true)}
          onOpenHistory={() => setIsHistoryModalOpen(true)}
        />
      )}

      {currentTab === 'recommendations' && (
        <TopBar
          title="Tohum Önerileri"
          showBack={true}
          onBack={() => setCurrentTab('home')}
          onOpenApkModal={() => setIsApkModalOpen(true)}
        />
      )}

      {currentTab === 'plant_list' && (
        <TopBar
          title="Resmi Bitki Listesi"
          showBack={true}
          onBack={() => setCurrentTab('home')}
          onOpenApkModal={() => setIsApkModalOpen(true)}
        />
      )}

      {/* Main View Area */}
      <main className="flex-1 w-full">
        {currentTab === 'home' && (
          <>
          <HomeScreen
            field={field}
            onOpenFieldModal={() => setIsFieldModalOpen(true)}
            onOpenSoilReportModal={() => setIsSoilReportModalOpen(true)}
            onOpenHistoryModal={() => setIsHistoryModalOpen(true)}
            onStartAnalysis={handleStartAnalysis}
            onGoToChat={() => setCurrentTab('chat')}
            onGoToPlantList={() => setCurrentTab('plant_list')}
            onTriggerGps={handleTriggerGps}
            isGpsLocating={isGpsLoading}
          />
          <SavedFieldsPanel currentField={field} onLoad={(savedField) => setField(savedField)} />
          </>
        )}

        {currentTab === 'chat' && (
          <ChatScreen
            field={field}
            onGoToRecommendations={() => setCurrentTab('recommendations')}
            onGoHome={() => setCurrentTab('home')}
            onUpdateFieldFromChat={handleUpdateField}
            onOpenSoilReportModal={() => setIsSoilReportModalOpen(true)}
          />
        )}

        {currentTab === 'recommendations' && (
          <RecommendationsScreen
            field={field}
            onOpenFieldModal={() => setIsFieldModalOpen(true)}
            onSelectSeed={(seed) => setSelectedSeed(seed)}
            onOpenWhyModal={() => setInfoModalType('why')}
            onOpenAiMatchModal={() => setInfoModalType('aiMatch')}
          />
        )}

        {currentTab === 'plant_list' && (
          <OfficialPlantListScreen />
        )}
      </main>

      {/* Persistent Bottom Navigation */}
      <BottomNavBar
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
      />

      {/* Modals */}
      <FieldSetupModal
        isOpen={isFieldModalOpen}
        onClose={() => setIsFieldModalOpen(false)}
        currentField={field}
        onSaveField={(updated) => setField(updated)}
      />

      <SoilReportModal
        isOpen={isSoilReportModalOpen}
        onClose={() => setIsSoilReportModalOpen(false)}
        onApplyReportData={(updates) => {
          handleUpdateField(updates);
          setCurrentTab('recommendations');
        }}
      />

      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        onSelectHistory={(updates) => {
          handleUpdateField(updates);
          setCurrentTab('recommendations');
        }}
      />

      <SeedDetailModal
        seed={selectedSeed}
        field={field}
        onClose={() => setSelectedSeed(null)}
      />

      <ApkInstallModal
        isOpen={isApkModalOpen}
        onClose={() => setIsApkModalOpen(false)}
      />

      <InfoModals
        type={infoModalType}
        onClose={() => setInfoModalType(null)}
        onGoToFieldSetup={() => setIsFieldModalOpen(true)}
      />
    </div>
  );
}
