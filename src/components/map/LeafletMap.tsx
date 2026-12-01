import React, { useEffect, useRef, useState } from 'react';
import { Vendor } from '@/types';
import { Loader2, MapPin, Compass, Maximize2, Minimize2, Layers, Navigation } from 'lucide-react';
import { BANDAR_LAMPUNG_ZONES, Coordinates } from '@/lib/geo';

interface LeafletMapProps {
  vendors: Vendor[];
  selectedVendor?: Vendor | null;
  onSelectVendor?: (vendor: Vendor) => void;
  height?: string;
  interactive?: boolean;
  userLocation?: Coordinates | null;
  showZonesDefault?: boolean;
}

declare global {
  interface Window {
    L: any;
  }
}

// Helper penentuan tema dan warna status marker:
// 1. Disetujui / Terverifikasi (Resmi): Hijau #16A34A
// 2. Menunggu Pemeriksaan: Kuning #EAB308
// 3. Ditolak / Non-Zonasi: Merah #DC2626
export const getStatusTheme = (status: string) => {
  if (status === 'terverifikasi') {
    return {
      color: '#16A34A',
      label: 'Disetujui / Terverifikasi (Resmi)',
      bgBadge: '#F0FDF4',
      borderBadge: '#BBF7D0',
      textBadge: '#15803D',
    };
  }
  if (status === 'ditolak') {
    return {
      color: '#DC2626',
      label: 'Ditolak / Non-Zonasi',
      bgBadge: '#FEF2F2',
      borderBadge: '#FECACA',
      textBadge: '#B91C1C',
    };
  }
  // Status 'menunggu', 'ditinjau', 'revisi' atau default:
  return {
    color: '#EAB308',
    label: 'Menunggu Pemeriksaan',
    bgBadge: '#FEFCE8',
    borderBadge: '#FEF08A',
    textBadge: '#854D0E',
  };
};

