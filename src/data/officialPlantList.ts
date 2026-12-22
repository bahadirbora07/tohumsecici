import { OfficialPlant, OfficialFootnote, OfficialTerm } from '../types';

export const OFFICIAL_PLANT_UPDATE_DATE = '16/07/2026';
export const OFFICIAL_AUTHORITY = 'T.C. Tarım ve Orman Bakanlığı - Gıda ve Kontrol Genel Müdürlüğü';

export const OFFICIAL_FOOTNOTES: OfficialFootnote[] = [
  {
    id: 1,
    title: 'Terimler ve Uygulamalar',
    content: 'Bitki Listesinde kullanılan terimler ile ilgili açıklamalar ve uygulamalarda dikkat edilmesi gereken bazı hususlar için "Terimler-Bitki Adı", "Terimler-Bitki Kısımları" ve "Terimler-Bitkisel Preparatlar" kılavuzlarına bakınız.'
  },
  {
    id: 2,
    title: 'Ekstre Kuralı',
    content: 'Yasal (Pozitif P) olan bitkilerden; "ekstreleri hariç" notu bulunan ve "su ekstresi" gibi özel not düşülmüş olanların dışındaki bitki ve bitki kısımlarının (drog), herhangi bir başka ifade aranmadan, ekstreleri de Yasal (Pozitif P) olarak değerlendirilecektir.'
  },
  {
    id: 3,
    title: 'Palmiye Şurubu Şartları',
    content: 'Arenga pinnata, Borassus flabellifer ve Caryota urens bitkilerinden elde edilen çiçek durumları veya gövde usaresi "palmiye şurubu" olarak adlandırılır. Gıda İşletmecileri 5 Nisan 2025 düzenlemesine uymak zorundadır; 5 Nisan 2027 tarihine kadar piyasada bulunabilir.'
  },
  {
    id: 4,
    title: 'Palmiye Şekeri Şartları',
    content: 'Palmiye şekeri, Arenga pinnata, Caryota urens ve Borassus flabellifer bitkilerinden elde edilen palmiye şurubunun suyunun uçurulması yoluyla üretilen ürünün genel adıdır.'
  },
  {
    id: 5,
    title: 'Kapari (Capparis sp.) Dikkat Edilecek Hususlar',
    content: 'Kapari (Capparis sp.) çiçek tomurcukları ve meyvesinin; takviye edici gıda, bitkisel çay, macun, öğütülmüş toz olarak kullanımı YASAKTIR (NEGATİF). Ancak çiçek tomurcuklarının; salamura hazırlama gibi kimyasal işlem veya ısı tatbik edilerek elde edilen reçel-marmelat, konserve, sos, ezme gibi ürünlerde gıda olarak kullanılması UYGUNDUR (YASALDIR).'
  },
  {
    id: 6,
    title: 'Mantarlar İçin Taze/Kuru Gıda Kuralı',
    content: '"Bütün veya parçalanmış halde kendisi" ifadesi; mantarın taze veya kurutulmuş olarak gıda halinde kullanılmak üzere piyasaya sürülmesi veya ithal edilmesi durumunu ifade eder (ekstreleri hariç tutulmuştur).'
  },
  {
    id: 7,
    title: 'Mantarlar İçin Ekstre Kuralı',
    content: 'Mantarın kendisinin yanı sıra, takviye edici gıdalar için kabul edilmiş formlarda ekstrelerinin de kullanılmasına izin verilen mantar türlerini (Reishi, Shiitake, Maitake gibi) ifade eder.'
  },
  {
    id: 8,
    title: 'Aloe Vera Jel İçin Özel Şartlar',
    content: 'a) Bileşiminde en fazla 10 ppm toplam antrakinon (aloin üzerinden) bulunabilir. Etiketinde: "Hamileler, emzirenler ve 12 yaşın altındaki çocuklar tarafından kullanılmamalıdır. Hasta ve/veya ilaç kullanan bireyler tüketmeden önce doktora danışmalıdır." uyarısı zorunludur. b) Aloin içermediğinin kamu laboratuvarı analiziyle belgelenmesi gerekir.'
  },
  {
    id: 9,
    title: 'Kenevir (Cannabis sativa L.) Tohumu ve Yağı Kuralı',
    content: 'Kenevir tohumunun doğal yapısında kannabinoit bulunmamaktadır. Ancak hasat/proses sırasında bulaşabilme ihtimali nedeniyle; tohum ve kenevir tohumu yağı içeren ürünlerde Delta-9 THC için Türk Gıda Kodeksi Bulaşanlar Yönetmeliği hükümleri geçerlidir. Kannabidiol (CBD) miktarı en çok 10 mg/kg olmalıdır.'
  },
  {
    id: 10,
    title: 'Yeşil Çam Kozalağı Sıvı Ürünü (Pekmez/Şurup)',
    content: 'Yeşil kozalakların suda kaynatılması, oluşan köpüğün uzaklaştırılması, süzülmesi ve şeker ilave edilerek veya edilmeksizin yeniden kaynatılması ile elde edilen üründür. HMF değerleri Türk Gıda Kodeksi Üzüm Pekmezi Tebliği limitlerine uygun olmalıdır. Etikette "Hamileler, emzirenler ve 6 yaş ve altı çocuklar tarafından kullanılmadan önce doktora danışılmalıdır." uyarısı bulunmalıdır.'
  }
];

export const OFFICIAL_TERMS: OfficialTerm[] = [
  {
    category: 'Bitki Adı',
    turkishName: 'Tür',
    englishName: 'Species',
    definition: 'Ortak özellikleri bulunan, döllendiklerinde kendilerine benzer fertler veren taksonlardır (örn. Citrus aurantium ve Citrus limon).'
  },
  {
    category: 'Bitki Adı',
    turkishName: 'Cins (sp. / spp.)',
    englishName: 'Genus',
    definition: 'Birbirine benzeyen ve ortak birçok özelliği bulunan türlerin oluşturduğu taksondur. "Echinacea sp." dendiğinde cinse giren tüm türler, alttürler ve varyeteler kastedilir.'
  },
  {
    category: 'Bitki Adı',
    turkishName: 'Sinonim (Sin. / Syn.)',
    englishName: 'Synonym',
    definition: 'Aynı bitkiyi tanımlayan farklı bilimsel adlardır (örn. Cotinus coggygria ile Rhus cotinus).'
  },
  {
    category: 'Bitki Kısımları',
    turkishName: 'Tohum',
    englishName: 'Seed',
    latinName: 'Semen',
    definition: 'Bitkinin tohumlarının kullanımını ifade eder. Embriyo, besi dokusu ve tohum kabuğu içerir. Bir bitkinin tohumunun pozitif olması, kabuğunun tek başına pozitif olduğu anlamına gelmez.'
  },
  {
    category: 'Bitki Kısımları',
    turkishName: 'Toprak Üstü',
    englishName: 'Herb / Aerial part',
    latinName: 'Herba',
    definition: 'Otsu bitkilerin çiçeklenme döneminde toplanmış yaprak, çiçek, dal gibi kısımlarını ifade eder; aksi belirtilmedikçe meyve ve tohumu kapsamaz.'
  },
  {
    category: 'Bitki Kısımları',
    turkishName: 'Rizom (Köksap)',
    englishName: 'Rhizome',
    latinName: 'Rhizoma',
    definition: 'Toprak altında dik ya da yatay uzanan, kalın, etli toprakaltı gövdesidir (örn. Zencefil, Zerdeçal).'
  },
  {
    category: 'Bitki Kısımları',
    turkishName: 'Arillus',
    englishName: 'Aril',
    latinName: 'Arillus',
    definition: 'Bazı tohumların üzerinde oluşan etli zar kısmı (örn. Küçük Hindistan cevizi / Besbaye).'
  },
  {
    category: 'Bitkisel Preparatlar',
    turkishName: 'Ekstre (Kuru)',
    englishName: 'Dry Extract',
    latinName: 'Extractum siccum',
    definition: 'Bitkisel ekstraktın çözücüsünün uçurulması sonucu elde edilen kuru haldeki bitkisel preparattır.'
  },
  {
    category: 'Bitkisel Preparatlar',
    turkishName: 'Ekstrakt (Sıvı)',
    englishName: 'Liquid / Fluid Extract',
    latinName: 'Extractum fluidum',
    definition: 'Bitkinin veya kısımlarının değişik çözücülerle ekstre edilmesi sonucu elde edilen sıvı bitkisel preparattır.'
  },
  {
    category: 'Bitkisel Preparatlar',
    turkishName: 'Uçucu Yağ',
    englishName: 'Essential Oil',
    latinName: 'Aetheroleum',
    definition: 'Bitkilerden hidrodistilasyon veya sıkma ile elde edilen, kokulu, terpenik uçucu maddelerdir.'
  },
  {
    category: 'Bitkisel Preparatlar',
    turkishName: 'Sabit Yağ',
    englishName: 'Fixed Oil',
    latinName: 'Oleum expressum',
    definition: 'Meyve ve tohumlardan sıkma veya ekstraksiyon ile elde edilen, trigliserit yapısındaki yağlardır.'
  }
];

