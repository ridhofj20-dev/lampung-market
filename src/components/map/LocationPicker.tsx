import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Loader2, AlertTriangle, CheckCircle2, ShieldAlert, Info } from 'lucide-react';
import { BANDAR_LAMPUNG_ZONES, checkVendorZone } from '@/lib/geo';

interface LocationPickerProps {
  latitude: number;
  longitude: number;
  onChangeLocation: (lat: number, lng: number) => void;
  height?: string;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({
  latitude,
  longitude,
  onChangeLocation,
  height = '380px',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const [isLeafletReady, setIsLeafletReady] = useState<boolean>(() => {
    return typeof window !== 'undefined' && !!window.L;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.L) {
      setIsLeafletReady(true);
      return;
    }

    const interval = setInterval(() => {
      if (window.L) {
        setIsLeafletReady(true);
        clearInterval(interval);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isLeafletReady || !mapContainerRef.current) return;
    if (typeof window === 'undefined' || !window.L) return;

    const L = window.L;

    const currentLat = latitude || -5.4297;
    const currentLng = longitude || 105.2625;

    if (!mapInstanceRef.current) {
      try {
        const map = L.map(mapContainerRef.current, {
          center: [currentLat, currentLng],
          zoom: 14,
        });

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap kontributor | Penentuan Titik Lapak PKL',
          maxZoom: 19,
        }).addTo(map);

        // Render Layer Poligon Zonasi Pemkot untuk Panduan Pedagang
        BANDAR_LAMPUNG_ZONES.forEach((zone) => {
          const polygon = L.polygon(zone.coordinates, {
            color: zone.color,
            weight: 2,
            fillColor: zone.color,
            fillOpacity: 0.18,
            dashArray: zone.type === 'kuning' ? '4, 4' : undefined,
          });

          polygon.bindTooltip(`<b>${zone.name}</b>`, {
            permanent: false,
            direction: 'center',
            className: 'text-xs',
          });

          polygon.addTo(map);
        });

        // Marker Merah Utama (#C62828)
        const pinIcon = L.divIcon({
          className: 'custom-picker-pin',
          html: `
            <div style="background-color: #C62828; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; border: 3px solid white; box-shadow: 0 4px 10px rgba(38, 52, 69, 0.3); cursor: grab;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
          `,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
        });

        const marker = L.marker([currentLat, currentLng], {
          draggable: true,
          icon: pinIcon,
        }).addTo(map);

        marker.bindPopup('<b>Geser pin ini</b> ke lokasi tepat lapak Anda.').openPopup();

        marker.on('dragend', () => {
          const position = marker.getLatLng();
          onChangeLocation(Number(position.lat.toFixed(6)), Number(position.lng.toFixed(6)));
        });

        map.on('click', (e: any) => {
          marker.setLatLng(e.latlng);
          onChangeLocation(Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6)));
        });

        mapInstanceRef.current = map;
        markerRef.current = marker;

        setTimeout(() => {
          map.invalidateSize();
        }, 150);
      } catch (err) {
        console.error('Error init picker map:', err);
      }
    } else {
      if (markerRef.current) {
        markerRef.current.setLatLng([currentLat, currentLng]);
      }
    }
  }, [isLeafletReady, latitude, longitude, onChangeLocation]);

  const handleCenterBandarLampung = () => {
    if (mapInstanceRef.current && markerRef.current) {
      const defaultLat = -5.4297;
      const defaultLng = 105.2625;
      mapInstanceRef.current.setView([defaultLat, defaultLng], 14);
      markerRef.current.setLatLng([defaultLat, defaultLng]);
      onChangeLocation(defaultLat, defaultLng);
    }
  };

  // Evaluasi Geofencing Spasial secara Real-Time
  const zoneEval = checkVendorZone(latitude || -5.4297, longitude || 105.2625);

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl overflow-hidden border border-border-subtle shadow-soft bg-surface-container-low min-h-[380px]">
        {!isLeafletReady && (
          <div className="absolute inset-0 z-30 bg-surface-container-low flex items-center justify-center gap-2 text-xs text-text-muted">
            <Loader2 className="w-5 h-5 text-primary animate-spin" />
            <span>Memuat peta penentuan lokasi...</span>
          </div>
        )}
        <div ref={mapContainerRef} style={{ height, width: '100%' }} />
        <button
          type="button"
          onClick={handleCenterBandarLampung}
          className="absolute top-3 right-3 z-[1000] bg-white hover:bg-surface-container-low text-text-primary text-xs font-bold px-3 py-1.5 rounded-lg border border-border-subtle shadow-soft flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Navigation className="w-3.5 h-3.5 text-primary" />
          <span>Pusat Kota Bandar Lampung</span>
        </button>

        {/* Floating Mini Legend Zonasi */}
        <div className="absolute bottom-3 right-3 z-[1000] bg-white/95 backdrop-blur-xs p-2 rounded-lg border border-border-subtle text-[10px] space-y-1 shadow-soft hidden sm:block">
          <div className="font-bold text-text-muted uppercase text-[9px]">Panduan Zonasi:</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2 bg-green-500/40 border border-green-600 rounded-xs"></span><span>Hijau: Sentra Resmi</span></div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2 bg-amber-500/40 border border-amber-600 rounded-xs"></span><span>Kuning: Waktu Terbatas</span></div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2 bg-red-500/40 border border-red-600 rounded-xs"></span><span>Merah: Steril/Dilarang</span></div>
        </div>
      </div>

      {/* Evaluasi Geofencing Spasial Berdasarkan Titik Pin */}
      <div className={`p-3.5 rounded-xl border text-xs transition-all flex items-start gap-3 ${
        zoneEval.status === 'merah'
          ? 'bg-red-50 border-red-200 text-red-900'
          : zoneEval.status === 'kuning'
          ? 'bg-amber-50 border-amber-200 text-amber-900'
          : zoneEval.status === 'hijau'
          ? 'bg-green-50 border-green-200 text-green-900'
          : 'bg-surface-container-low border-border-subtle text-text-primary'
      }`}>
        <div className="mt-0.5 flex-shrink-0">
          {zoneEval.status === 'merah' && <ShieldAlert className="w-5 h-5 text-red-600" />}
          {zoneEval.status === 'kuning' && <AlertTriangle className="w-5 h-5 text-amber-600" />}
          {zoneEval.status === 'hijau' && <CheckCircle2 className="w-5 h-5 text-green-600" />}
          {zoneEval.status === 'reguler' && <Info className="w-5 h-5 text-primary" />}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold tracking-tight">
              {zoneEval.status === 'merah' && '⚠️ Peringatan: Berada di Zona Merah (Kawasan Bebas PKL)'}
              {zoneEval.status === 'kuning' && 'ℹ️ Perhatian: Berada di Zona Kuning (Waktu Terbatas)'}
              {zoneEval.status === 'hijau' && '✅ Lokasi Ideal: Berada di Zona Hijau (Sentra Binaan Resmi)'}
              {zoneEval.status === 'reguler' && 'Lokasi Terdaftar: Area Reguler / Non-Zonasi Khusus'}
            </span>
            <span className="font-mono text-[11px] font-semibold opacity-80">
              [{latitude || '-5.429700'}, {longitude || '105.262500'}]
            </span>
          </div>
          <p className="text-[11px] leading-relaxed opacity-90">
            {zoneEval.message}
          </p>
          {zoneEval.zone && (
            <p className="text-[10px] opacity-75 font-medium pt-0.5">
              ⚖️ Dasar: {zoneEval.zone.legalBasis}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