export const LeafletMap: React.FC<LeafletMapProps> = ({
  vendors,
  selectedVendor,
  onSelectVendor,
  height = '500px',
  interactive = true,
  userLocation = null,
  showZonesDefault = true,
}) => {
  const containerWrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const zonesLayerRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const markerMapRef = useRef<Record<string, any>>({});

  const [showZones, setShowZones] = useState(showZonesDefault);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLeafletReady, setIsLeafletReady] = useState<boolean>(() => {
    return typeof window !== 'undefined' && !!window.L;
  });
  const [loadError, setLoadError] = useState<string | null>(null);

  // 1. Memastikan Leaflet Library Ter-load dengan Benar
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.L) {
      setIsLeafletReady(true);
      return;
    }

    let isMounted = true;

    const loadLeafletAssets = async () => {
      if (!document.getElementById('leaflet-css-fallback')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css-fallback';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      if (!window.L) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.async = true;
        script.onload = () => {
          if (isMounted) setIsLeafletReady(true);
        };
        script.onerror = () => {
          const fallbackScript = document.createElement('script');
          fallbackScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js';
          fallbackScript.onload = () => {
            if (isMounted) setIsLeafletReady(true);
          };
          fallbackScript.onerror = () => {
            if (isMounted) setLoadError('Gagal memuat pustaka peta. Periksa koneksi internet.');
          };
          document.body.appendChild(fallbackScript);
        };
        document.body.appendChild(script);
      }
    };

    loadLeafletAssets();

    const interval = setInterval(() => {
      if (window.L) {
        setIsLeafletReady(true);
        clearInterval(interval);
      }
    }, 200);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Listener perubahan status fullscreen browser
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFs = !!document.fullscreenElement;
      setIsFullscreen(isFs);
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 150);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // 2. Inisialisasi Peta & Sinkronisasi Markers
  useEffect(() => {
    if (!isLeafletReady || !mapContainerRef.current) return;
    if (typeof window === 'undefined' || !window.L) return;

    const L = window.L;

    if (!mapInstanceRef.current) {
      try {
        const map = L.map(mapContainerRef.current, {
          center: [-5.4297, 105.2625],
          zoom: 13,
          zoomControl: false,
          scrollWheelZoom: interactive,
          attributionControl: true,
        });

        L.control.zoom({ position: 'topright' }).addTo(map);

        const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &bull; LAMPUNG MARKET Bandar Lampung',
        });

        osmLayer.addTo(map);

        zonesLayerRef.current = L.layerGroup().addTo(map);
        markersLayerRef.current = L.layerGroup().addTo(map);
        userMarkerRef.current = L.layerGroup().addTo(map);
        mapInstanceRef.current = map;

        setTimeout(() => {
          if (mapInstanceRef.current) {
            mapInstanceRef.current.invalidateSize();
          }
        }, 150);
      } catch (err) {
        console.error('Error creating Leaflet map:', err);
      }
    }

    const map = mapInstanceRef.current;
    if (!map) return;

    const markersLayer = markersLayerRef.current;
    markersLayer.clearLayers();
    markerMapRef.current = {};

    // Marker bulat dengan ikon rumah putih dan warna berdasarkan status
    const createCustomIcon = (status: string, isSelected: boolean) => {
      const theme = getStatusTheme(status);
      const bg = theme.color;

      const size = isSelected ? 42 : 32;
      const border = isSelected ? '3px solid #FFFFFF' : '2.5px solid #FFFFFF';
      const shadow = isSelected
        ? `box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.95), 0 0 0 7px ${bg}, 0 6px 16px rgba(0, 0, 0, 0.4);`
        : 'box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35);';

      const html = `
        <div style="background-color: ${bg}; width: ${size}px; height: ${size}px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; ${border}; ${shadow} transition: all 0.25s ease; cursor: pointer;">
          <svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </div>
      `;

      return L.divIcon({
        className: 'custom-vendor-pin',
        html: html,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -(size / 2 + 4)],
      });
    };

    const bounds: [number, number][] = [];

    vendors.forEach((vendor) => {
      if (!vendor.latitude || !vendor.longitude) return;

      const isSelected = selectedVendor?.id === vendor.id;
      const theme = getStatusTheme(vendor.status);

      const marker = L.marker([vendor.latitude, vendor.longitude], {
        icon: createCustomIcon(vendor.status, isSelected),
        zIndexOffset: isSelected ? 1000 : 0,
      });

      const popupHtml = `
        <div style="width: 250px; font-family: Poppins, system-ui, sans-serif;">
          <div style="position: relative; width: 100%; height: 110px; border-radius: 8px; overflow: hidden; margin-bottom: 8px; background: #F2F8FF;">
            <img src="${vendor.photoUrl}" alt="${vendor.businessName}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'" />
            <div style="position: absolute; top: 6px; right: 6px; background-color: ${theme.color}; color: white; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 9999px; box-shadow: 0 2px 4px rgba(0,0,0,0.25);">
              ${theme.label}
            </div>
          </div>
          <div style="font-size: 10px; font-weight: 700; color: #718096; text-transform: uppercase; margin-bottom: 2px;">
            ${vendor.category}
          </div>
          <div style="font-size: 14px; font-weight: 700; color: #263445; margin-bottom: 4px; line-height: 1.3;">
            ${vendor.businessName}
          </div>
          <div style="font-size: 11px; color: #718096; margin-bottom: 6px;">
            📍 <b>${vendor.district}</b> &bull; ${vendor.address}
          </div>
          <div style="font-size: 11px; color: #263445; margin-bottom: 8px;">
            ⏰ ${vendor.operatingHours || '16:00 - 22:00 WIB'}
          </div>
          <button id="btn-popup-${vendor.id}" style="width: 100%; background-color: #C62828; color: white; border: none; border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; cursor: pointer; transition: background 0.2s;">
            Buka Detail Usaha
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        if (onSelectVendor) onSelectVendor(vendor);
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-popup-${vendor.id}`);
        if (btn && onSelectVendor) {
          btn.onclick = () => onSelectVendor(vendor);
        }
      });

      marker.addTo(markersLayer);
      markerMapRef.current[vendor.id] = marker;
      bounds.push([vendor.latitude, vendor.longitude]);
    });

    map.invalidateSize();

    const handleResize = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isLeafletReady, vendors, interactive]);

  // Sinkronisasi Layer Poligon Zonasi Pemkot
  useEffect(() => {
    if (!isLeafletReady || !mapInstanceRef.current || !zonesLayerRef.current) return;
    const L = window.L;
    const zonesLayer = zonesLayerRef.current;
    zonesLayer.clearLayers();

    if (!showZones) return;

    BANDAR_LAMPUNG_ZONES.forEach((zone) => {
      const polygon = L.polygon(zone.coordinates, {
        color: zone.color,
        weight: 2,
        fillColor: zone.color,
        fillOpacity: 0.22,
        dashArray: zone.type === 'kuning' ? '6, 6' : undefined,
      });

      polygon.bindPopup(`
        <div style="font-family: Poppins, system-ui, sans-serif; max-width: 250px; line-height: 1.4;">
          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: ${zone.color}; letter-spacing: 0.5px;">
            ${zone.type === 'merah' ? '🔴 ZONA MERAH (BEBAS PKL)' : zone.type === 'kuning' ? '🟡 ZONA KUNING (WAKTU TERBATAS)' : '🟢 ZONA HIJAU (RESMI BINAAN)'}
          </div>
          <div style="font-size: 13px; font-weight: 700; color: #1E293B; margin: 3px 0 5px 0;">
            ${zone.name}
          </div>
          <p style="font-size: 11px; color: #475569; margin: 0 0 6px 0;">
            ${zone.description}
          </p>
          <div style="font-size: 10px; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 6px 8px; border-radius: 6px; color: #334155;">
            <div style="margin-bottom: 3px;">⚖️ <b>Dasar:</b> ${zone.legalBasis}</div>
            <div>⏰ <b>Aturan:</b> ${zone.operatingRules}</div>
          </div>
        </div>
      `);

      polygon.addTo(zonesLayer);
    });
  }, [isLeafletReady, showZones]);

  // Sinkronisasi Marker Lokasi Pengguna (GPS)
  useEffect(() => {
    if (!isLeafletReady || !mapInstanceRef.current || !userMarkerRef.current) return;
    const L = window.L;
    const userLayer = userMarkerRef.current;
    userLayer.clearLayers();

    if (!userLocation) return;

    const userIcon = L.divIcon({
      className: 'custom-user-location-pin',
      html: `
        <div style="position: relative; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; width: 36px; height: 36px; border-radius: 50%; background: rgba(37, 99, 235, 0.25); animation: pulse 2s infinite;"></div>
          <div style="width: 18px; height: 18px; border-radius: 50%; background: #2563EB; border: 3px solid #FFFFFF; box-shadow: 0 3px 8px rgba(0,0,0,0.35);"></div>
        </div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const marker = L.marker([userLocation.latitude, userLocation.longitude], {
      icon: userIcon,
      zIndexOffset: 2000,
    });

    marker.bindPopup(`
      <div style="font-family: Poppins, sans-serif; font-size: 12px; font-weight: 700; color: #2563EB; padding: 2px;">
        📍 Posisi GPS Anda Saat Ini
      </div>
    `);

    marker.addTo(userLayer);
    mapInstanceRef.current.flyTo([userLocation.latitude, userLocation.longitude], 15, { duration: 1.0 });
  }, [isLeafletReady, userLocation]);

  useEffect(() => {
    if (!mapInstanceRef.current || !selectedVendor) return;
    const map = mapInstanceRef.current;

    if (selectedVendor.latitude && selectedVendor.longitude) {
      map.flyTo([selectedVendor.latitude, selectedVendor.longitude], 16, {
        duration: 1.0,
      });

      const targetMarker = markerMapRef.current[selectedVendor.id];
      if (targetMarker) {
        setTimeout(() => {
          targetMarker.openPopup();
        }, 500);
      }
    }
  }, [selectedVendor]);

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([-5.4297, 105.2625], 13, { duration: 0.8 });
    }
  };

  const handleToggleFullscreen = () => {
    const el = containerWrapperRef.current;
    if (!el) return;

    if (!document.fullscreenElement) {
      el.requestFullscreen().then(() => {
        setIsFullscreen(true);
        setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);
      }).catch((err) => {
        console.warn('Fullscreen request failed:', err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
        setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);
      }).catch((err) => {
        console.warn('Exit fullscreen failed:', err);
      });
    }
  };

  return (
    <div
      ref={containerWrapperRef}
      className="relative w-full h-full min-h-[480px] overflow-hidden rounded-xl border border-border-subtle shadow-soft bg-surface-container-low flex flex-col"
    >
      {!isLeafletReady && !loadError && (
        <div className="absolute inset-0 z-30 bg-surface-container-low flex flex-col items-center justify-center gap-3 text-text-muted">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <span className="text-xs font-semibold text-text-primary">Memuat Peta Spasial Kota Bandar Lampung...</span>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 z-30 bg-white flex flex-col items-center justify-center gap-3 p-6 text-center text-text-primary">
          <MapPin className="w-10 h-10 text-primary" />
          <p className="text-sm font-bold">{loadError}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-white text-xs font-semibold rounded-lg hover:bg-primary-hover shadow-soft"
          >
            Muat Ulang Halaman
          </button>
        </div>
      )}

      <div
        ref={mapContainerRef}
        className="w-full h-full flex-1 min-h-[480px]"
        style={{ minHeight: height === '100%' ? '480px' : height }}
      />

      {/* Kontrol Cepat di Peta: Fokus Bandar Lampung, Toggle Zonasi & Fullscreen Toggle */}
      <div className="absolute top-4 left-4 z-[990] flex flex-wrap items-center gap-2">
        <button
          onClick={handleResetView}
          className="bg-white hover:bg-surface-container-low text-text-primary text-xs font-bold px-3 py-1.5 rounded-lg border border-border-subtle shadow-soft flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Kembalikan fokus ke pusat Kota Bandar Lampung"
        >
          <Compass className="w-3.5 h-3.5 text-primary" />
          <span>Kota Bandar Lampung</span>
        </button>

        <button
          onClick={() => setShowZones(!showZones)}
          className={`text-xs font-bold px-3 py-1.5 rounded-lg border shadow-soft flex items-center gap-1.5 transition-all cursor-pointer ${showZones
              ? 'bg-primary text-white border-primary shadow-xs'
              : 'bg-white hover:bg-surface-container-low text-text-primary border-border-subtle'
            }`}
          title="Tampilkan / Sembunyikan Layer Poligon Zonasi Perda Pemkot"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{showZones ? 'Zonasi Aktif' : 'Tampilkan Zonasi'}</span>
        </button>

        <button
          onClick={handleToggleFullscreen}
          className="bg-white hover:bg-surface-container-low text-text-primary text-xs font-bold px-2.5 py-1.5 rounded-lg border border-border-subtle shadow-soft flex items-center gap-1.5 transition-colors cursor-pointer"
          title={isFullscreen ? 'Keluar Layar Penuh' : 'Tampilkan Peta Layar Penuh'}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5 text-primary" />
              <span className="hidden sm:inline">Kecilkan</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-primary" />
              <span className="hidden sm:inline">Layar Penuh</span>
            </>
          )}
        </button>
      </div>

      {/* Legenda Status Lapak PKL & Poligon Zonasi Pemkot */}
      <div className="absolute bottom-4 left-4 z-[990] bg-white/95 backdrop-blur-xs p-3 rounded-xl border border-border-subtle shadow-card text-[11px] text-text-primary space-y-2 max-w-xs">
        <div className="font-bold border-b border-border-subtle pb-1 mb-1 flex items-center justify-between text-text-primary">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>Legenda Spasial</span>
          </div>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-surface-container-low text-text-muted font-mono font-semibold">GIS</span>
        </div>

        {/* Status Marker Pin */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Status Lapak</div>
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block border border-white shadow-xs flex-shrink-0"
              style={{ backgroundColor: '#16A34A' }}
            />
            <span className="font-medium">Terverifikasi (Resmi)</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block border border-white shadow-xs flex-shrink-0"
              style={{ backgroundColor: '#EAB308' }}
            />
            <span className="font-medium">Menunggu / Ditinjau</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block border border-white shadow-xs flex-shrink-0"
              style={{ backgroundColor: '#DC2626' }}
            />
            <span className="font-medium">Ditolak / Non-Zonasi</span>
          </div>
        </div>

        {/* Layer Poligon Zonasi */}
        {showZones && (
          <div className="space-y-1 pt-1.5 border-t border-border-subtle">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Zonasi Perda Pemkot</div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-2 rounded-xs border border-green-600 bg-green-500/30 flex-shrink-0" />
              <span>Zona Hijau (Sentra Binaan)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-2 rounded-xs border border-amber-600 bg-amber-500/30 flex-shrink-0" />
              <span>Zona Kuning (Waktu Terbatas)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-2 rounded-xs border border-red-600 bg-red-500/30 flex-shrink-0" />
              <span>Zona Merah (Kawasan Bebas PKL)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