export const OFFICIAL_PLANT_DATABASE: OfficialPlant[] = [
  // --- TAHILLAR & HUBUBAT (Grains) ---
  {
    siraNo: 595,
    latinName: 'Triticum sativum Lam.',
    synonyms: 'Triticum vulgare Vill., Triticum aestivum L.',
    englishName: 'Wheat, bran, seed, fresh grass juice',
    turkishName: 'Buğday',
    usedPart: 'Kepek, Tohum, taze toprak üstü kısmı usaresi ve kurutulmuş toprak üstü kısmı usaresi',
    status: 'P',
    category: 'Tahıllar',
    conditions: 'Gıda, tohumluk, un sanayii ve takviye edici ürünlerde serbesttir.'
  },
  {
    siraNo: 596,
    latinName: 'Triticum spelta L.',
    synonyms: 'Triticum aestivum ssp. spelta',
    englishName: 'Spelt',
    turkishName: 'Spelt Buğdayı',
    usedPart: 'Tohum, tohum unu',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 302,
    latinName: 'Hordeum vulgare L.',
    synonyms: 'Hordeum sativum Jess., Hordeum hexastichon L.',
    englishName: 'Barley / fruit (seed), grass, grass juice',
    turkishName: 'Arpa',
    usedPart: 'Meyve, Taze arpa çimi, Taze arpa çimi usaresi, Kurutulmuş arpa çimi usaresi',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 301,
    latinName: 'Hordeum chilense Roem. et Schult x Triticum turgidum L.',
    englishName: 'Tritordeum, seed (grain)',
    turkishName: 'Tritordeum',
    usedPart: 'Tohum (tane)',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 94,
    latinName: 'Avena sativa L.',
    synonyms: 'Avena heteromalla Haller',
    englishName: 'Oat / Fruit, seed, oat bran',
    turkishName: 'Yulaf',
    usedPart: 'Meyve, Tohum, Tohum kabuğu (yulaf kepeği)',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 95,
    latinName: 'Avena sativa L.',
    englishName: 'Oat / Aerial part',
    turkishName: 'Yulaf',
    usedPart: 'Toprak üstü',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 628,
    latinName: 'Zea mays L.',
    englishName: 'Cornsilk',
    turkishName: 'Mısır',
    usedPart: 'Mısır püskülü',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 629,
    latinName: 'Zea mays L.',
    englishName: 'Maize, seeds',
    turkishName: 'Mısır',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 415,
    latinName: 'Oryza sativa L.',
    englishName: 'Brown rice',
    turkishName: 'Çeltik, esmer pirinç, pirinç',
    usedPart: 'Tane, tane kabuğu ve nişastası',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 242,
    latinName: 'Eragrostis tef (Zucc.) Trotter',
    synonyms: 'E. pilosa var. tef, E. abyssinica',
    englishName: 'Teff / grain (seed), seed flour',
    turkishName: 'Tef',
    usedPart: 'Tohum, tohum unu',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 251,
    latinName: 'Fagopyrum esculentum Moench',
    synonyms: 'Fagopyrum fagopyrum H.Karst.',
    englishName: 'Buckwheat / Herb, seeds',
    turkishName: 'Karabuğday',
    usedPart: 'Toprak üstü, tohum',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 252,
    latinName: 'Fagopyrum esculentum Moench',
    englishName: 'Buckwheat / Sprouts',
    turkishName: 'Karabuğday',
    usedPart: 'Filizlendirilmiş karabuğday bitkisi',
    status: 'P',
    category: 'Tahıllar',
    conditions: 'P - Ekstresi/ekstraktı hariç'
  },
  {
    siraNo: 421,
    latinName: 'Panicum miliaceum L.',
    englishName: 'Millet, seeds',
    turkishName: 'Darı',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 431,
    latinName: 'Pennisetum glaucum (L.) R.Br.',
    synonyms: 'Setaria glauca (L.) P.Beauv.',
    englishName: 'Pearl millet /seed',
    turkishName: 'İnci darısı',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Tahıllar'
  },
  {
    siraNo: 564,
    latinName: 'Sorghum bicolor (L.) Moench',
    synonyms: 'Sorghum vulgare Pers., Holcus bicolor L.',
    englishName: 'Grain sorghum, great millet / seed, seed flour',
    turkishName: 'Koca darı',
    usedPart: 'Tohum ve tohum unu',
    status: 'P',
    category: 'Tahıllar',
    conditions: 'Tohumun doğrudan tüketiminde ve tohum unu elde edilmesinde tohum kabuğunun uzaklaştırılmış olması koşuluyla.'
  },

  // --- BAKLAGİLLER (Legumes & Pulses) ---
  {
    siraNo: 161,
    latinName: 'Cicer arietinum L.',
    englishName: 'Chick pea, seeds',
    turkishName: 'Nohut',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Baklagiller'
  },
  {
    siraNo: 436,
    latinName: 'Phaseolus vulgaris L.',
    englishName: 'French Bean, pods, seed',
    turkishName: 'Fasulye',
    usedPart: 'Meyve Kabuğu, Tohum',
    status: 'P',
    category: 'Baklagiller'
  },
  {
    siraNo: 457,
    latinName: 'Pisum sativum L.',
    synonyms: 'Lathyrus oleraceus Lam., Pisum arvense L.',
    englishName: 'Pea',
    turkishName: 'Bezelye',
    usedPart: 'Bezelye filizi',
    status: 'P',
    category: 'Baklagiller',
    conditions: 'Bezelye filizi ekstresi olarak sadece %15 etanol ekstreleri kullanılabilir.'
  },
  {
    siraNo: 274,
    latinName: 'Glycine max (L.) Merr.',
    synonyms: 'Glycine soja Merr.',
    englishName: 'Soy bean / Fruit, seed (germ)',
    turkishName: 'Soya fasulyesi',
    usedPart: 'Meyve, tohum',
    status: 'P',
    category: 'Baklagiller',
    conditions: 'Meyve ve tohum ekstrelerinin kullanımında toplam izoflavonoid miktarı ürün bazında değerlendirilmelidir.'
  },
  {
    siraNo: 351,
    latinName: 'Lupinus sp.',
    englishName: 'Lupin, seeds',
    turkishName: 'Termiye, Acı Bakla',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Baklagiller'
  },
  {
    siraNo: 618,
    latinName: 'Vicia ervillia (L.) Willd.',
    synonyms: 'Lathyrus sativus, Vicia sativa',
    englishName: 'Bitter vetch',
    turkishName: 'Burçak',
    usedPart: 'Tohum',
    status: 'N',
    category: 'Baklagiller',
    warnings: 'YASAKLI: Tohumu insan gıdası, çay ve takviye edici ürünlerde kesinlikle kullanılamaz.',
    banReason: 'Tohumları nörotoksik bir aminoasit olan beta-ODAP (oksiamino-alanin) ve toksik glikozitler içerir. Düzenli veya fazla tüketildiğinde omurilik motor nöronlarını tahrip ederek bacaklarda kalıcı felce, kramplara ve kas erimesine yol açan "Latirizm" (Lathyrism) zehirlenmesine neden olur. Bu hayati felç riski nedeniyle gıda olarak satışı ve tüketimi yasaklanmıştır.'
  },

  // --- YAĞLI TOHUMLAR & ENDÜSTRİ BİTKİLERİ ---
  {
    siraNo: 289,
    latinName: 'Helianthus annuus L.',
    englishName: 'Sunflower, flowers, seed',
    turkishName: 'Ayçiçeği',
    usedPart: 'Çiçek, Tohum',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 117,
    latinName: 'Brassica napus L.',
    synonyms: 'Brassica campestris L., Brassica rutabaga',
    englishName: 'Canola, Rapa, Rapeseed / Seed oil',
    turkishName: 'Kanola, kolza',
    usedPart: 'Tohumdan elde edilen sıvı sabit yağı',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 138,
    latinName: 'Carthamus tinctorius L.',
    englishName: 'Safflower / Flowers',
    turkishName: 'Aspir, Yalancı safran',
    usedPart: 'Çiçek, Tohum',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 345,
    latinName: 'Linum usitatissimum L.',
    englishName: 'Linseed, Flax / Seed',
    turkishName: 'Keten',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 397,
    latinName: 'Nigella sativa L.',
    englishName: 'Black cumin, seed',
    turkishName: 'Çörekotu',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 552,
    latinName: 'Sesamum indicum L.',
    synonyms: 'Sesamum oleiferum Sm.',
    englishName: 'Sesame',
    turkishName: 'Susam',
    usedPart: 'Tohumdan elde edilen sıvı sabit yağ',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 133,
    latinName: 'Cannabis sativa L.',
    englishName: 'Hemp / Seeds',
    turkishName: 'Kenevir, Kendir',
    usedPart: 'Kenevir tohumu, öğütülmüş tohum, yağı alınmış tohum ve tohum yağı',
    status: 'P',
    category: 'Yağlı Tohumlar',
    conditions: 'Tohum ve tohum yağı içeren ürünlerde Delta-9 THC limitleri Türk Gıda Kodeksi Bulaşanlar Yönetmeliği\'ne tabidir. Kannabidiol (CBD) miktarı en çok 10 mg/kg olmalıdır.',
    footnoteRefs: [9]
  },
  {
    siraNo: 533,
    latinName: 'Salvia hispanica L.',
    synonyms: 'Kiosmina hispanica (L.) Raf.',
    englishName: 'Chia / Seed',
    turkishName: 'Kiya, Çiya',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Yağlı Tohumlar',
    conditions: 'Ekmeklerde en çok %5, fırıncılık ürünlerinde %10, kahvaltılık tahıllarda %10.'
  },
  {
    siraNo: 534,
    latinName: 'Salvia hispanica L.',
    englishName: 'Chia / Seed oil',
    turkishName: 'Kiya, Çiya',
    usedPart: 'Tohum yağı',
    status: 'P',
    category: 'Yağlı Tohumlar',
    conditions: 'Yağlarda en çok %10. Günlük alım miktarı en çok 2 g. Soğuk sıkım.'
  },
  {
    siraNo: 128,
    latinName: 'Camelina sativa (L.) Crantz',
    synonyms: 'Adyseton dentatum G.Don',
    englishName: 'False flax / seed oil',
    turkishName: 'Ketencik',
    usedPart: 'Tohum yağı',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 65,
    latinName: 'Arachis hypogaea L.',
    synonyms: 'Arachis nambyquarae Hoehne',
    englishName: 'Peanut, ground nut',
    turkishName: 'Yer fıstığı',
    usedPart: 'Tohumdan elde edilen sıvı sabit yağ',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 462,
    latinName: 'Plukenetia volubilis L.',
    englishName: 'Sacha inchi, Inca inchi / fixed oil',
    turkishName: 'Plukenetia, Saşa inşi',
    usedPart: 'Tohum kısmından elde edilen sıvı sabit yağ',
    status: 'P',
    category: 'Yağlı Tohumlar'
  },
  {
    siraNo: 463,
    latinName: 'Plukenetia volubilis L.',
    englishName: 'Sacha inchi, Inca inchi / seed',
    turkishName: 'İnka fıstığı, Plukenetiya, Saşa inşi',
    usedPart: 'Tohum',
    status: 'N',
    category: 'Yağlı Tohumlar',
    warnings: 'YASAKLI: Tohumun doğrudan tüketimi veya tohum unu halinde satışı yasaktır.',
    banReason: 'Çiğ tohumlarında yüksek miktarda antinütrisyonel faktörler, lektinler, fitik asit ve toksik alkaloidler bulunur; doğrudan tüketilmesi şiddetli gastrointestinal zehirlenmeye, kusmaya ve karaciğer tahrişine yol açar. Yalnızca soğuk sıkım yöntemiyle saflaştırılmış tohum yağı (Sıra No: 462) yasaldır.'
  },

  // --- TIBBİ, AROMATİK VE BAHARAT BİTKİLERİ ---
  {
    siraNo: 535,
    latinName: 'Salvia officinalis L.',
    englishName: 'Sage',
    turkishName: 'Adaçayı',
    usedPart: 'Yaprak, ekstresi',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 536,
    latinName: 'Salvia sclarea L.',
    englishName: 'Clary Sage, flowers, leaves',
    turkishName: 'Misk Adaçayı',
    usedPart: 'Çiçek, Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 537,
    latinName: 'Salvia triloba, S. grandiflora',
    englishName: 'Trilobed Sage, leaves',
    turkishName: 'Adaçayı (Anadolu Adaçayı)',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 585,
    latinName: 'Thymbra spicata L.',
    englishName: 'Za\'aatar, herb',
    turkishName: 'Zahter, Karabaş Kekik, Sater, Zater',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 587,
    latinName: 'Thymus sp.',
    englishName: 'Thyme, herb',
    turkishName: 'Kekik',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 586,
    latinName: 'Thymus serpyllum L.',
    englishName: 'Creeping Thyme, herb',
    turkishName: 'Yabani kekik',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 409,
    latinName: 'Origanum heracleoticum L.',
    synonyms: 'Origanum vulgare subsp. hirtum',
    englishName: 'Oregano, herb',
    turkishName: 'İstanbul kekiği',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 411,
    latinName: 'Origanum onites L.',
    synonyms: 'Origanum smyrnaeum',
    englishName: 'Oregano, herb',
    turkishName: 'İzmir Kekiği',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 410,
    latinName: 'Origanum majorana L.',
    englishName: 'Marjoram, herb',
    turkishName: 'Mercanköşk',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 412,
    latinName: 'Origanum vulgare L.',
    englishName: 'Oregano, herb',
    turkishName: 'Güveyotu, Keklikotu',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 335,
    latinName: 'Lavandula angustifolia Miller',
    englishName: 'Lavender / Flowers',
    turkishName: 'Lavanta',
    usedPart: 'Çiçek',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 336,
    latinName: 'Lavandula cariensis, Lavandula stoechas',
    englishName: 'French Lavender',
    turkishName: 'Karabaş Otu',
    usedPart: 'Çiçek Durumu',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 373,
    latinName: 'Mentha piperita L.',
    englishName: 'Peppermint / Leaves',
    turkishName: 'Tıbbi Nane',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 372,
    latinName: 'Mentha longifolia, Mentha rotundifolia',
    englishName: 'Mint / Herb',
    turkishName: 'Tüylü nane, nane',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 369,
    latinName: 'Melissa officinalis L.',
    englishName: 'Lemon Balm / Leaves',
    turkishName: 'Melisa, Oğulotu',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 523,
    latinName: 'Rosmarinus officinalis L.',
    englishName: 'Rosemary, leaves',
    turkishName: 'Biberiye, Kuşdili',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 398,
    latinName: 'Ocimum basilicum L.',
    englishName: 'Basil, Sweet basil / herb',
    turkishName: 'Fesleğen',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 399,
    latinName: 'Ocimum basilicum L.',
    englishName: 'Basil, Sweet basil / Seed',
    turkishName: 'Fesleğen',
    usedPart: 'Tohum (ekstresi/ekstraktı hariç)',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 440,
    latinName: 'Pimpinella anisum L.',
    englishName: 'Aniseed, fruit',
    turkishName: 'Anason',
    usedPart: 'Meyve, Tohum',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 257,
    latinName: 'Foeniculum vulgare Mill.',
    synonyms: 'Foeniculum dulce Mill., Foeniculum piperitum',
    englishName: 'Fennel / Fruit, fennel seed',
    turkishName: 'Rezene',
    usedPart: 'Meyve, tohum',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    warnings: 'Etikette "4 yaş altı çocuklar tarafından kullanılmamalıdır." ifadesi yer almalıdır.'
  },
  {
    siraNo: 594,
    latinName: 'Trigonella foenum-graecum L.',
    englishName: 'Fenugreek / Seeds',
    turkishName: 'Çemen / Buyotu / Boyotu',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 198,
    latinName: 'Cuminum cyminum L.',
    englishName: 'Cumin, fruit, cumin seed',
    turkishName: 'Kimyon',
    usedPart: 'Meyve, tohum',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 191,
    latinName: 'Coriandrum sativum L.',
    englishName: 'Coriander / Leaves, fruit',
    turkishName: 'Kişniş',
    usedPart: 'Yaprak, Meyve, Tohum',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 5,
    latinName: 'Achillea millefolium L.',
    englishName: 'Yarrow / Flowers',
    turkishName: 'Civanperçemi',
    usedPart: 'Çiçek',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 6,
    latinName: 'Achillea millefolium L.',
    englishName: 'Yarrow / Herb',
    turkishName: 'Civanperçemi',
    usedPart: 'Toprak üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 126,
    latinName: 'Calendula officinalis L.',
    englishName: 'Pot marigold, flowers',
    turkishName: 'Aynısefa / aynısafa',
    usedPart: 'Çiçek',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    warnings: 'Etikette "Hamileler ve emzirenler tarafından kullanılmamalıdır." uyarısı bulunmalıdır.'
  },
  {
    siraNo: 307,
    latinName: 'Hypericum perforatum L.',
    englishName: 'St. John\'s Wort, herb',
    turkishName: 'Binbirdelik Otu / Sarı Kantaron',
    usedPart: 'Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 365,
    latinName: 'Matricaria recutita L.',
    synonyms: 'M. chamomilla',
    englishName: 'Camomile / Flowers, herb',
    turkishName: 'Mayıs Papatyası',
    usedPart: 'Çiçek, Toprak Üstü',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 231,
    latinName: 'Echinacea purpurea (L.) Moench',
    synonyms: 'Brauneria purpurea, Rudbeckia purpurea',
    englishName: 'Echinacea / Herb, root',
    turkishName: 'Ekinazeya, Ekinezya',
    usedPart: 'Toprak üstü, rizom, kök',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    warnings: 'Etiketinde: "12 yaş altı çocuklar tarafından kullanılmamalıdır. Bağışıklığı baskılayıcı ilaçlarla birlikte kullanılmamalıdır." uyarısı zorunludur.'
  },
  {
    siraNo: 201,
    latinName: 'Curcuma longa L.',
    synonyms: 'Curcuma domestica',
    englishName: 'Turmeric / Rhizome',
    turkishName: 'Zerdeçöp, Zerdeçal',
    usedPart: 'Rizom, Kök',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 630,
    latinName: 'Zingiber officinale Roscoe',
    englishName: 'Ginger, rhizome, ginger root',
    turkishName: 'Zencefil',
    usedPart: 'Rizom, Kök',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 236,
    latinName: 'Elettaria cardamomum (L.) Maton',
    englishName: 'Cardamom / Fruit',
    turkishName: 'Kakule',
    usedPart: 'Meyve',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 166,
    latinName: 'Cinnamomum sp.',
    englishName: 'Cinnamon / Bark, flowers',
    turkishName: 'Tarçın',
    usedPart: 'Kabuk, Çiçek',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 247,
    latinName: 'Eugenia caryophyllata Thunb.',
    synonyms: 'Syzygium aromaticum',
    englishName: 'Clove / Buds',
    turkishName: 'Karanfil',
    usedPart: 'Çiçek Tomurcuğu',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 423,
    latinName: 'Papaver somniferum L.',
    englishName: 'Poppy',
    turkishName: 'Haşhaş',
    usedPart: 'Tohum Kısımları',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    conditions: 'Yalnızca tohum kısımları gıda amaçlı serbesttir. Kapsül ve saplar devlet tekelindedir.'
  },
  {
    siraNo: 275,
    latinName: 'Glycyrrhiza glabra L.',
    englishName: 'Licorice / Root',
    turkishName: 'Meyan Kökü',
    usedPart: 'Kök',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 276,
    latinName: 'Glycyrrhiza glabra L.',
    englishName: 'Licorice / Juice',
    turkishName: 'Meyan Balı',
    usedPart: 'Ekstrakt',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 35,
    latinName: 'Aloe vera (L.) Burm.f.',
    synonyms: 'Aloe barbadensis Mill., Aloe vulgaris Lam.',
    englishName: 'Aloe vera gel',
    turkishName: 'Aloe vera, Sarısabır',
    usedPart: 'Taze yaprakların parankima hücrelerinden elde edilen renksiz yapışkan jel (Aloe vera jel)',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    conditions: 'Bileşimde en fazla 10 ppm toplam antrakinon bulunabilir. Hamileler ve 12 yaş altı kullanamaz.',
    footnoteRefs: [8]
  },
  {
    siraNo: 141,
    latinName: 'Cassia acutifolia Delile',
    synonyms: 'Cassia senna L., Senna alexandrina Mill.',
    englishName: 'Senna, Alexandrian senna / Leaf',
    turkishName: 'Sinameki, İskenderiye sinamekisi',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    conditions: 'Günlük alımda toplam antranoitler (sennozit B) 18 mg\'dan fazla olamaz. 15 günden fazla kullanılmaz, hamile/12 yaş altı yasak.'
  },
  {
    siraNo: 14,
    latinName: 'Aesculus hippocastanum L.',
    englishName: 'Horse-Chestnut / Bark',
    turkishName: 'At Kestanesi',
    usedPart: 'Gövde Kabuğu',
    status: 'P',
    category: 'Tıbbi & Aromatik',
    conditions: 'Ekstresi hariç, sadece çaylarda kullanılabilir. Hamile, emziren ve 18 yaş altı kullanamaz.'
  },
  {
    siraNo: 588,
    latinName: 'Tilia sp.',
    englishName: 'Lime, flowers, leaves',
    turkishName: 'Ihlamur',
    usedPart: 'Çiçek, Yaprak',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 521,
    latinName: 'Rosa canina L.',
    synonyms: 'Rosa acanthina',
    englishName: 'Rose Hip, dog rose / fruits, seed oil',
    turkishName: 'Kuşburnu',
    usedPart: 'Meyve, Tohum yağı',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 602,
    latinName: 'Urtica sp.',
    englishName: 'Nettle / Herb, leaves, seed',
    turkishName: 'Isırgan',
    usedPart: 'Toprak Üstü, Yaprak, Tohum',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 603,
    latinName: 'Urtica sp.',
    englishName: 'Nettle / Root',
    turkishName: 'Isırgan',
    usedPart: 'Kök',
    status: 'P',
    category: 'Tıbbi & Aromatik'
  },
  {
    siraNo: 134,
    latinName: 'Capparis sp.',
    englishName: 'Cappary, flower buds and fruits',
    turkishName: 'Kapari',
    usedPart: 'Çiçek tomurcuğu ve meyveleri (Kurutulmuş çay, macun, toz veya takviye)',
    status: 'N',
    category: 'Tıbbi & Aromatik',
    warnings: 'YASAKLI: Çay, toz, macun veya takviye edici gıda olarak satışı ve tüketimi yasaktır. (Yalnızca salamura ve konserve gıda serbesttir)',
    banReason: 'Çiğ ve işlenmemiş çiçek tomurcukları yüksek konsantrasyonda tahriş edici kükürtlü glikozinolatlar (glukokapparin) ve acı bileşikler içerir. Takviye veya çay şeklinde yoğun alındığında mide-bağırsak mukozasında kanamalı tahrişe ve toksisiteye yol açar. Ancak geleneksel salamura, sirke veya ısıl işlemle (reçel, konserve) toksik acılık parçalandığında sofra gıdası olarak tüketilmesi uygundur.',
    footnoteRefs: [5]
  },

  // --- MEYVELER, YEMİŞLER & AĞAÇSI BİTKİLER ---
  {
    siraNo: 403,
    latinName: 'Olea europea L.',
    synonyms: 'Olea alba Lam., Olea hispanica Mill.',
    englishName: 'Olive, leaf',
    turkishName: 'Zeytin',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 404,
    latinName: 'Olea europea L.',
    englishName: 'Olive',
    turkishName: 'Zeytin',
    usedPart: 'Meyveden elde edilen yağ (Natürel sızma zeytinyağı)',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 496,
    latinName: 'Punica granatum L.',
    englishName: 'Pomegranate peel',
    turkishName: 'Nar',
    usedPart: 'Pericarpium - Meyve Kabuğu',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 497,
    latinName: 'Punica granatum L.',
    englishName: 'Pomegranate Bark',
    turkishName: 'Nar Ağacı Kabuğu',
    usedPart: 'Ağaç Kabuğu (Gövde ve kök kabuğu)',
    status: 'N',
    category: 'Meyve & Yemiş',
    warnings: 'YASAKLI: Nar ağacı gövde/kök kabuğunun gıda, çay veya takviye olarak tüketimi kesinlikle yasaktır.',
    banReason: 'Kabuk dokusunda yoğun miktarda "peletiyerin" (pelletierine) ve izopeletiyerin piperidin alkaloidleri bulunur. Bu zehirli alkaloidler görme sinirlerinde felç ve körlük riski, kramplar, şiddetli baş dönmesi ve merkezi sinir sistemi çökmesine yol açar. Narın meyvesi, suyu ve nar ekşisi ise son derece güvenli ve yasaldır.'
  },
  {
    siraNo: 499,
    latinName: 'Punica granatum L.',
    englishName: 'Pomegranate',
    turkishName: 'Nar',
    usedPart: 'Tohumdan (çekirdek) elde edilen sıvı sabit yağı',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 255,
    latinName: 'Ficus carica L.',
    englishName: 'Fig tree / Fruit',
    turkishName: 'İncir',
    usedPart: 'Meyve',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 480,
    latinName: 'Prunus dulcis D.A.Webb',
    synonyms: 'Prunus amygdalus var. dulcis',
    englishName: 'Almond / Seed',
    turkishName: 'Badem',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Meyve & Yemiş',
    conditions: 'Hidrosiyanik asit miktarının 35,0 mg/kg\'ı aşmaması koşulu ile kullanılabilir.'
  },
  {
    siraNo: 481,
    latinName: 'Prunus armeniaca L.',
    synonyms: 'Amygdalus armeniaca Dumort.',
    englishName: 'Apricot / Seed',
    turkishName: 'Kayısı',
    usedPart: 'Tohum, Çekirdek içi',
    status: 'P',
    category: 'Meyve & Yemiş',
    conditions: 'Hidrosiyanik asit miktarı 35,0 mg/kg\'ı aşmamalıdır.'
  },
  {
    siraNo: 482,
    latinName: 'Prunus armeniaca L.',
    englishName: 'Apricot, fruit',
    turkishName: 'Kayısı',
    usedPart: 'Meyve',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 318,
    latinName: 'Juglans regia L.',
    englishName: 'Walnut, leaf',
    turkishName: 'Ceviz',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 319,
    latinName: 'Juglans regia L.',
    englishName: 'Walnut, seeds',
    turkishName: 'Ceviz',
    usedPart: 'Tohum',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 320,
    latinName: 'Juglans regia L.',
    englishName: 'Walnut, hull',
    turkishName: 'Ceviz Yeşil Kabuğu',
    usedPart: 'Meyve Dış Yeşil Kabukları',
    status: 'N',
    category: 'Meyve & Yemiş',
    warnings: 'YASAKLI: Cevizin yeşil etli dış kabuklarının gıda, çay veya ekstre olarak tüketimi yasaktır.',
    banReason: 'Yeşil taze kabuk yoğun miktarda "juglon" (5-hidroksi-1,4-naftokinon) ve sert polifenolik tanenler içerir. Juglon güçlü bir sitotoksik (hücre öldürücü) ve mutajenik ajandır; ağızdan alındığında mide-bağırsak mukozasında kanamalı tahrişe, karaciğer hasarına ve böbrek yetmezliğine yol açabilir. Cevizin içi (meyvesi) ise tamamen yasaldır.'
  },
  {
    siraNo: 384,
    latinName: 'Morus alba L.',
    englishName: 'Mulberry, leaves',
    turkishName: 'Dut',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 385,
    latinName: 'Morus alba L.',
    englishName: 'Mulberry, fruit',
    turkishName: 'Dut',
    usedPart: 'Meyve',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 623,
    latinName: 'Vitis vinifera L.',
    englishName: 'Grape, leaves, fruit, seeds, grape skin',
    turkishName: 'Üzüm',
    usedPart: 'Yaprak, Meyve, Tohum, Meyve kabuğu',
    status: 'P',
    category: 'Meyve & Yemiş'
  },
  {
    siraNo: 442,
    latinName: 'Pinus brutia Tenore',
    englishName: 'Turkish pine / Green cones',
    turkishName: 'Kızılçam',
    usedPart: 'Yeşil (olgunlaşmamış) kozalakların suda kaynatılması sonucu elde edilen sıvı ürün',
    status: 'P',
    category: 'Meyve & Yemiş',
    conditions: 'HMF limitlerine uygun olmalı. Hamileler ve 6 yaş altı çocuklar doktora danışmalıdır.',
    footnoteRefs: [10]
  },
  {
    siraNo: 443,
    latinName: 'Pinus brutia Tenore',
    englishName: 'Turkish pine / Resin',
    turkishName: 'Kızılçam Reçinesi',
    usedPart: 'Reçine',
    status: 'N',
    category: 'Meyve & Yemiş',
    warnings: 'YASAKLI: Çam reçinesinin gıda olarak doğrudan veya çay/şurup halinde tüketimi yasaktır.',
    banReason: 'Ham çam reçinesi insan sindirim sisteminde emilemeyen ve parçalanamayan diterpenik reçine asitleri barındırır. Tüketildiğinde böbrek glomerüllerinde birikerek akut nefrit (böbrek iltihabı ve tübüler tıkanma), mide erozyonu ve sistemik alerjik reaksiyonlara sebep olur. (Yeşil çam kozalağı şurubu ise Dipnot 10 kuralıyla yasaldır).'
  },

  // --- SEBZELER (Vegetables) ---
  {
    siraNo: 33,
    latinName: 'Allium sativum L.',
    englishName: 'Garlic / Bulb',
    turkishName: 'Sarımsak',
    usedPart: 'Soğanı',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 30,
    latinName: 'Allium cepa L.',
    englishName: 'Onion / Bulb',
    turkishName: 'Soğan',
    usedPart: 'Soğanı',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 31,
    latinName: 'Allium cepa L.',
    englishName: 'Onion / Seed',
    turkishName: 'Soğan Tohumu',
    usedPart: 'Tohum',
    status: 'N',
    category: 'Sebze',
    warnings: 'YASAKLI: Soğan tohumunun gıda, çay veya takviye edici ürün olarak satışı ve tüketimi yasaktır.',
    banReason: 'Soğan tohumları yüksek oranda tahriş edici kükürtlü disülfitler ve hemolitik saponinler barındırır. Tohum şeklinde alındığında kırmızı kan hücrelerini parçalama (hemoliz) ve akut bağırsak spazmı oluşturma riski nedeniyle Bakanlık tarafından gıdada yasaklanmıştır (Soğanın yumrusu ise tamamen yasaldır).'
  },
  {
    siraNo: 354,
    latinName: 'Lycopersicon esculentum Mill.',
    synonyms: 'Solanum lycopersicum L.',
    englishName: 'Tomato',
    turkishName: 'Domates',
    usedPart: 'Olgun meyveler, olgun meyvelerden elde edilen ekstreler',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 136,
    latinName: 'Capsicum annuum L.',
    synonyms: 'Capsicum frutescens L.',
    englishName: 'Paprika, Cayenne pepper / Fruit',
    turkishName: 'Kırmızı Biber, paprika',
    usedPart: 'Meyve',
    status: 'P',
    category: 'Sebze',
    conditions: 'Ekstresi takviye edici gıdalarda kullanılamaz.'
  },
  {
    siraNo: 217,
    latinName: 'Daucus carota L.',
    englishName: 'Carrot / Seeds, root',
    turkishName: 'Havuç',
    usedPart: 'Tohum, Kök',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 218,
    latinName: 'Daucus carota ssp. sativus var. atrorubens',
    englishName: 'Black carrot / Root',
    turkishName: 'Siyah havuç',
    usedPart: 'Kök',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 567,
    latinName: 'Spinacia oleracea L.',
    englishName: 'Spinach / Leaves',
    turkishName: 'Ispanak',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 474,
    latinName: 'Portulaca oleracea L.',
    englishName: 'Purslane / Herb, leaves',
    turkishName: 'Semizotu',
    usedPart: 'Toprak üstü, Yaprak (Ekstresi hariç)',
    status: 'P',
    category: 'Sebze'
  },
  {
    siraNo: 213,
    latinName: 'Cynara scolymus L.',
    englishName: 'Artichoke / Leaves',
    turkishName: 'Enginar',
    usedPart: 'Yaprak',
    status: 'P',
    category: 'Sebze'
  },

  // --- MANTARLAR (Fungi / Mushrooms) ---
  {
    siraNo: 659,
    latinName: 'Morchella conica Pers.',
    englishName: 'Morel mushrooms / Whole or cut',
    turkishName: 'Kuzu Göbeği Mantarı',
    usedPart: 'Bütün veya parçalanmış halde kendisi (Ekstreleri Hariç)',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [6]
  },
  {
    siraNo: 660,
    latinName: 'Morchella elata Fr.',
    englishName: 'Morel mushrooms',
    turkishName: 'Kuzu Göbeği Mantarı',
    usedPart: 'Bütün veya parçalanmış halde kendisi (Ekstreleri Hariç)',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [6]
  },
  {
    siraNo: 651,
    latinName: 'Ganoderma lucidum (Curtis) P. Karst.',
    englishName: 'Reishi mushroom / whole, sliced and extract',
    turkishName: 'Ganoderma (Reişi) Mantarı',
    usedPart: 'Bütün veya parçalanmış halde kendisi, sporları ve ekstreleri',
    status: 'P',
    category: 'Mantar',
    conditions: 'Hem kendisi hem de gıda takviyesi formundaki ekstreleri onaylıdır.',
    footnoteRefs: [7]
  },
  {
    siraNo: 657,
    latinName: 'Lentinula edodes (Berk.) Pegler',
    englishName: 'Shiitake Mushroom',
    turkishName: 'Shiitake Mantarı',
    usedPart: 'Bütün veya parçalanmış halde kendisi ve kuru ekstre',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [7]
  },
  {
    siraNo: 652,
    latinName: 'Grifola frondosa (Dicks.) Gray',
    englishName: 'Maitake mushroom',
    turkishName: 'Maytake mantarı',
    usedPart: 'Bütün veya parçalanmış halde kendisi ve kuru ekstre',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [7]
  },
  {
    siraNo: 668,
    latinName: 'Pleurotus ostreatus (Jacq.) P. Kumm.',
    englishName: 'Oyster mushroom',
    turkishName: 'İstiridye mantarı',
    usedPart: 'Bütün veya parçalanmış halde kendisi (Ekstreleri Hariç)',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [6]
  },
  {
    siraNo: 634,
    latinName: 'Agaricus bisporus (J.E. Lange) Imbach',
    englishName: 'Button mushroom',
    turkishName: 'Şampiyon Mantarı (Kültür Mantarı)',
    usedPart: 'Bütün veya parçalanmış halde kendisi (ekstreleri en çok %4 çorba ve soslarda)',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [6]
  },
  {
    siraNo: 677,
    latinName: 'Tuber aestivum Vittad.',
    englishName: 'Summer truffle, black truffle',
    turkishName: 'Domalan mantarı (Yaz Trüfü)',
    usedPart: 'Bütün veya parçalanmış halde kendisi (Ekstreleri Hariç)',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [6]
  },
  {
    siraNo: 680,
    latinName: 'Tuber melanosporum Vittad.',
    englishName: 'Period Truffle / whole or fragmented',
    turkishName: 'Siyah Domalan (Kara Trüf)',
    usedPart: 'Bütün veya parçalanmış halde kendisi (Ekstreleri Hariç)',
    status: 'P',
    category: 'Mantar',
    footnoteRefs: [6]
  },

  // --- KRİTİK YASAKLI / KISITLI BİTKİLER (NEDEN YASAKLANDIĞI GEREKÇELERİYLE) ---
  {
    siraNo: 428,
    latinName: 'Peganum harmala L.',
    synonyms: 'Harmala peganum Crantz.',
    englishName: 'Esfand, Peganum, Seed',
    turkishName: 'Üzerlik Tohumu',
    usedPart: 'Tohum',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Gıda, çay ve gıda takviyesi olarak üretimi ve satışı kesinlikle yasaktır.',
    banReason: 'Tohumlarında çok yüksek oranda "harmin", "harmalin" ve "tetrahidroharmin" isimli beta-karbolin alkaloidleri bulunur. Bu kimyasallar güçlü merkezi sinir sistemi uyarıcısı ve Monoamin Oksidaz İnhibitörüdür (MAOI). Tüketildiğinde halüsinasyon, bilinç kaybı, titreme, tansiyon krizleri ve rahim kasılmalarına yol açarak zehirlenmeye sebep olduğundan yasaklanmıştır.'
  },
  {
    siraNo: 7,
    latinName: 'Acorus calamus L.',
    englishName: 'Sweet Sedge, Sweet Flag / Rhizome',
    turkishName: 'Eğirkökü (Hazambelan)',
    usedPart: 'Rizom (Kök/Köksap)',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Gıda ve takviye edici ürünlerde kullanımı tamamen yasaklanmıştır.',
    banReason: 'Uçucu yağında yüksek miktarda "beta-asaron" (β-asarone) maddesi bulunur. Toksikolojik araştırmalarda beta-asaronun mutajenik (DNA yapısını bozan) ve kanserojen (özellikle bağırsak ve karaciğer tümörlerine yol açan) etkisi kesinleştiği için insan tüketimine yasaklanmıştır.'
  },
  {
    siraNo: 12,
    latinName: 'Adiantum capillus-veneris L.',
    synonyms: 'Adiantum africanum R. Br.',
    englishName: 'Southern maidenhair fern / Herb',
    turkishName: 'Baldırıkara, Venüssaçı',
    usedPart: 'Toprak üstü',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Gıda ve takviye edici ürünlerde kullanılamaz.',
    banReason: 'Eğrelti otu familyasına ait olup vücuttaki B1 vitaminini (tiamin) parçalayan zararlı "tiaminaz" enzimleri ve toksik tanninler içerir. Kronik tüketimde sinir sistemi hasarına ve metabolik yetmezliğe yol açması nedeniyle gıdalarda yasaklanmıştır.'
  },
  {
    siraNo: 74,
    latinName: 'Arnica montana L.',
    englishName: 'Arnica',
    turkishName: 'Arnika (Dağ Öküzgözü)',
    usedPart: 'Çiçek / Kök',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Dahili tüketimi (ağızdan yutulması, çayı veya gıdası) kesinlikle yasaktır.',
    banReason: 'İçerdiği "helenalin" laktonu doğrudan kalp kası lifleri üzerinde toksik etki yapar. Ağızdan alındığında mide-bağırsak delinmesi, iç kanama, ölümcül kalp ritim bozuklukları (aritmi) ve kardiyak felce yol açar. Yalnızca cilt üzerine sürülen harici kremlerde kullanılır; ağızdan gıda olarak alınamaz.'
  },
  {
    siraNo: 78,
    latinName: 'Artemisia annua L.',
    englishName: 'Annual wormwood, sweet annie / Herb',
    turkishName: 'Peygamber süpürgesi, Tatlı pelin',
    usedPart: 'Toprak üstü',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Çay veya gıda takviyesi olarak kontrolsüz tüketimi yasaktır.',
    banReason: 'Yüksek dozda nörotoksik "tujon" ve kontrolsüz artemisinin türevleri içerir. Beyin hücrelerinde aşırı uyarılmaya bağlı epileptik nöbetler, akut böbrek yetmezliği ve karaciğer hasarına neden olabilmektedir.'
  },
  {
    siraNo: 91,
    latinName: 'Asphodelus albus Mill.',
    englishName: 'White Asphodel',
    turkishName: 'Çiriş Otu (Kökü)',
    usedPart: 'Kök, yumru',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Kök ve yumrusunun gıdada tüketimi yasaktır.',
    banReason: 'Kök yumruları yüksek miktarda kolşisin benzeri tahriş edici kristaller ve serbest antrakinonlar içerir. Böbrek tübüllerini tahrip ederek kanlı idrar, şiddetli ishal ve zehirlenmeye sebep olur.'
  },
  {
    siraNo: 206,
    latinName: 'Cyclamen sp.',
    englishName: 'Cyclamen / Tuber',
    turkishName: 'Topalak, Siklamen (Tavşankulağı)',
    usedPart: 'Yumru',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Yumruları zehirli olup gıdada kullanılamaz.',
    banReason: 'Yumruları "siklamin" adı verilen çok kuvvetli bir triterpenik saponin zehiri içerir. Siklamin kırmızı kan hücrelerini parçalar (şiddetli hemoliz), bağırsak mukozasını deler, kusma, kramplar ve solunum felcine yol açarak ölüme neden olabilir.'
  },
  {
    siraNo: 219,
    latinName: 'Delphinium ajacis L.',
    englishName: 'Larkspur',
    turkishName: 'Bahçe Hezareni',
    usedPart: 'Tohum, toprak üstü',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Tohumu ve bitkisi ölümcül toksinler içerdiğinden yasaktır.',
    banReason: '"Delifinin" ve "ajasin" başta olmak üzere akonitin benzeri diterpen alkaloidleri içerir. Bu zehirler sinir-kas kavşağını felç eder, kalp atışını tehlikeli şekilde yavaşlatır, tansiyonu aniden düşürür ve solunum durmasına yol açar.'
  },
  {
    siraNo: 226,
    latinName: 'Dipteryx odorata (Aubl.) Willd.',
    englishName: 'Tonka Bean, seeds',
    turkishName: 'Tonka Fasulyesi',
    usedPart: 'Tohum',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Tohumunun gıdalarda ve takviyelerde kullanımı yasaktır.',
    banReason: 'Tohum ağırlığının %3 ila %10\'una varan oranda aşırı yoğun "kumarin" içerir. Kumarin karaciğer hücrelerini nekroza uğratarak akut hepatotoksisiteye (karaciğer yetmezliği) ve kanın pıhtılaşmasını durdurarak iç organ kanamalarına yol açar.'
  },
  {
    siraNo: 245,
    latinName: 'Erythroxylon sp.',
    englishName: 'Coca leaves',
    turkishName: 'Koka',
    usedPart: 'Yaprak',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Üretimi, ithalatı, satışı ve gıdada kullanımı tamamen yasaktır.',
    banReason: 'Yapraklarında uyuşturucu ve bağımlılık yapıcı "kokain" alkaloidi bulunur. Beyin damarlarında tıkanma, kalp krizi, aşırı taşikardi, paranoya ve yüksek ölümcül risk taşır.'
  },
  {
    siraNo: 452,
    latinName: 'Piper methysticum G.Forst.',
    englishName: 'Kava Kava, rhizome',
    turkishName: 'Kava Kava',
    usedPart: 'Rizom',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Piyasaya arzı, ithalatı ve gıdada kullanımı yasaklanmıştır.',
    banReason: 'İçerdiği "kavalakton" türevleri karaciğerde sitokrom P450 enzimlerini bloke ederek karaciğer hücrelerinde hızlı nekroza (fulminan hepatit / karaciğer yetmezliği) ve karaciğer nakli gerektiren ölümcül hasarlara yol açtığı için Dünya Sağlık Örgütü ve Bakanlığımızca yasaklanmıştır.'
  },
  {
    siraNo: 532,
    latinName: 'Salvia divinorum Epling & Játiva',
    englishName: 'Diviner\'s sage / Herb and leaves',
    turkishName: 'Falcı Adaçayı (Diviner Çayı)',
    usedPart: 'Toprak üstü, Yaprak',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Kesinlikle yasaklı narkotik bitkiler arasındadır.',
    banReason: 'Yapraklarında bilinen en kuvvetli doğal halüsinojen olan "Salvinorin A" maddesi bulunur. Beyindeki kappa-opioid reseptörlerini aktive ederek derin şuur kaybı, panik krizleri, deliryum ve motor fonksiyon kaybına yol açar.'
  },
  {
    siraNo: 627,
    latinName: 'Withania somnifera (L.) Dunal',
    synonyms: 'Withania microphysalis, Physalis somnifera',
    englishName: 'Ashwagandha, Indian ginseng / herb, root',
    turkishName: 'Aşvaganda (Hint Ginsengi)',
    usedPart: 'Toprak üstü, Kök',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: T.C. Tarım ve Orman Bakanlığı resmi listesinde gıda ve takviye edici gıda amaçlı kullanımı yasaktır.',
    banReason: 'İçerdiği "vitanolit" (withanolides) steroid laktonlarının karaciğer toksisitesini tetiklemesi, tiroid hormonu salgısını kontrolsüz yükseltmesi, karaciğer enzimlerini (ALT/AST) bozması ve gebelerde erken doğumu/düşüğü tetikleme riski nedeniyle Bakanlık resmi listesinde yasaklı (negatif) olarak sınıflandırılmıştır.'
  },
  {
    siraNo: 421,
    latinName: 'Papaver somniferum L.',
    englishName: 'Opium poppy, capsule',
    turkishName: 'Haşhaş Kapsülü (Kabuğu)',
    usedPart: 'Kapsül / Meyve Kabuğu',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Kapsül ve bitki özsuyunun gıdada satışı yasaktır (Sadece tohumu yasaldır).',
    banReason: 'Kapsül dokusunda morfin, kodein, tebain ve papaverin gibi güçlü narkotik uyuşturucu opiat alkaloidleri bulunur. Solunum merkezini baskılayarak komaya ve ölüme yol açma riski vardır. T.C. mevzuatında sadece tohumu (Sıra 420 - gıda amaçlı) yasaldır, kapsülü ise uyuşturucu mevzuatına tabidir.'
  },
  {
    siraNo: 85,
    latinName: 'Atropa belladonna L.',
    englishName: 'Deadly nightshade',
    turkishName: 'Güzelavrat Otu',
    usedPart: 'Tüm bitki, yaprak ve meyveleri',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Son derece zehirli ve ölümcül bir bitkidir.',
    banReason: 'Yüksek dozda "atropin", "hiyosiyamin" ve "skopolamin" antikolinerjik tropan alkaloidleri içerir. Kalp atışlarını aşırı hızlandırır (taşikardi), göz bebeklerini büyüterek körlüğe, şiddetli deliryuma, yüksek ateşe ve solunum yetmezliğine neden olarak ölümle sonuçlanır.'
  },
  {
    siraNo: 188,
    latinName: 'Conium maculatum L.',
    englishName: 'Poison hemlock',
    turkishName: 'Baldıran Otu (Zehirli Baldıran)',
    usedPart: 'Tüm bitki, gövde ve tohumları',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Tarihin en bilinen ölümcül zehirli bitkilerindendir.',
    banReason: '"Koniin" (coniine) ve konhidrin gibi periferik sinir zehirleri içerir. Nikotinik asetilkolin reseptörlerini bloke ederek felç başlatır; zihin tamamen açıkken göğüs ve diyafram kaslarını felç edip nefes darlığından boğularak ölüme yol açar.'
  },
  {
    siraNo: 224,
    latinName: 'Digitalis purpurea L.',
    englishName: 'Foxglove',
    turkishName: 'Yüksükotu',
    usedPart: 'Yaprak ve tüm bitki',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Miligramlık dozlarda bile kalbi durdurabilen ölümcül kardiyotoksin içerir.',
    banReason: '"Dijitoksin" ve "digoksin" adlı güçlü kardiyak glikozitler barındırır. Hücrelerde sodyum-potasyum pompasını kilitleyerek kalp atımını ölümcül seviyede bozar (ventriküler fibrilasyon) ve anında kalp durmasına neden olur. Gıda olarak kullanılması imkansızdır.'
  },
  {
    siraNo: 366,
    latinName: 'Mandragora officinarum L.',
    englishName: 'Mandrake',
    turkishName: 'Adamotu (Kankurutan)',
    usedPart: 'Kök ve toprak üstü',
    status: 'N',
    category: 'Diğer',
    warnings: 'YASAKLI: Ağır zehirlenme ve halüsinasyon riski taşır.',
    banReason: 'Köklerinde yüksek oranda skopolamin, atropin ve mandragorin alkaloidleri bulunur. Beyin fonksiyonlarını felç eder, derin komaya, geçici hafıza kaybına ve solunum durmasına neden olur.'
  }
];

