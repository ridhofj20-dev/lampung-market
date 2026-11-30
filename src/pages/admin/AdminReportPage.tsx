import React, { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { getStoredVendors } from '@/lib/store';
import { fetchVendorsApi } from '@/lib/api';
import { DISTRICTS, CATEGORIES } from '@/lib/data';
import { Vendor } from '@/types';
import { FileText, Printer, Download, Filter, CheckCircle2 } from 'lucide-react';

export const AdminReportPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [vendors, setVendors] = useState<Vendor[]>(() => getStoredVendors());
  const [selectedDistrict, setSelectedDistrict] = useState('Semua');

  useEffect(() => {
    fetchVendorsApi().then((data) => {
      if (data && data.length > 0) setVendors(data);
    }).catch(() => {});
  }, []);

  const filteredVendors = vendors.filter((v) => {
    return selectedDistrict === 'Semua' || v.district === selectedDistrict;
  });

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Nama Usaha', 'Pemilik', 'Kategori', 'Kecamatan', 'Alamat', 'Status', 'Publik'];
    const rows = filteredVendors.map((v) => [
      v.id,
      `"${v.businessName}"`,
      `"${v.ownerName}"`,
      `"${v.category}"`,
      `"${v.district}"`,
      `"${v.address}"`,
      v.status,
      v.isPublic ? 'Ya' : 'Tidak',
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rekapitulasi_PKL_Bandar_Lampung_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <div className="hidden md:flex flex-shrink-0 print:hidden">
        <AdminSidebar />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden print:hidden">
          <div className="fixed inset-0 bg-slate-900/60" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            <AdminSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <div className="print:hidden">
          <AdminHeader 
            title="Rekapitulasi Data & Laporan PKL" 
            onMenuToggle={() => setSidebarOpen(!sidebarOpen)} 
          />
        </div>

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl print:p-0 print:m-0 print:max-w-none">
          {/* Header Aksi & Export (Sembunyi saat dicetak) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
            <div>
              <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Laporan Pendataan &amp; Verifikasi PKL
              </h2>
              <p className="text-xs text-text-muted">
                Rekapitulasi resmi data pedagang kaki lima Kota Bandar Lampung (Format Kedinasan)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3.5 py-2 bg-white hover:bg-surface-container-low text-text-primary text-xs font-semibold rounded-xl border border-border-subtle flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-text-muted" />
                <span>Cetak Dokumen Resmi / Simpan PDF</span>
              </button>
              <button
                onClick={handleExportCSV}
                className="px-3.5 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor CSV</span>
              </button>
            </div>
          </div>

          {/* KOP SURAT RESMI PEMERINTAH KOTA BANDAR LAMPUNG (Tampil saat Cetak & Preview) */}
          <div className="bg-white p-6 rounded-2xl border border-border-subtle shadow-card print:border-none print:shadow-none print:p-0">
            <div className="border-b-4 border-double border-slate-900 pb-4 mb-6 text-center relative">
              <div className="flex items-center justify-between px-2 sm:px-6">
                <img
                  src="/images/logo-pemkot-bandar-lampung.jpg"
                  alt="Logo Pemkot"
                  className="h-16 w-auto object-contain"
                />
                <div className="text-center flex-1 px-4">
                  <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-slate-900">
                    Pemerintah Kota Bandar Lampung
                  </h3>
                  <h2 className="text-base sm:text-xl font-black uppercase text-slate-900 tracking-tight">
                    Dinas Koperasi dan Usaha Mikro Kecil Menengah
                  </h2>
                  <p className="text-[11px] text-slate-700 leading-snug mt-1">
                    Jl. Dr. Susilo No. 2, Sumur Batu, Kec. Teluk Betung Utara, Kota Bandar Lampung, Lampung 35214
                  </p>
                  <p className="text-[10px] text-slate-600 font-medium">
                    Laman: <u>bandarlampungkota.go.id</u> &bull; Pos-el: <u>diskopumkm@bandarlampungkota.go.id</u>
                  </p>
                </div>
                <img
                  src="/images/logo-universitas-teknokrat-indonesia.png"
                  alt="Logo Teknokrat"
                  className="h-16 w-auto object-contain"
                />
              </div>
            </div>

            {/* Judul & Nomor Surat */}
            <div className="text-center space-y-1 mb-6">
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wide text-slate-900 underline underline-offset-4">
                Rekapitulasi Pendataan dan Pemetaan Spasial PKL
              </h1>
              <div className="text-xs font-mono font-semibold text-slate-700">
                Nomor: 518 / SSV / DISKOP-BL / XI / 2026
              </div>
              <div className="text-[11px] text-slate-600">
                Filter Wilayah: <strong>{selectedDistrict}</strong> &bull; Dicetak pada: {new Date().toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </div>
            </div>

            {/* Filter Wilayah (Hanya tampil di layar) */}
            <div className="p-3 bg-surface-container-low rounded-xl border border-border-subtle flex items-center justify-between gap-4 mb-6 print:hidden">
              <div className="flex items-center gap-2 text-xs">
                <Filter className="w-4 h-4 text-primary" />
                <span className="font-semibold text-text-primary">Filter Kecamatan:</span>
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="bg-white border border-border-subtle rounded-xl px-3 py-1.5 text-text-primary outline-none focus:border-primary transition-all text-xs"
                >
                  <option value="Semua">Semua Wilayah Bandar Lampung</option>
                  {DISTRICTS.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div className="text-xs text-text-muted font-semibold">
                Total <span className="text-primary font-bold">{filteredVendors.length}</span> pedagang terdata
              </div>
            </div>

            {/* Tabel Data Rekapitulasi */}
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-900 border-b-2 border-slate-300">
                  <tr>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300 w-10 text-center">No</th>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300">ID Lapak</th>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300">Nama Usaha</th>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300">Pemilik</th>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300">Kategori</th>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300">Kecamatan</th>
                    <th className="py-2.5 px-3 font-bold border-r border-slate-300">Titik Koordinat</th>
                    <th className="py-2.5 px-3 font-bold text-center">Status Verifikasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredVendors.map((vendor, idx) => (
                    <tr key={vendor.id} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-mono text-center border-r border-slate-200">{idx + 1}</td>
                      <td className="py-2 px-3 font-mono font-semibold text-slate-800 border-r border-slate-200">{vendor.id}</td>
                      <td className="py-2 px-3 font-bold text-slate-900 border-r border-slate-200">{vendor.businessName}</td>
                      <td className="py-2 px-3 text-slate-800 border-r border-slate-200">{vendor.ownerName}</td>
                      <td className="py-2 px-3 text-slate-700 border-r border-slate-200">{vendor.category}</td>
                      <td className="py-2 px-3 text-slate-700 border-r border-slate-200">{vendor.district}</td>
                      <td className="py-2 px-3 font-mono text-[10px] text-slate-600 border-r border-slate-200">
                        {vendor.latitude?.toFixed(4)}, {vendor.longitude?.toFixed(4)}
                      </td>
                      <td className="py-2 px-3 text-center capitalize font-bold">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${
                          vendor.status === 'terverifikasi'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : vendor.status === 'revisi'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-slate-100 text-slate-800 border border-slate-300'
                        }`}>
                          {vendor.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Kolom Tanda Tangan Pengesahan Kedinasan */}
            <div className="mt-12 pt-6 grid grid-cols-2 gap-8 text-xs text-slate-900 break-inside-avoid">
              <div className="text-center space-y-1">
                <div>Mengetahui,</div>
                <div className="font-bold uppercase">Petugas Administrator Sistem</div>
                <div className="h-16 flex items-center justify-center text-text-muted/40 text-[11px] italic">
                  [ Tanda Tangan &amp; Cap Sistem ]
                </div>
                <div className="font-bold underline underline-offset-2">ADMINISTRATOR LAMPUNG MARKET</div>
                <div className="text-[10px] text-slate-600">NIP. 19850412 201101 1 003</div>
              </div>

              <div className="text-center space-y-1">
                <div>Bandar Lampung, {new Date().toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}</div>
                <div className="font-bold uppercase">Kepala Dinas Koperasi &amp; UMKM</div>
                <div className="h-16 flex items-center justify-center text-text-muted/40 text-[11px] italic">
                  [ Tanda Tangan &amp; Cap Basah ]
                </div>
                <div className="font-bold underline underline-offset-2">Dr. H. AHMAD HUSAIN, S.E., M.M.</div>
                <div className="text-[10px] text-slate-600">Pembina Utama Muda / NIP. 19740815 199803 1 005</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

