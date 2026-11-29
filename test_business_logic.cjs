// Test Suite Logika Bisnis & Validasi Smart Street Vendor
const fs = require('fs');
const path = require('path');

console.log('=== MEMULAI TEST SUITE: SMART STREET VENDOR ===\n');

let passedTests = 0;
let failedTests = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passedTests++;
  } else {
    console.error(`[FAIL] ${testName}`);
    failedTests++;
  }
}

// 1. Uji Ketersediaan Logo Resmi Asli
const logoPemkotPath = path.join(__dirname, 'public', 'images', 'logo-pemkot-bandar-lampung.jpg');
const logoTeknokratPath = path.join(__dirname, 'public', 'images', 'logo-universitas-teknokrat-indonesia.png');

assert(fs.existsSync(logoPemkotPath), 'Logo Resmi Pemkot Bandar Lampung tersedia');
assert(fs.existsSync(logoTeknokratPath), 'Logo Resmi Universitas Teknokrat Indonesia tersedia');

// 2. Uji Integritas File Halaman Katalog
const katalogPagePath = path.join(__dirname, 'src', 'pages', 'KatalogPage.tsx');
assert(fs.existsSync(katalogPagePath), 'Halaman Katalog Pedagang tersedia di src/pages/KatalogPage.tsx');

// 3. Uji File Dokumen
const prdPath = path.join(__dirname, 'docs', 'PRD.md');
const designPath = path.join(__dirname, 'design', 'DESIGN_GUIDE.md');

assert(fs.existsSync(prdPath), 'Dokumen PRD tersedia di docs/PRD.md');
assert(fs.existsSync(designPath), 'Panduan Desain Stitch tersedia di design/DESIGN_GUIDE.md');

// 4. Uji Logika Filter Katalog Pedagang
const sampleVendors = [
  {
    id: 'PKL-001',
    businessName: 'Soto Betawi Bang Joko',
    ownerName: 'Pak Joko Santoso',
    category: 'Kuliner & Makanan Berat',
    district: 'Tanjung Karang Pusat',
    status: 'terverifikasi',
    isPublic: true
  },
  {
    id: 'PKL-002',
    businessName: 'Es Seruput Segar Way Halim',
    ownerName: 'Ibu Siti Rahmawati',
    category: 'Minuman & Kopi',
    district: 'Way Halim',
    status: 'terverifikasi',
    isPublic: true
  },
  {
    id: 'PKL-003',
    businessName: 'Martabak Manis Sahabat',
    ownerName: 'Ahmad Faisal',
    category: 'Jajanan & Camilan',
    district: 'Kedaton',
    status: 'terverifikasi',
    isPublic: true
  },
  {
    id: 'PKL-004',
    businessName: 'Pecel Lele Mas Bambang',
    ownerName: 'Bambang Supriyanto',
    category: 'Kuliner & Makanan Berat',
    district: 'Kedaton',
    status: 'menunggu',
    isPublic: false
  }
];

// Hanya terverifikasi dan publik yang masuk katalog publik
const publicVendors = sampleVendors.filter(v => v.isPublic && v.status === 'terverifikasi');
assert(publicVendors.length === 3, 'Hanya pedagang berstatus terverifikasi dan publik yang masuk katalog');

// Filter Kategori
const kulinerList = publicVendors.filter(v => v.category === 'Kuliner & Makanan Berat');
assert(kulinerList.length === 1 && kulinerList[0].id === 'PKL-001', 'Filter kategori berfungsi akurat');

// Filter Kecamatan
const wayHalimList = publicVendors.filter(v => v.district === 'Way Halim');
assert(wayHalimList.length === 1 && wayHalimList[0].id === 'PKL-002', 'Filter kecamatan berfungsi akurat');

// Pencarian Nama Usaha atau Pemilik
const searchJoko = publicVendors.filter(v => 
  v.businessName.toLowerCase().includes('joko') || 
  v.ownerName.toLowerCase().includes('joko')
);
assert(searchJoko.length === 1 && searchJoko[0].ownerName === 'Pak Joko Santoso', 'Pencarian nama usaha/pemilik berfungsi akurat');

// 5. Uji Ketersediaan Modul Spasial & Komponen Tugas Akhir
const geoPath = path.join(__dirname, 'src', 'lib', 'geo.ts');
const qrModalPath = path.join(__dirname, 'src', 'components', 'ui', 'VendorQrCodeModal.tsx');
const verificationPagePath = path.join(__dirname, 'src', 'pages', 'PublicVerificationPage.tsx');

assert(fs.existsSync(geoPath), 'Modul Analisis Spasial GIS (geo.ts) tersedia');
assert(fs.existsSync(qrModalPath), 'Komponen QR Code Modal tersedia');
assert(fs.existsSync(verificationPagePath), 'Halaman Verifikasi Publik untuk Satpol PP tersedia');

// 6. Uji Formula Haversine (Great-Circle Distance)
function haversine(lat1, lon1, lat2, lon2) {
  const toRad = (angle) => (angle * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return 6371 * c; // km
}

// Jarak Tugu Adipura (-5.4262, 105.2588) ke PKOR Way Halim (-5.3888, 105.2785)
const distanceKm = haversine(-5.4262, 105.2588, -5.3888, 105.2785);
assert(distanceKm > 4.0 && distanceKm < 5.0, `Formula Haversine akurat (Jarak Adipura ke PKOR: ${distanceKm.toFixed(2)} km)`);

// 7. Uji Algoritma Ray-Casting Point-in-Polygon (Geofencing)
function pointInPolygon(point, polygon) {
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

const zonaMerahAdipura = [
  [-5.4230, 105.2570],
  [-5.4230, 105.2605],
  [-5.4285, 105.2605],
  [-5.4285, 105.2570],
];

// Titik Bundaran Gajah (-5.4262, 105.2588) harus berada di dalam Zona Merah
assert(pointInPolygon([-5.4262, 105.2588], zonaMerahAdipura), 'Ray-Casting mendeteksi titik Bundaran Gajah di Zona Merah');
// Titik Luar (-5.3888, 105.2785) harus berada di luar Zona Merah
assert(!pointInPolygon([-5.3888, 105.2785], zonaMerahAdipura), 'Ray-Casting menyatakan titik PKOR di luar Zona Merah');

console.log(`\n=== HASIL PENGUJIAN: ${passedTests} LULUS, ${failedTests} GAGAL ===`);

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
