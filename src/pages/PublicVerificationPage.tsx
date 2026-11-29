import React, { useEffect, useState } from 'react';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { useRouter } from '@/lib/router';
import { getStoredVendors } from '@/lib/store';
import { fetchVendorsApi } from '@/lib/api';
import { Vendor } from '@/types';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Store, 
  User, 
  MapPin, 
  Clock, 
  Phone, 
  CheckCircle2, 
  Calendar,
  ArrowLeft,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { Link } from '@/lib/router';

export const PublicVerificationPage: React.FC = () => {
  const { path } = useRouter();
  // Extract vendor ID from path: /verifikasi/PKL-001 or similar
  const vendorId = path.replace('/verifikasi/', '').trim();

  const [loading, setLoading] = useState(true);
  const [vendor, setVendor] = useState<Vendor | null>(null);

  useEffect(() => {
    let mounted = true;
    async function loadVendor() {
      try {
        const vendors = await fetchVendorsApi();
        const found = vendors.find((v) => v.id.toLowerCase() === vendorId.toLowerCase());
        if (mounted) {
          if (found) {
            setVendor(found);
          } else {
            // Check local fallback
            const local = getStoredVendors().find((v) => v.id.toLowerCase() === vendorId.toLowerCase());
            setVendor(local || null);
          }
        }
      } catch {
        const local = getStoredVendors().find((v) => v.id.toLowerCase() === vendorId.toLowerCase());
        if (mounted) setVendor(local || null);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadVendor();
    return () => {
      mounted = false;
    };
  }, [vendorId]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-text-primary">
      <PublicNavbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog Lapak</span>
          </Link>
          <span className="text-[11px] font-mono font-semibold text-text-muted bg-surface-container-low px-2.5 py-1 rounded-md border border-border-subtle">
            ID: {vendorId}
          </span>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl border border-border-subtle p-16 flex flex-col items-center justify-center gap-3 text-text-muted shadow-card">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <span className="text-sm font-semibold">Memeriksa keabsahan data registrasi lapak...</span>
          </div>
        ) : !vendor ? (
          <div className="bg-white rounded-3xl border border-border-subtle p-8 sm:p-12 text-center space-y-4 shadow-card">
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-text-primary">Data Registrasi Lapak Tidak Ditemukan</h2>
              <p className="text-xs text-text-muted max-w-md mx-auto">
                Nomor identitas lapak <strong>{vendorId}</strong> tidak terdaftar dalam basis data resmi Smart Street Vendor Pemerintah Kota Bandar Lampung.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-border-subtle shadow-card overflow-hidden">
            {/* Header Status Verifikasi */}
            <div className={`p-6 sm:p-8 text-white ${
              vendor.status === 'terverifikasi'
                ? 'bg-gradient-to-r from-emerald-600 to-green-700'
                : 'bg-gradient-to-r from-amber-600 to-orange-700'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center flex-shrink-0">
                    {vendor.status === 'terverifikasi' ? (
                      <ShieldCheck className="w-8 h-8 text-white" />
                    ) : (
                      <ShieldAlert className="w-8 h-8 text-white" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full inline-block">
                      Portal Verifikasi Lapangan Satpol PP &amp; Dinas
                    </span>
                    <h1 className="text-xl sm:text-2xl font-black mt-1">
                      {vendor.status === 'terverifikasi'
                        ? 'Lapak Terverifikasi Resmi'
                        : 'Lapak Dalam Pemeriksaan / Belum Resmi'}
                    </h1>
                    <p className="text-xs text-white/90 mt-0.5">
                      Pemerintah Kota Bandar Lampung &bull; Dinas Koperasi &amp; UMKM
                    </p>
                  </div>
                </div>

                <div className="text-right sm:border-l sm:border-white/20 sm:pl-6">
                  <div className="text-[10px] text-white/80 font-bold uppercase tracking-wider">
                    Nomor Izin Registrasi
                  </div>
                  <div className="text-base sm:text-lg font-mono font-black text-white">
                    {vendor.id}
                  </div>
                </div>
              </div>
            </div>

            {/* Konten Detail Usaha */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Ringkasan Profil & Foto */}
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-full md:w-56 h-48 rounded-2xl overflow-hidden border border-border-subtle bg-surface-container-low flex-shrink-0">
                  <img
                    src={vendor.photoUrl}
                    alt={vendor.businessName}
                    className="w-full h-full object-cover"
                    onError={(e: any) => {
                      e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-primary tracking-wider bg-rose-50 px-2 py-0.5 rounded-md">
                      {vendor.category}
                    </span>
                    <h2 className="text-xl font-bold text-text-primary mt-1.5">
                      {vendor.businessName}
                    </h2>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">
                      {vendor.description || 'Pedagang Kaki Lima terdaftar di Kota Bandar Lampung.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-3 border-t border-border-subtle">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary flex-shrink-0" />
                      <div>
                        <span className="text-[10px] text-text-muted block">Penanggung Jawab</span>
                        <strong className="text-text-primary">{vendor.ownerName}</strong>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                      <div>
                        <span className="text-[10px] text-text-muted block">Jam Operasional</span>
                        <strong className="text-text-primary">{vendor.operatingHours || '16:00 - 22:00 WIB'}</strong>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                      <div>
                        <span className="text-[10px] text-text-muted block">Wilayah Administratif</span>
                        <strong className="text-text-primary">Kec. {vendor.district} ({vendor.subDistrict})</strong>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
                      <div>
                        <span className="text-[10px] text-text-muted block">Terdaftar Sejak</span>
                        <strong className="text-text-primary">
                          {new Date(vendor.submittedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lokasi Fisik & Koordinat */}
              <div className="bg-surface-container-low rounded-2xl p-5 border border-border-subtle space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-text-primary">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>Titik Koordinat Resmi Lapak</span>
                  </div>
                  <span className="font-mono text-xs text-text-muted font-medium">
                    [{vendor.latitude}, {vendor.longitude}]
                  </span>
                </div>
                <p className="text-xs text-text-primary">
                  Alamat Lengkap: <strong>{vendor.address}</strong>
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={`https://www.google.com/maps?q=${vendor.latitude},${vendor.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-border-subtle rounded-lg text-xs font-bold text-text-primary hover:text-primary transition-colors shadow-xs"
                  >
                    <span>Buka Petunjuk Arah di Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/peta"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors shadow-xs"
                  >
                    <span>Lihat di Peta Smart Street Vendor</span>
                  </Link>
                </div>
              </div>

              {/* Maklumat Keabsahan */}
              <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <strong className="font-bold text-emerald-900 block">
                    Data Resmi Terintegrasi Sistem Smart City
                  </strong>
                  <p className="text-emerald-800/90 leading-relaxed text-[11px]">
                    Sistem ini adalah verifikasi resmi bagi petugas penertiban Satpol PP Kota Bandar Lampung. Pedagang yang memiliki QR code sah dan berstatus Terverifikasi diakui dalam penataan wilayah binaan UMKM.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
};
