import React, { useRef } from 'react';
import { Vendor } from '@/types';
import { Printer, Download, X, QrCode, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface VendorQrCodeModalProps {
  vendor: Vendor;
  onClose: () => void;
}

export const VendorQrCodeModal: React.FC<VendorQrCodeModalProps> = ({ vendor, onClose }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // URL verifikasi resmi yang di-encode ke QR Code
  const verificationUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/#/verifikasi/${vendor.id}`
    : `https://smartstreetvendor.bandarlampungkota.go.id/#/verifikasi/${vendor.id}`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(verificationUrl)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs font-sans">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border-subtle bg-surface-container-low">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold text-text-primary">
              Kartu Tanda Terdaftar &amp; QR Code Lapak
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content - Kartu Identitas Fisik PKL (Printable Area) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-surface-container-low/40">
          <div
            ref={cardRef}
            id="printable-id-card"
            className="bg-white rounded-2xl border-2 border-primary/20 shadow-card p-6 space-y-5 text-text-primary relative overflow-hidden"
          >
            {/* Header Kartu dengan Logo & Nama Instansi */}
            <div className="flex items-center justify-between border-b-2 border-primary/10 pb-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/logo-pemkot-bandar-lampung.jpg"
                  alt="Pemkot Bandar Lampung"
                  className="h-10 w-auto object-contain"
                />
                <img
                  src="/images/logo-universitas-teknokrat-indonesia.png"
                  alt="Teknokrat"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="text-right">
                <div className="text-[11px] font-bold text-primary uppercase tracking-wider">
                  Pemerintah Kota Bandar Lampung
                </div>
                <div className="text-[10px] text-text-muted font-medium">
                  Smart Street Vendor Digital ID
                </div>
              </div>
            </div>

            {/* Badge Judul Kartu */}
            <div className="text-center bg-rose-50 border border-rose-200/60 rounded-xl py-2 px-3">
              <div className="text-[10px] uppercase font-extrabold tracking-widest text-primary">
                Tanda Bukti Pendataan Resmi PKL
              </div>
              <div className="text-xs font-mono font-bold text-text-primary mt-0.5">
                No. Registrasi: {vendor.id}
              </div>
            </div>

            {/* Body Kartu: QR Code + Rincian Usaha */}
            <div className="flex flex-col sm:flex-row items-center gap-5">
              {/* Box QR Code */}
              <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-border-subtle shadow-xs flex-shrink-0">
                <img
                  src={qrImageUrl}
                  alt={`QR Code ${vendor.id}`}
                  className="w-36 h-36 object-contain"
                />
                <span className="text-[9px] font-mono text-text-muted mt-2 tracking-wider">
                  SCAN UNTUK VERIFIKASI
                </span>
              </div>

              {/* Data Usaha */}
              <div className="space-y-2 text-xs flex-1 w-full">
                <div>
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">
                    Nama Usaha Lapak
                  </span>
                  <span className="text-sm font-bold text-text-primary block">
                    {vendor.businessName}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">
                    Nama Pemilik / Penanggung Jawab
                  </span>
                  <span className="font-semibold text-text-primary block">
                    {vendor.ownerName}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">
                    Kategori &amp; Lokasi
                  </span>
                  <span className="font-medium text-text-primary block">
                    {vendor.category} &bull; Kec. {vendor.district}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">
                    Jam Operasional
                  </span>
                  <span className="font-medium text-text-primary block">
                    {vendor.operatingHours || '16:00 - 22:00 WIB'}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Kartu & Legalitas */}
            <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-1.5 text-green-700 font-bold">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>STATUS: TERVERIFIKASI RESMI</span>
              </div>
              <span className="text-text-muted">
                Kota Bandar Lampung &bull; 2026
              </span>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900 space-y-1">
            <strong className="font-bold flex items-center gap-1.5 text-blue-800">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              Petunjuk Penggunaan Lapak:
            </strong>
            <p className="text-[11px] leading-relaxed text-blue-800/90">
              Cetak kartu ini dan tempelkan pada gerobak atau etalase lapak Anda. Petugas Satpol PP dan Dinas terkait dapat memindai QR code ini secara langsung untuk memeriksa keabsahan izin operasional di lapangan.
            </p>
          </div>
        </div>

        {/* Footer Tombol Aksi */}
        <div className="px-5 py-3.5 border-t border-border-subtle bg-white flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-text-primary transition-colors cursor-pointer"
          >
            Tutup
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-soft transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Kartu PKL</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
