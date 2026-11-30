import React, { useState, useEffect } from 'react';
import { Vendor } from '@/types';
import { StatusBadge } from './StatusBadge';
import { useRouter } from '@/lib/router';
import { 
  X, 
  MapPin, 
  Clock, 
  User, 
  UserCheck, 
  ShieldAlert, 
  AlertTriangle,
  Navigation,
  Maximize2,
  ZoomIn
} from 'lucide-react';

interface VendorDetailModalProps {
  vendor: Vendor | null;
  onClose: () => void;
  isAdminView?: boolean;
}

export const VendorDetailModal: React.FC<VendorDetailModalProps> = ({
  vendor,
  onClose,
  isAdminView = false,
}) => {
  const { navigate } = useRouter();
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);

  // Listener tombol Escape untuk menutup foto layar penuh
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isImageFullscreen) {
          setIsImageFullscreen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isImageFullscreen]);

  if (!vendor) return null;

  const handleOpenMap = () => {
    onClose();
    navigate('/peta');
  };

  return (
    <>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
        <div 
          className="bg-white rounded-2xl shadow-card max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border-subtle overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Gambar & Status */}
          <div className="relative h-64 w-full bg-surface-container-low group overflow-hidden">
            <img
              src={vendor.photoUrl}
              alt={vendor.businessName}
              className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02]"
              onClick={() => setIsImageFullscreen(true)}
              title="Klik untuk membuka foto layar penuh"
              onError={(e: any) => {
                e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
            
            {/* Tombol Buka Foto Penuh */}
            <button
              type="button"
              onClick={() => setIsImageFullscreen(true)}
              className="absolute top-4 left-4 bg-black/60 hover:bg-black/80 text-white px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer border border-white/20 hover:scale-105"
              title="Buka foto layar penuh"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Buka Foto Penuh</span>
            </button>

            {/* Tombol Tutup Modal */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-xs transition-colors cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-6 right-6 pointer-events-none">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold text-text-primary uppercase tracking-wider bg-surface-container px-2.5 py-0.5 rounded-md backdrop-blur-xs border border-border-subtle">
                  {vendor.category}
                </span>
                <StatusBadge status={vendor.status} />
              </div>
              <h2 className="text-2xl font-bold text-white drop-shadow-sm leading-tight">
                {vendor.businessName}
              </h2>
              {vendor.ownerName && (
                <p className="text-xs text-slate-200 mt-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-surface-container" />
                  <span>Pemilik Usaha: <strong>{vendor.ownerName}</strong></span>
                </p>
              )}
            </div>
          </div>

        {/* Isi Informasi Detail */}
        <div className="p-6 space-y-6">
          {/* Catatan Admin Jika Ada */}
          {vendor.notes && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold block mb-0.5">Catatan Pemeriksaan Admin:</strong>
                <p className="text-amber-800 leading-relaxed">{vendor.notes}</p>
              </div>
            </div>
          )}

          {/* Deskripsi Usaha */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
              Deskripsi Lapak Dagangan
            </h3>
            <p className="text-sm text-text-primary leading-relaxed bg-surface-container-low p-4 rounded-xl border border-border-subtle">
              {vendor.description || 'Tidak ada deskripsi rinci yang dicantumkan.'}
            </p>
          </div>

          {/* Grid Informasi Spasial & Operasional */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-border-subtle bg-white space-y-1 shadow-soft">
              <div className="flex items-center gap-2 text-text-muted text-xs font-medium mb-1">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Lokasi &amp; Wilayah</span>
              </div>
              <p className="font-bold text-text-primary text-sm">
                Kecamatan {vendor.district}
              </p>
              <p className="text-text-muted">{vendor.address}</p>
              {vendor.subDistrict && (
                <p className="text-text-muted text-[11px]">Kelurahan: {vendor.subDistrict}</p>
              )}
              <div className="mt-2 text-[10px] font-mono text-text-muted bg-surface-container-low px-2 py-1 rounded-md inline-block border border-border-subtle">
                Koordinat: {vendor.latitude}, {vendor.longitude}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-border-subtle bg-white space-y-1 shadow-soft">
              <div className="flex items-center gap-2 text-text-muted text-xs font-medium mb-1">
                <Clock className="w-4 h-4 text-primary" />
                <span>Jam Operasional</span>
              </div>
              <p className="font-bold text-text-primary text-sm">
                {vendor.operatingHours || '16:00 - 22:00 WIB'}
              </p>
              <p className="text-xs text-text-muted mt-0.5">
                Jam buka dan tutup lapak setiap hari
              </p>
              <div className="pt-2">
                <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Lapak Terdaftar Resmi
                </span>
              </div>
            </div>
          </div>

          {/* Informasi Khusus Pengelola / Internal Admin */}
          {isAdminView && (
            <div className="p-4 rounded-xl bg-surface-container-low border border-border-subtle space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-primary">
                <UserCheck className="w-4 h-4 text-primary" />
                <span>Data Verifikasi Internal Petugas</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-text-muted">Pemilik Usaha:</span>{' '}
                  <strong className="text-text-primary">{vendor.ownerName}</strong>
                </div>
                <div>
                  <span className="text-text-muted">Nomor Kontak:</span>{' '}
                  <strong className="text-text-primary">{vendor.phone}</strong>
                </div>
                <div>
                  <span className="text-text-muted">Tanggal Pengajuan:</span>{' '}
                  <span className="text-text-primary">{new Date(vendor.submittedAt).toLocaleDateString('id-ID')}</span>
                </div>
                <div>
                  <span className="text-text-muted">Status Publikasi:</span>{' '}
                  <span className={`font-semibold ${vendor.isPublic ? 'text-emerald-700' : 'text-text-muted'}`}>
                    {vendor.isPublic ? 'Tampil di Peta Publik' : 'Tersembunyi'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Kebijakan Privasi Publik */}
          {!isAdminView && (
            <div className="p-3 bg-surface-container-low rounded-xl border border-border-subtle text-xs text-text-muted flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-primary flex-shrink-0" />
              <span>
                Sesuai kebijakan privasi LAMPUNG MARKET, informasi kontak pribadi pedagang dijaga kerahasiaannya dan tidak dipublikasikan ke publik tanpa persetujuan resmi.
              </span>
            </div>
          )}
        </div>

        {/* Footer Modal dengan Tombol Akses Peta Digital */}
        <div className="p-4 bg-surface-container-low/50 border-t border-border-subtle flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleOpenMap}
            className="px-4 py-2 text-xs font-semibold text-primary hover:text-white bg-white hover:bg-primary border border-primary rounded-xl transition-colors flex items-center gap-1.5 shadow-soft"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Lihat di Peta Digital PKL</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-text-primary hover:text-primary bg-white border border-border-subtle hover:bg-surface-container-low rounded-xl transition-colors shadow-soft"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>

    {/* MODAL FULLSCREEN / LIGHTBOX GAMBAR PRODUK */}
    {isImageFullscreen && (
      <div 
        className="fixed inset-0 z-[100000] bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
        onClick={() => setIsImageFullscreen(false)}
      >
        {/* Header Lightbox */}
        <div className="w-full max-w-5xl flex items-center justify-between text-white py-2" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider bg-white/20 px-2.5 py-1 rounded-md text-white">
              {vendor.category}
            </span>
            <h3 className="text-sm sm:text-base font-bold truncate max-w-md">
              {vendor.businessName}
            </h3>
          </div>
          <button
            onClick={() => setIsImageFullscreen(false)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5"
            aria-label="Tutup Layar Penuh"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Tutup (ESC)</span>
          </button>
        </div>

        {/* Gambar Fullscreen */}
        <div 
          className="flex-1 w-full max-w-5xl flex items-center justify-center p-2"
          onClick={() => setIsImageFullscreen(false)}
        >
          <img
            src={vendor.photoUrl}
            alt={vendor.businessName}
            className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl transition-transform hover:scale-[1.01]"
            onClick={(e) => e.stopPropagation()}
            onError={(e: any) => {
              e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80';
            }}
          />
        </div>

        {/* Footer Caption */}
        <div className="text-center text-xs text-slate-400 py-2" onClick={(e) => e.stopPropagation()}>
          <p>Klik di luar gambar atau tekan tombol Tutup untuk kembali ke rincian usaha</p>
        </div>
      </div>
    )}
    </>
  );
};
