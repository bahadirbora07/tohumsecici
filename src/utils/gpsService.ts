import { FieldProfile, SoilType } from '../types';
import { TURKEY_AGRICULTURAL_CITIES } from '../data/turkeyLocations';

// Center coordinates for all 81 Turkish provinces for instant offline resolution
export const TURKEY_PROVINCE_COORDS: Record<string, { lat: number; lon: number }> = {
  'Adana': { lat: 37.0000, lon: 35.3213 },
  'Adıyaman': { lat: 37.7648, lon: 38.2786 },
  'Afyonkarahisar': { lat: 38.7507, lon: 30.5567 },
  'Ağrı': { lat: 39.7191, lon: 43.0503 },
  'Aksaray': { lat: 38.3687, lon: 34.0370 },
  'Amasya': { lat: 40.6534, lon: 35.8331 },
  'Ankara': { lat: 39.9334, lon: 32.8597 },
  'Antalya': { lat: 36.8969, lon: 30.7133 },
  'Ardahan': { lat: 41.1105, lon: 42.7022 },
  'Artvin': { lat: 41.1828, lon: 41.8183 },
  'Aydın': { lat: 37.8560, lon: 27.8416 },
  'Balıkesir': { lat: 39.6484, lon: 27.8826 },
  'Bartın': { lat: 41.6344, lon: 32.3375 },
  'Batman': { lat: 37.8812, lon: 41.1294 },
  'Bayburt': { lat: 40.2552, lon: 40.2249 },
  'Bilecik': { lat: 40.1426, lon: 29.9793 },
  'Bingöl': { lat: 38.8847, lon: 40.4982 },
  'Bitlis': { lat: 38.4006, lon: 42.1095 },
  'Bolu': { lat: 40.7350, lon: 31.6061 },
  'Burdur': { lat: 37.7203, lon: 30.2908 },
  'Bursa': { lat: 40.1885, lon: 29.0610 },
  'Çanakkale': { lat: 40.1553, lon: 26.4142 },
  'Çankırı': { lat: 40.6013, lon: 33.6134 },
  'Çorum': { lat: 40.5506, lon: 34.9556 },
  'Denizli': { lat: 37.7765, lon: 29.0864 },
  'Diyarbakır': { lat: 37.9144, lon: 40.2306 },
  'Düzce': { lat: 40.8438, lon: 31.1565 },
  'Edirne': { lat: 41.6772, lon: 26.5557 },
  'Elazığ': { lat: 38.6810, lon: 39.2264 },
  'Erzincan': { lat: 39.7500, lon: 39.5000 },
  'Erzurum': { lat: 39.9043, lon: 41.2679 },
  'Eskişehir': { lat: 39.7767, lon: 30.5206 },
  'Gaziantep': { lat: 37.0662, lon: 37.3833 },
  'Giresun': { lat: 40.9128, lon: 38.3895 },
  'Gümüşhane': { lat: 40.4600, lon: 39.4814 },
  'Hakkari': { lat: 37.5833, lon: 43.7333 },
  'Hatay': { lat: 36.4018, lon: 36.3498 },
  'Iğdır': { lat: 39.9237, lon: 44.0450 },
  'Isparta': { lat: 37.7648, lon: 30.5566 },
  'İstanbul': { lat: 41.0082, lon: 28.9784 },
  'İzmir': { lat: 38.4237, lon: 27.1428 },
  'Kahramanmaraş': { lat: 37.5858, lon: 36.9371 },
  'Karabük': { lat: 41.2061, lon: 32.6204 },
  'Karaman': { lat: 37.1759, lon: 33.2287 },
  'Kars': { lat: 40.6013, lon: 43.0975 },
  'Kastamonu': { lat: 41.3887, lon: 33.7827 },
  'Kayseri': { lat: 38.7312, lon: 35.4787 },
  'Kilis': { lat: 36.7184, lon: 37.1212 },
  'Kırıkkale': { lat: 39.8468, lon: 33.5153 },
  'Kırklareli': { lat: 41.7333, lon: 27.2167 },
  'Kırşehir': { lat: 39.1425, lon: 34.1709 },
  'Kocaeli': { lat: 40.8533, lon: 29.8815 },
  'Konya': { lat: 37.8667, lon: 32.4833 },
  'Kütahya': { lat: 39.4167, lon: 29.9833 },
  'Malatya': { lat: 38.3552, lon: 38.3095 },
  'Manisa': { lat: 38.6191, lon: 27.4289 },
  'Mardin': { lat: 37.3212, lon: 40.7245 },
  'Mersin': { lat: 36.8121, lon: 34.6415 },
  'Muğla': { lat: 37.2153, lon: 28.3636 },
  'Muş': { lat: 38.9462, lon: 41.7539 },
  'Nevşehir': { lat: 38.6244, lon: 34.7144 },
  'Niğde': { lat: 37.9667, lon: 34.6833 },
  'Ordu': { lat: 40.9839, lon: 37.8764 },
  'Osmaniye': { lat: 37.0742, lon: 36.2472 },
  'Rize': { lat: 41.0201, lon: 40.5234 },
  'Sakarya': { lat: 40.7569, lon: 30.3783 },
  'Samsun': { lat: 41.2928, lon: 36.3313 },
  'Şanlıurfa': { lat: 37.1674, lon: 38.7955 },
  'Siirt': { lat: 37.9333, lon: 41.9500 },
  'Sinop': { lat: 42.0231, lon: 35.1531 },
  'Şırnak': { lat: 37.5164, lon: 42.4593 },
  'Sivas': { lat: 39.7477, lon: 37.0179 },
  'Tekirdağ': { lat: 40.9833, lon: 27.5167 },
  'Tokat': { lat: 40.3167, lon: 36.5500 },
  'Trabzon': { lat: 41.0015, lon: 39.7178 },
  'Tunceli': { lat: 39.1079, lon: 39.5401 },
  'Uşak': { lat: 38.6823, lon: 29.4082 },
  'Van': { lat: 38.4891, lon: 43.4089 },
  'Yalova': { lat: 40.6550, lon: 29.2769 },
  'Yozgat': { lat: 39.8181, lon: 34.8147 },
  'Zonguldak': { lat: 41.4564, lon: 31.7987 },
};