// Helper search function
export function searchOfficialPlants(
  query: string,
  filterStatus?: 'ALL' | 'P' | 'N',
  category?: string
): OfficialPlant[] {
  const cleanQuery = query.toLowerCase().trim();

  return OFFICIAL_PLANT_DATABASE.filter((plant) => {
    // Status filter
    if (filterStatus && filterStatus !== 'ALL' && plant.status !== filterStatus) {
      return false;
    }

    // Category filter
    if (category && category !== 'Tümü' && plant.category !== category) {
      return false;
    }

    // Text search
    if (!cleanQuery) return true;

    const matchesName =
      plant.turkishName.toLowerCase().includes(cleanQuery) ||
      plant.latinName.toLowerCase().includes(cleanQuery) ||
      plant.englishName.toLowerCase().includes(cleanQuery) ||
      (plant.synonyms && plant.synonyms.toLowerCase().includes(cleanQuery)) ||
      plant.usedPart.toLowerCase().includes(cleanQuery) ||
      plant.siraNo.toString() === cleanQuery;

    return matchesName;
  });
}

// Quick status check helper for any plant/crop name
export function checkPlantLegalStatus(cropOrPlantName: string): {
  found: boolean;
  plant?: OfficialPlant;
  message: string;
} {
  const normalized = cropOrPlantName.toLowerCase().trim();

  const exact = OFFICIAL_PLANT_DATABASE.find(
    (p) =>
      p.turkishName.toLowerCase().includes(normalized) ||
      p.latinName.toLowerCase().includes(normalized) ||
      normalized.includes(p.turkishName.toLowerCase().split(',')[0].trim())
  );

  if (!exact) {
    return {
      found: false,
      message: `"${cropOrPlantName}" Bakanlık resmi Yasal/Yasaklı bitki listesinde doğrudan bulunamadı veya farklı bir Latince sinonim ile kayıtlı olabilir.`
    };
  }

  if (exact.status === 'P') {
    return {
      found: true,
      plant: exact,
      message: `✅ YASAL (İZİNLİ) [Sıra No: ${exact.siraNo}]: ${exact.turkishName} (${exact.latinName}). Kullanılan Kısım: ${exact.usedPart}. ${exact.conditions || 'Gıda, çay ve tarımsal üretim amaçlı kullanımı mevzuata uygundur.'}`
    };
  } else {
    const banText = exact.banReason ? `\n⛔ NEDEN YASAKLANDI?: ${exact.banReason}` : '';
    return {
      found: true,
      plant: exact,
      message: `⛔ YASAKLI (KISITLI) [Sıra No: ${exact.siraNo}]: ${exact.turkishName} (${exact.latinName}). Kullanılan Kısım: ${exact.usedPart}. ${exact.warnings || 'Gıda veya takviye amaçlı kullanımı yasaklanmıştır.'}${banText}`
    };
  }
}
