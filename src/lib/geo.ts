/**
 * Modul Analisis Spasial & GIS untuk Smart Street Vendor Kota Bandar Lampung
 * Standar Akademis & Ilmiah Tugas Akhir:
 * 1. Algoritma Haversine (Perhitungan jarak geodesik lingkaran besar / great-circle distance)
 * 2. Ray-Casting Algorithm (Deteksi Point-in-Polygon untuk Geofencing Zonasi Perda)
 * 3. Data Spasial Zonasi PKL Resmi Kota Bandar Lampung (Zona Merah, Kuning, Hijau)
 */

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ZoneDefinition {
  id: string;
  name: string;
  type: 'hijau' | 'kuning' | 'merah';
  description: string;
  legalBasis: string; // Dasar hukum/kebijakan penataan
  operatingRules: string;
  color: string;
  fillColor: string;
  coordinates: [number, number][]; // [latitude, longitude][]
}

// Jari-jari rata-rata bumi dalam kilometer
const EARTH_RADIUS_KM = 6371;

/**
 * Menghitung jarak antara dua koordinat geografis menggunakan Algoritma Haversine
 * @returns Jarak dalam kilometer (km)
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (angle: number) => (angle * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);

  // Formula Haversine
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c;
}

/**
 * Memformat jarak dalam format manusiawi (meter jika < 1km, atau km dengan 1 desimal)
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    const meters = Math.round(distanceKm * 1000);
    return `${meters} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
}

/**
 * Mendapatkan posisi pengguna saat ini melalui HTML5 Geolocation API
 */
export function getUserLocation(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation tidak didukung pada browser ini.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  });
}

/**
 * Ray-Casting Algorithm untuk menentukan apakah suatu titik koordinat berada di dalam poligon
 * Digunakan untuk geofencing zonasi PKL (Point-in-Polygon Test)
 */
export function isPointInPolygon(
  point: [number, number], // [latitude, longitude]
  polygon: [number, number][]
): boolean {
  const [lat, lng] = point;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];

    const intersect =
      yi > lng !== yj > lng && lat < ((xj - xi) * (lng - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }

  return inside;
}

/**
 * Data spasial poligon zonasi PKL Kota Bandar Lampung
 * Mengacu pada Perda Tata Ruang & Kebijakan Penataan PKL Kota Bandar Lampung
 */
export const BANDAR_LAMPUNG_ZONES: ZoneDefinition[] = [
  {
    id: 'zone-merah-adipura',
    name: 'Zona Merah - Bundaran Gajah & Protokol Raden Intan',
    type: 'merah',
    description: 'Kawasan steril PKL. Dilarang mendirikan lapak pada radius tugu dan trotoar protokol.',
    legalBasis: 'Perda Kota Bandar Lampung No. 01 Tahun 2018 tentang Ketertiban Umum',
    operatingRules: 'Dilarang berdagang 24 Jam (Kawasan Bebas PKL)',
    color: '#DC2626',
    fillColor: 'rgba(220, 38, 38, 0.25)',
    coordinates: [
      [-5.4230, 105.2570],
      [-5.4230, 105.2605],
      [-5.4285, 105.2605],
      [-5.4285, 105.2570],
    ],
  },
  {
    id: 'zone-hijau-pkor',
    name: 'Zona Hijau - Sentra Kuliner PKOR Way Halim',
    type: 'hijau',
    description: 'Kawasan resmi binaan Pemkot untuk sentra kuliner, rekreasi keluarga, dan UMKM.',
    legalBasis: 'SK Walikota Bandar Lampung tentang Penetapan Sentra Kuliner UMKM Binaan',
    operatingRules: 'Diperbolehkan beroperasi dengan izin resmi terdata',
    color: '#16A34A',
    fillColor: 'rgba(22, 163, 74, 0.25)',
    coordinates: [
      [-5.3850, 105.2750],
      [-5.3850, 105.2830],
      [-5.3930, 105.2830],
      [-5.3930, 105.2750],
    ],
  },
  {
    id: 'zone-hijau-pahoman',
    name: 'Zona Hijau - Sentra Olahraga & Jajanan Stadion Pahoman',
    type: 'hijau',
    description: 'Area penataan kuliner olahraga pagi & sore hari di sekitar Stadion Pahoman.',
    legalBasis: 'Kebijakan Pengelolaan Fasilitas Olahraga & UMKM Pemkot Bandar Lampung',
    operatingRules: 'Diperbolehkan pada koridor lingkar stadion yang telah ditentukan',
    color: '#16A34A',
    fillColor: 'rgba(22, 163, 74, 0.25)',
    coordinates: [
      [-5.4300, 105.2620],
      [-5.4300, 105.2670],
      [-5.4350, 105.2670],
      [-5.4350, 105.2620],
    ],
  },
  {
    id: 'zone-kuning-cutnyakdien',
    name: 'Zona Kuning - Koridor Jl. Cut Nyak Dien & Kaliawi',
    type: 'kuning',
    description: 'Zona pembatasan waktu. PKL diperbolehkan berjualan terbatas hanya pada waktu sore-malam.',
    legalBasis: 'Instruksi Dinas Koperasi & UMKM perihal Pembatasan Jam Operasional Jalan Sekunder',
    operatingRules: 'Hanya beroperasi pukul 16:30 - 23:00 WIB (Siang wajib bersih)',
    color: '#EAB308',
    fillColor: 'rgba(234, 179, 8, 0.25)',
    coordinates: [
      [-5.4180, 105.2500],
      [-5.4180, 105.2560],
      [-5.4240, 105.2560],
      [-5.4240, 105.2500],
    ],
  },
];

/**
 * Memeriksa titik koordinat masuk ke dalam zona apa
 */
export function checkVendorZone(
  latitude: number,
  longitude: number
): {
  zone: ZoneDefinition | null;
  status: 'hijau' | 'kuning' | 'merah' | 'reguler';
  message: string;
} {
  const point: [number, number] = [latitude, longitude];

  for (const zone of BANDAR_LAMPUNG_ZONES) {
    if (isPointInPolygon(point, zone.coordinates)) {
      if (zone.type === 'merah') {
        return {
          zone,
          status: 'merah',
          message: `Titik berada di ${zone.name}. Merupakan Zona Merah (Dilarang berjualan/Bebas PKL).`,
        };
      }
      if (zone.type === 'kuning') {
        return {
          zone,
          status: 'kuning',
          message: `Titik berada di ${zone.name}. Zona Kuning (Diperbolehkan terbatas: ${zone.operatingRules}).`,
        };
      }
      if (zone.type === 'hijau') {
        return {
          zone,
          status: 'hijau',
          message: `Titik berada di ${zone.name}. Zona Hijau (Sentra resmi binaan Pemkot).`,
        };
      }
    }
  }

  return {
    zone: null,
    status: 'reguler',
    message: 'Titik berada di Area Reguler / Non-Zonasi Khusus. Mengikuti aturan umum tata tertib lingkungan.',
  };
}