// Calculate Haversine distance in kilometers between two coordinates
export function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Find closest Turkish province by GPS coordinates
export function findClosestProvinceByCoords(lat: number, lon: number): string {
  let closestName = 'Ankara';
  let minDistance = Infinity;

  for (const [name, coords] of Object.entries(TURKEY_PROVINCE_COORDS)) {
    const dist = getDistanceKm(lat, lon, coords.lat, coords.lon);
    if (dist < minDistance) {
      minDistance = dist;
      closestName = name;
    }
  }

  return closestName;
}

export interface GpsResolutionResult {
  city: string;
  district: string;
  altitude: number;
  soilType: SoilType;
  soilPh: number;
  soilMoisture: number;
  temperature: number;
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
  resolvedVia: 'nominatim' | 'open-meteo' | 'closest-province' | 'device-gps';
}

// Normalize Turkish string for comparison
function normalizeTr(str: string): string {
  return str
    .toLocaleLowerCase('tr-TR')
    .replace(/i̇/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/ç/g, 'c')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .trim();
}

/**
 * Resolves high-precision GPS coordinates into a complete Turkish agricultural profile.
 * Combines OpenStreetMap reverse-geocoding, Open-Meteo elevation/weather API,
 * and regional agronomy data.
 */
export async function resolveGpsCoordinates(
  lat: number,
  lon: number,
  deviceAltitude?: number | null,
  accuracyMeters?: number
): Promise<GpsResolutionResult> {
  let detectedCity = '';
  let detectedDistrict = '';
  let resolvedVia: GpsResolutionResult['resolvedVia'] = 'closest-province';

  // 1. Try Reverse Geocoding with OpenStreetMap Nominatim
  try {
    const geoUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=tr&zoom=14`;
    const geoResp = await fetch(geoUrl, {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (geoResp.ok) {
      const data = await geoResp.json();
      const addr = data.address || {};

      // Detect Province / City
      const rawCity =
        addr.province ||
        addr.state ||
        addr.city ||
        addr.region ||
        '';

      // Detect District (İlçe)
      const rawDistrict =
        addr.county ||
        addr.town ||
        addr.district ||
        addr.suburb ||
        addr.city_district ||
        addr.village ||
        '';

      if (rawCity) {
        // Match with known Turkish cities
        const normRawCity = normalizeTr(rawCity.replace(' İli', '').replace(' ili', '').replace(' Büyükşehir Belediyesi', ''));
        const matchedCity = TURKEY_AGRICULTURAL_CITIES.find(
          (c) => normalizeTr(c.name) === normRawCity || normRawCity.includes(normalizeTr(c.name))
        );

        if (matchedCity) {
          detectedCity = matchedCity.name;
          resolvedVia = 'nominatim';

          if (rawDistrict) {
            const normRawDist = normalizeTr(rawDistrict.replace(' İlçesi', '').replace(' ilçesi', ''));
            const matchedDist = matchedCity.districts.find(
              (d) => normalizeTr(d.name) === normRawDist || normRawDist.includes(normalizeTr(d.name))
            );
            if (matchedDist) {
              detectedDistrict = matchedDist.name;
            } else {
              detectedDistrict = rawDistrict;
            }
          }
        } else {
          detectedCity = rawCity.replace(' İli', '').replace(' ili', '');
          detectedDistrict = rawDistrict;
          resolvedVia = 'nominatim';
        }
      }
    }
  } catch (err) {
    console.warn('Nominatim reverse geocode unavailable, using coordinate projection:', err);
  }

  // 2. If city was not determined from web service, calculate closest province using coordinates
  if (!detectedCity) {
    detectedCity = findClosestProvinceByCoords(lat, lon);
    resolvedVia = 'closest-province';
  }

  // 3. Find matching city & district in our agronomic database
  const cityData = TURKEY_AGRICULTURAL_CITIES.find(
    (c) => normalizeTr(c.name) === normalizeTr(detectedCity)
  );

  let districtData = cityData?.districts.find(
    (d) => normalizeTr(d.name) === normalizeTr(detectedDistrict)
  );

  if (!districtData && cityData && cityData.districts.length > 0) {
    districtData = cityData.districts[0];
    if (!detectedDistrict) {
      detectedDistrict = districtData.name;
    }
  }

  // 4. Determine Elevation (Open-Meteo or device altitude or district data)
  let altitude = Math.round(deviceAltitude || districtData?.altitude || 750);

  try {
    const elevResp = await fetch(
      `https://api.open-meteo.com/v1/elevation?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}`
    );
    if (elevResp.ok) {
      const elevData = await elevResp.json();
      if (elevData.elevation && elevData.elevation[0] !== undefined) {
        altitude = Math.round(elevData.elevation[0]);
      }
    }
  } catch (e) {
    // Graceful fallback to district typical altitude
  }

  // 5. Determine Current Real-Time Temperature & Soil Moisture/Humidity
  let temperature = districtData?.temperatureAvg || 22;
  let soilMoisture = districtData?.soilMoistureAvg || 42;

  try {
    const weatherResp = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m,relative_humidity_2m`
    );
    if (weatherResp.ok) {
      const weatherData = await weatherResp.json();
      if (weatherData.current) {
        if (weatherData.current.temperature_2m !== undefined) {
          temperature = Math.round(weatherData.current.temperature_2m);
        }
        if (weatherData.current.relative_humidity_2m !== undefined) {
          // Relative humidity roughly correlates with topsoil moisture in non-irrigated zones
          soilMoisture = Math.min(85, Math.max(15, Math.round(weatherData.current.relative_humidity_2m * 0.65)));
        }
      }
    }
  } catch (e) {
    // Keep regional agronomic defaults
  }

  const soilType: SoilType = districtData?.typicalSoil || 'tinli';
  const soilPh = soilType === 'kirecli' ? 7.8 : soilType === 'killi' ? 7.6 : 7.2;

  return {
    city: detectedCity,
    district: detectedDistrict || 'Merkez',
    altitude,
    soilType,
    soilPh,
    soilMoisture,
    temperature,
    latitude: lat,
    longitude: lon,
    accuracyMeters,
    resolvedVia,
  };
}

/**
 * Triggers the browser's real Geolocation API and resolves coordinates
 * into a full farmer field profile.
 */
export function requestDeviceGpsLocation(): Promise<GpsResolutionResult> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      reject(new Error('Cihazınızda veya tarayıcınızda GPS konum servisi bulunamadı.'));
      return;
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 12000,
      maximumAge: 30000,
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude, altitude, accuracy } = position.coords;
          const result = await resolveGpsCoordinates(
            latitude,
            longitude,
            altitude,
            accuracy
          );
          resolve(result);
        } catch (err: any) {
          reject(new Error(`Konum bilgisi işlenirken hata oluştu: ${err?.message || err}`));
        }
      },
      (error) => {
        let msg = 'GPS konumuna erişilemedi.';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            msg = 'Konum izni reddedildi. Lütfen tarayıcı ayarlarından konum iznini etkinleştirin.';
            break;
          case error.POSITION_UNAVAILABLE:
            msg = 'GPS uydu/şebeke sinyali alınamıyor. Açık alana çıkıp tekrar deneyin.';
            break;
          case error.TIMEOUT:
            msg = 'GPS konum alma isteği zaman aşımına uğradı. Tekrar deneyin.';
            break;
        }
        reject(new Error(msg));
      },
      options
    );
  });
}
