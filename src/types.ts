export type TabType = 'home' | 'chat' | 'recommendations' | 'plant_list';

export type SoilType = 'tinli' | 'killi' | 'kumlu' | 'kirecli' | 'humuslu';

export interface FieldProfile {
  id: string;
  name: string;
  city: string;
  district: string;
  altitude: number; // in meters
  soilType: SoilType;
  soilPh: number;
  soilMoisture: number; // percentage
  temperature: number; // celsius
  previousCrop: string;
  hasIrrigation: boolean;
  areaDekar: number;
  isDefined: boolean;
  latitude?: number;
  longitude?: number;
}

export interface SeedRecommendation {
  id: string;
  name: string;
  variety: string;
  category: 'Tahıllar' | 'Baklagiller' | 'Yağlı Tohumlar' | 'Meyve & Yemiş' | 'Sebzeler' | 'Tıbbi & Aromatik' | 'Yem Bitkileri';
  matchPercentage: number;
  waterRequirement: 'Az Su İsteyen' | 'Orta Su' | 'Yüksek Su' | 'Kuraklığa Dayanıklı';
  yieldRange: string;
  altitudeFit: string;
  soilCompatibility: string[];
  sowingSeason: string;
  sowingDepth: string;
  seedAmountPerDekar: string;
  fertilizerTip: string;
  diseaseResistance: string;
  marketDemand: 'Çok Yüksek' | 'Yüksek' | 'Orta';
  imageUrl: string;
  description: string;
  highlights: string[];
  officialPlantRef?: {
    siraNo: number;
    latinName: string;
    turkishName: string;
    status: 'P' | 'N';
    usedPart: string;
    legalNote?: string;
  };
}

export interface OfficialPlant {
  siraNo: number;
  latinName: string;
  synonyms?: string;
  englishName: string;
  turkishName: string;
  usedPart: string;
  status: 'P' | 'N'; // P: Yasal (İzinli), N: Yasaklı (Kısıtlı)
  category: 'Tahıllar' | 'Baklagiller' | 'Yağlı Tohumlar' | 'Tıbbi & Aromatik' | 'Meyve & Yemiş' | 'Sebze' | 'Mantar' | 'Diğer';
  conditions?: string; // Yasal izin şartları ve kullanım kapsamı
  warnings?: string; // Yasal uyarılar
  banReason?: string; // İnsan sağlığı, toksikoloji ve mevzuat açısından NEDEN YASAKLANDIĞININ detaylı açıklaması
  footnoteRefs?: number[];
}

export interface OfficialFootnote {
  id: number;
  title: string;
  content: string;
}

export interface OfficialTerm {
  category: 'Bitki Adı' | 'Bitki Kısımları' | 'Bitkisel Preparatlar';
  turkishName: string;
  englishName: string;
  latinName?: string;
  definition: string;
}

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
  hasChecklist?: boolean;
  actionButton?: {
    label: string;
    action: 'view_analysis' | 'define_field';
  };
}

export interface HistoryItem {
  id: string;
  date: string;
  title: string;
  location: string;
  soil: string;
  altitude: string;
  topSeed: string;
  matchRate: number;
}

