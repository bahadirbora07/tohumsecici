import { FieldProfile, SoilType } from '../types';
import {
  TURKEY_AGRICULTURAL_CITIES,
  detectLocationFromText,
  findLocationInfo,
} from '../data/turkeyLocations';
import { checkPlantLegalStatus, searchOfficialPlants, OFFICIAL_PLANT_UPDATE_DATE } from '../data/officialPlantList';

export interface AssistantResponseResult {
  text: string;
  hasChecklist?: boolean;
  actionButton?: {
    label: string;
    action: 'view_analysis' | 'define_field';
  };
  fieldUpdates?: Partial<FieldProfile>;
  suggestedQuickReplies?: string[];
}

// Clean text for matching
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .trim();
}

export function processUserChatMessage(
  message: string,
  currentField: FieldProfile
): AssistantResponseResult {
  const norm = normalizeText(message);

  // 1. GREETINGS & CASUAL HELLO (Emotional, warm, empathetic welcome)
  const isGreeting =
    /^(merhaba|merhabalar|selam|selamlar|selamün aleyküm|selamun aleykum|sa|as|günaydın|gunaydin|iyi günler|iyi gunler|iyi akşamlar|iyi aksamlar|kolay gelsin|hayırlı işler|hayirli isler|bereketli olsun)/i.test(
      norm
    ) ||
    norm === 'merhaba' ||
    norm === 'selam' ||
    norm === 'kolay gelsin' ||
    norm === 'selam aleyküm';

  if (isGreeting && norm.length < 35) {
    const greetingResponses = [
      'Ve aleyküm selam kıymetli çiftçi dostum! Hoş geldin, sefalar getirdin. Günün hayırlı, hasadın bol ve bereketli olsun. 🌾 Halin keyfin nasıl, tarlada işler nasıl gidiyor? Aklında hangi tohum veya tarla planı var, anlat bakalım dertleşelim.',
      'Merhaba bereket emekçisi dostum! Hoş geldin. Toprağa verilen her damla alın terinin değeri çok büyük. Bugün tarlan için en doğru, en kazançlı tohumu seçmeye ve aklındaki tüm soruları çözmeye hazırım. Hangi yöremizdensin, tarlan nerede?',
      'Selamlar hemşehrim! Tarlana gözümüz gibi bakmak için buradayım. Nasılsın, havalar sizin tarafta nasıl gidiyor? Toprağının yapısını veya bulunduğun il/ilçeyi söylersen, toprağına en yakışacak tohumları birlikte seçelim.',
    ];
    const randomReply =
      greetingResponses[Math.floor(Math.random() * greetingResponses.length)];

    return {
      text: randomReply,
      suggestedQuickReplies: [
        '📍 Konumumu ve tarlamı belirle',
        'Toprağım tınlı, buğday ekeceğim',
        'Kuraklığa dayanıklı tohum arıyorum',
        'Gübreleme nasıl olmalı?',
      ],
    };
  }

  // 2. HOW ARE YOU & WELL-BEING (Emotional connection)
  if (
    norm.includes('nasılsın') ||
    norm.includes('nasilsin') ||
    norm.includes('ne haber') ||
    norm.includes('naber') ||
    norm.includes('halin nasıl') ||
    norm.includes('nasılsınız')
  ) {
    return {
      text: 'Çok şükür dostum, çiftçimizin yanında olup toprağın sesini dinleyebildiğim her gün benim için bayram! Asıl sen nasılsın? Çiftçilik meşakkatli iş, bu sene şartlar seni yoruyor mu? Gel seninle tarlanın durumunu konuşup yükünü biraz hafifletelim.',
      suggestedQuickReplies: [
        'İyiyim çok şükür, tohum bakıyorum',
        'Kuraklık korkutuyor beni',
        'Masraflar çok arttı',
      ],
    };
  }

  // 3. GRATITUDE & THANKS
  if (
    norm.includes('teşekkür') ||
    norm.includes('tesekkur') ||
    norm.includes('sağol') ||
    norm.includes('sagol') ||
    norm.includes('allah razı') ||
    norm.includes('eyvallah') ||
    norm.includes('harikasın') ||
    norm.includes('çok iyi') ||
    norm.includes('cansın')
  ) {
    return {
      text: 'Cümlemizden Allah razı olsun hemşehrim! Alın terinize zeval gelmesin. Benim en büyük mutluluğum, sizin ambara bol mahsul koyabilmenizdir. Tarlanla ilgili ne zaman kafana bir şey takılsa ben buradayım. Bol kazançlı bir sezon dilerim!',
    };
  }

  // 4. EMOTIONS: WORRIES, DROUGHT, HIGH EXPENSES, HARD TIMES
  if (
    norm.includes('kurak') ||
    norm.includes('yağmur yağmıyor') ||
    norm.includes('yağış yok') ||
    norm.includes('masraf') ||
    norm.includes('gübre pahalı') ||
    norm.includes('gubre pahali') ||
    norm.includes('mazot') ||
    norm.includes('zarar') ||
    norm.includes('para kazanam') ||
    norm.includes('battık') ||
    norm.includes('canım sıkkın') ||
    norm.includes('korkuyorum')
  ) {
    return {
      text: 'Ah canım kardeşim, seni o kadar iyi anlıyorum ki... Toprakla uğraşmak dünyanın en onurlu ama bir o kadar da cefalı mesleği. Mazotun, gübrenin fiyatı belliyken bir de gökyüzü cömert davranmayınca insanın içi sızlıyor, bilmez miyim. Ama sakın umutsuzluğa kapılma; tam da bu zor seneler için az suyla yetinen, gübreyi ziyan etmeyen, kurağa kafa tutan dayanıklı çeşitlerimiz var (örneğin kuraklık şampiyonu Bayraktar 2000 buğday ve kurağa dirençli Azkan nohut). Riskleri sıfırlamak için gel tarlanın yerini ve toprağını netleştirelim, sana en az masraflı planı yapalım.',
      actionButton: {
        label: 'Kuraklığa Dayanıklı Tohumları Gör',
        action: 'view_analysis',
      },
      suggestedQuickReplies: [
        'Kıraç tarlam için kurak çeşitler',
        'Az gübre isteyen tohumlar',
        'Sulamasız tarlaya ne ekilir?',
      ],
    };
  }

  // 5. DETECT CITY AND DISTRICT IN USER MESSAGE
  const detectedLocation = detectLocationFromText(message);
  if (detectedLocation) {
    const { city, district, districtData } = detectedLocation;
    const altitude = districtData ? districtData.altitude : 850;
    const soilType: SoilType = districtData ? districtData.typicalSoil : 'tinli';

    const fieldUpdates: Partial<FieldProfile> = {
      city,
      district,
      altitude,
      soilType,
      soilMoisture: districtData ? districtData.soilMoistureAvg : 38,
      temperature: districtData ? districtData.temperatureAvg : 23,
      isDefined: true,
    };

    let reply = `Maşallah! **${city} / ${district}** bölgesini hemen kaydettim ve tarlana uyarladım. 📍\n\n`;
    if (districtData) {
      reply += `Bu yöremiz yaklaşık **${altitude} metre** rakıma sahiptir. ${districtData.climateNote}\n`;
      reply += `Toprak yapısı çoğunlukla **${soilType.toUpperCase()}** karakterdedir.\n\n`;
    }
    reply += `Bu iklim ve rakım koşullarına göre bölgenizde en yüksek dane dolumu sağlayan tohum çeşitlerini listeledim. Geçen sezon tarlanızda ne ekiliydi (mısır, buğday, nadas)?`;

    return {
      text: reply,
      fieldUpdates,
      actionButton: {
        label: `${city} İçin Tohum Önerilerini Gör`,
        action: 'view_analysis',
      },
      suggestedQuickReplies: [
        'Geçen yıl mısır ekiliydi',
        'Tarla bu yıl nadasaydı',
        'Sulama imkânım var',
        'Kıraç tarla, su yok',
      ],
    };
  }

  // 6. SOIL TYPE INQUIRY OR DECLARATION
  if (
    norm.includes('killi') ||
    norm.includes('tınlı') ||
    norm.includes('tinli') ||
    norm.includes('kumlu') ||
    norm.includes('kireçli') ||
    norm.includes('kirecli') ||
    norm.includes('humuslu')
  ) {
    let chosenSoil: SoilType = 'tinli';
    let soilComment = '';

    if (norm.includes('killi')) {
      chosenSoil = 'killi';
      soilComment =
        'Killi toprak ağır bünyelidir ancak besin maddelerini adeta bir kasa gibi tutar ve sıcağı muhafaza eder. Çatlamaya dikkat edilmeli, derin kök yapan çeşitler tercih edilmelidir.';
    } else if (norm.includes('kumlu')) {
      chosenSoil = 'kumlu';
      soilComment =
        'Kumlu toprak hafif ve çabuk ısınır ama suyu çabuk salar. Az su tüketen, saçak kökleri derine inen çeşitler ve organik madde takviyesi harikalar yaratır.';
    } else if (norm.includes('kireçli') || norm.includes('kirecli')) {
      chosenSoil = 'kirecli';
      soilComment =
        'Kireçli topraklarda fosfor ve demir kilitlenmesine dikkat edilmelidir. Kireç toleransı yüksek sert buğday ve nohut çeşitleri bu toprağı çok sever.';
    } else if (norm.includes('humuslu')) {
      chosenSoil = 'humuslu';
      soilComment =
        'Humuslu toprak altın değerindedir! Organik maddesi yüksek, su tutma kapasitesi muazzamdır. Yüksek verim potansiyeli olan elit çeşitlerle rekor hasat alınabilir.';
    } else {
      chosenSoil = 'tinli';
      soilComment =
        'Tınlı toprak ziraatın gözbebeğidir! Ne suyu tutamayacak kadar gevşektir ne de kökü boğacak kadar ağır. Tohumun kardeşlenmesi için en ideal dengededir.';
    }

    return {
      text: `Toprak yapını **${chosenSoil.toUpperCase()}** olarak güncelledim. ${soilComment}\n\nTarlanın rakımını da biliyorsan söyleyebilirsin veya hemen bu toprak için hazırladığım tohum portföyünü inceleyebilirsin.`,
      fieldUpdates: { soilType: chosenSoil, isDefined: true },
      actionButton: {
        label: `${chosenSoil.toUpperCase()} Toprak Analizini Gör`,
        action: 'view_analysis',
      },
      suggestedQuickReplies: [
        'Rakım 850 metre civarı',
        'Rakım 1100 metre yayla',
        'Hangi gübreyi vermeliyim?',
      ],
    };
  }

  // 7. ALTITUDE & FROST INQUIRIES
  const altitudeMatch = norm.match(/(\d{3,4})\s*(m|metre|rakım|rakim)/);
  if (altitudeMatch || norm.includes('rakım') || norm.includes('yayla') || norm.includes('ova')) {
    const parsedAlt = altitudeMatch ? parseInt(altitudeMatch[1], 10) : 1050;
    const isHigh = parsedAlt > 1000;

    let altitudeNote = isHigh
      ? `${parsedAlt} metre gibi yüksek rakımlarda kış donları sert geçer ve ilkbahar geç donları riski bulunur. Kışlık ekimde soğuğa dayanıklılık geni yüksek, vernalizasyon (soğuklama) ihtiyacını tamamlayabilen Bayraktar 2000 buğdayı veya Aydanhanım arpası tavsiye ederim.`
      : `${parsedAlt} metre rakım verimli bir ova/geçit seviyesidir. Vejetasyon süresi daha uzundur, erken hasat imkânı sunar ve verim potansiyeli çok yüksektir.`;

    return {
      text: `Rakım değerini **${parsedAlt} metre** olarak işledim. 🏔️\n\n${altitudeNote}\n\nTarlanın il veya ilçe bilgisini eklersen tam iklim eşlemesini de yapabilirim.`,
      fieldUpdates: { altitude: parsedAlt, isDefined: true },
      actionButton: {
        label: `${parsedAlt}m İçin Önerilen Tohumlar`,
        action: 'view_analysis',
      },
      suggestedQuickReplies: [
        'Ankara / Polatlı',
        'Tekirdağ / Hayrabolu',
        'Sivas / Şarkışla',
      ],
    };
  }

  // 8. T.C. TARIM BAKANLIĞI RESMİ BİTKİ LİSTESİ VE MEVZUAT SORGULAMA (16/07/2026 Güncellemesi)
  const isRegulatoryQuery =
    norm.includes('bitki listesi') ||
    norm.includes('pozitif') ||
    norm.includes('negatif') ||
    norm.includes('yasak') ||
    norm.includes('mevzuat') ||
    norm.includes('bakanlık') ||
    norm.includes('ekebilir miyim') ||
    norm.includes('yasal mı') ||
    norm.includes('kenevir') ||
    norm.includes('burçak') ||
    norm.includes('üzerlik') ||
    norm.includes('aloe vera') ||
    norm.includes('kapari') ||
    norm.includes('haşhaş') ||
    norm.includes('aşvaganda') ||
    norm.includes('ashwagandha') ||
    norm.includes('kava kava');

  if (isRegulatoryQuery) {
    const plantsToCheck = [
      'kenevir',
      'burçak',
      'üzerlik',
      'aloe vera',
      'kapari',
      'haşhaş',
      'aşvaganda',
      'buğday',
      'arpa',
      'nohut',
      'ayçiçeği',
      'çörekotu',
      'adaçayı',
      'çemen',
      'keten',
      'aspir',
      'kava kava',
    ];
    const matchedKeyword = plantsToCheck.find((p) => norm.includes(p));

    if (matchedKeyword) {
      const legalStatus = checkPlantLegalStatus(matchedKeyword);
      if (legalStatus.found && legalStatus.plant) {
        const p = legalStatus.plant;
        const statusText =
          p.status === 'P'
            ? `✅ **YASAL (İZİNLİ):** ${p.turkishName} (*${p.latinName}*) Bakanlığımızın resmi listesinde Sıra No: ${p.siraNo} altında YASAL olarak kayıtlıdır.\n\n• **İzinli Kısım (Drog):** ${p.usedPart}\n${p.conditions ? `• **Kullanım Kapsamı:** ${p.conditions}\n` : ''}${p.footnoteRefs ? `• **Resmi Dipnot:** Dipnot (${p.footnoteRefs.join(', ')}) kuralları geçerlidir.\n` : ''}\nTarımını yapmak, tohumunu ekmek ve gıda amaçlı üretmek mevzuata tamamen uygundur.`
            : `⛔ **DİKKAT: YASAKLI (KISITLI):** ${p.turkishName} (*${p.latinName}*) Bakanlığımızın resmi listesinde Sıra No: ${p.siraNo} altında YASAKLI olarak sınıflandırılmıştır.\n\n• **Yasaklı Kısım:** ${p.usedPart}\n• **Mevzuat Uyarısı:** ${p.warnings || 'Gıda veya takviye edici gıda amacıyla tüketimi ve piyasaya sunumu yasaklanmıştır.'}\n\n🛑 **NEDEN YASAKLANDI? (Sağlık ve Toksikoloji Gerekçesi):**\n${p.banReason || 'İçerdiği toksik bileşikler ve insan sağlığına yönelik ciddi riskler nedeniyle Bakanlığımızca yasaklanmıştır.'}\n\nBu bitkinin tohum veya drog satışında cezai müeyyidelerle karşılaşmamak için mevzuata dikkat edilmelidir.`;

        return {
          text: `📜 **T.C. Tarım ve Orman Bakanlığı Bitki Listesi (${OFFICIAL_PLANT_UPDATE_DATE}) Bilgisi:**\n\n${statusText}\n\nUygulamamızın alt menüsündeki **"Bitki Listesi"** sekmesinden tüm bitkilerin yasal/yasaklı durumlarını, yasaklanma gerekçelerini ve resmi dipnotları inceleyebilirsin.`,
          suggestedQuickReplies: [
            'Kenevir tohumu yasal mı?',
            'Burçak neden yasaklandı?',
            'Üzerlik tohumu neden yasak?',
            'Tarlam için tohum öner',
          ],
        };
      }
    }

    return {
      text: `📜 **T.C. Tarım ve Orman Bakanlığı Resmi Bitki Listesi (${OFFICIAL_PLANT_UPDATE_DATE})** sistemimize tam olarak entegre edilmiştir!\n\n• **Yasal (İzinli) Bitkiler:** Gıda, tohumluk, çay ve takviye edici ürünlerde izin verilen bitkilerdir (örn. Buğday, Arpa, Nohut, Ayçiçeği, Çörekotu, Kenevir tohumu [Dipnot 9 şartıyla]).\n• **Yasaklı (Kısıtlı) Bitkiler:** Zehirli alkaloidler, latirizm felci, karaciğer yetmezliği veya kanserojen bileşikler gibi insan sağlığına zararları nedeniyle gıdada kullanımı KESİNLİKLE YASAKLANMIŞ bitkilerdir (örn. Burçak tohumu, Üzerlik tohumu, Kava Kava, Eğirkökü, Adamotu, Güzelavrat otu).\n\nÖğrenmek istediğin bitkinin adını yazarsan sana Bakanlık sıra numarası, yasal durumu ve neden yasaklandığına dair gerekçeli bilgileri anında sunabilirim.`,
      suggestedQuickReplies: [
        'Kenevir tohumu yasal mı?',
        'Burçak neden yasaklandı?',
        'Üzerlik tohumu neden yasak?',
        'Tarlam için tohum önerisi',
      ],
    };
  }

  // 9. CROP COMPARISONS: WHEAT VS BARLEY, CHICKPEA, SUNFLOWER
  if (
    norm.includes('buğday mı arpa mı') ||
    norm.includes('bugday mi arpa mi') ||
    norm.includes('arpa') ||
    norm.includes('buğday') ||
    norm.includes('nohut') ||
    norm.includes('ayçiçeği') ||
    norm.includes('aycicegi')
  ) {
    let cropAnswer = '';
    if (norm.includes('arpa')) {
      cropAnswer =
        'Arpa, buğdaya göre tuza ve kuraklığa daha toleranslıdır, 10-15 gün daha erken olgunlaşır ve yem sanayisinde nakit talebi her zaman canlıdır. Toprağın biraz kıraçsa arpa risksiz bir limandır.';
    } else if (norm.includes('nohut')) {
      cropAnswer =
        'Nohut (özellikle Azkan çeşidi), buğday anızı sonrasında toprağın azotunu zenginleştiren, gübre masrafını düşüren ve antraknoz hastalığına dayanıklı muazzam bir münavebe bitkisidir.';
    } else if (norm.includes('ayçiçeği')) {
      cropAnswer =
        'Ayçiçeği kazık kök yapısıyla derindeki suyu çeker. Tınlı ve derin topraklarda yağ oranı yüksek çeşitlerle çok karlı bir dönüşüm sağlar.';
    } else {
      cropAnswer =
        'Buğday ekiminde sert ekmeklik (Bayraktar, Bezostaya) ve makarnalık (Kızıltan) çeşitler pazar fiyatı ve TMO primleri açısından çiftçimizin ana güvencesidir.';
    }

    return {
      text: `${cropAnswer}\n\nSenin tarlan için bu çeşitlerin dekara tohum miktarı, ekim derinliği ve tahmini verim oranları hazır. İncelemek ister misin?`,
      actionButton: {
        label: 'Tohum Detaylarını İncele',
        action: 'view_analysis',
      },
      suggestedQuickReplies: [
        'Dekara kaç kg tohum atılır?',
        'Ekim zamanı ne zaman?',
        'Taban gübresi ne kadar atılmalı?',
      ],
    };
  }

  // 9. SOWING RATE, FERTILIZER & TIMING QUESTIONS
  if (
    norm.includes('kaç kg') ||
    norm.includes('kac kg') ||
    norm.includes('gübre') ||
    norm.includes('gubre') ||
    norm.includes('ne zaman ekilir') ||
    norm.includes('ekim derinliği')
  ) {
    return {
      text: 'Genel kural olarak buğdayda kıraç şartlarda dekara 18-20 kg, sulu ve taban arazide ise 20-22 kg sertifikalı tohum yeterlidir. Fazla tohum kardeşlenmeyi zayıflatır ve yatmaya sebep olur.\n\nTaban gübresinde 20-20-0 veya DAP gübresi tohum derinliğinin 2-3 cm altına verilmelidir. Üst gübrelemede ise kardeşlenme ve sapa kalkma dönemlerinde üre ve nitrat bölünerek uygulanmalıdır. Tarlan için detaylı reçeteyi hazırlayabilirim.',
      suggestedQuickReplies: [
        'Toprağım tınlı, tohum öner',
        'Kuraklığa dayanıklı tohumlar',
        'Analiz sonuçlarına git',
      ],
    };
  }

  // 10. GENERAL HELPFUL AGRONOMIST RESPONSE (Non-mechanical, respectful, engaging)
  return {
    text: `Kıymetli çiftçi dostum, toprağının verimini ve bereketi korumak için buradayım. Tarlanın bulunduğu il, ilçe, toprak yapısı veya aklındaki ürünle ilgili sormak istediğin ne varsa çekinmeden söyle. Dekardan en yüksek verimi ve net kârı alabileceğin tohum, gübre ve ekim tavsiyelerini birlikte netleştirelim.`,
    suggestedQuickReplies: [
      '📍 İl ve ilçe seçmek istiyorum',
      '🌾 Buğday tohumu önerisi',
      '💧 Az su isteyen çeşitler',
      '🚜 Taban gübresi ne kadar atılmalı?',
    ],
  };
}
