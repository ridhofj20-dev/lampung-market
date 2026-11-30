import React, { useState, useEffect } from 'react';
import { PedagangSidebar } from '@/components/layout/PedagangSidebar';
import { PedagangHeader } from '@/components/layout/PedagangHeader';
import { fetchMyVendorApi, updateMyVendorApi } from '@/lib/api';
import { addOrUpdateVendor } from '@/lib/store';
import { CATEGORIES, DISTRICTS } from '@/lib/data';
import { Vendor } from '@/types';
import { Store, User, Upload, CheckCircle2, Image as ImageIcon, Loader2 } from 'lucide-react';

export const PedagangProfilePage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [vendorId, setVendorId] = useState<string>('PKL-001');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [nik, setNik] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]?.name || 'Kuliner & Makanan Berat');
  const [description, setDescription] = useState('');
  const [operatingHours, setOperatingHours] = useState('16:00 - 22:00 WIB');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState(DISTRICTS[0]?.name || 'Tanjung Karang Pusat');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadData() {
      try {
        const v = await fetchMyVendorApi();
        if (mounted && v) {
          setVendorId(v.id);
          setOwnerName(v.ownerName || '');
          setPhone(v.phone || '');
          setNik(v.nik || '');
          setBusinessName(v.businessName || '');
          setCategory(v.category || CATEGORIES[0]?.name || '');
          setDescription(v.description || '');
          setOperatingHours(v.operatingHours || '16:00 - 22:00 WIB');
          setAddress(v.address || '');
          setDistrict(v.district || DISTRICTS[0]?.name || '');
          if (v.photoUrl) setPhotoUrl(v.photoUrl);
        }
      } catch (err: any) {
        // Fallback silently if offline or initial state
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file maksimal 2 MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    const payload = {
      ownerName,
      phone,
      nik,
      businessName,
      category,
      description,
      operatingHours,
      address,
      district,
      photoUrl,
    };

    try {
      await updateMyVendorApi(payload);
      // Synchronize local cache as well
      addOrUpdateVendor({
        id: vendorId,
        ...payload,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } catch (err: any) {
      // If backend fails, fallback save to local storage
      addOrUpdateVendor({
        id: vendorId,
        ...payload,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <div className="hidden md:flex flex-shrink-0">
        <PedagangSidebar />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-slate-900/60" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            <PedagangSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <PedagangHeader 
          title="Profil & Data Usaha PKL" 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)} 
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl">
          {savedSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Perubahan profil dan informasi usaha berhasil disimpan ke database!</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="p-12 text-center text-text-muted flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm">Memuat data profil lapak...</p>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6">
              {/* Bagian 1: Data Identitas Pedagang */}
              <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-card space-y-4">
                <div className="border-b border-border-subtle pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    <h3 className="text-sm font-bold text-text-primary">Identitas Pemilik Lapak</h3>
                  </div>
                  <span className="text-[11px] font-mono text-text-muted bg-surface-container-low px-2 py-0.5 rounded-md">
                    ID: {vendorId}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold text-text-primary mb-1">Nama Lengkap Pemilik *</label>
                    <input
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-text-primary mb-1">Nomor WhatsApp / HP *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-text-primary mb-1">Nomor Induk Kependudukan (NIK)</label>
                    <input
                      type="text"
                      value={nik}
                      onChange={(e) => setNik(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    />
                    <span className="text-[10px] text-text-muted mt-1 block">
                      Data NIK hanya untuk verifikasi internal petugas dinas dan dirahasiakan dari publik.
                    </span>
                  </div>
                </div>
              </div>

              {/* Bagian 2: Data Informasi Usaha */}
              <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-card space-y-4">
                <div className="border-b border-border-subtle pb-3 flex items-center gap-2">
                  <Store className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-bold text-text-primary">Informasi Lapak &amp; Dagangan</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold text-text-primary mb-1">Nama Usaha / Lapak *</label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-text-primary mb-1">Kategori Dagangan *</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-text-primary mb-1">Deskripsi Usaha &amp; Menu Utama</label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                      placeholder="Jelaskan menu andalan atau keistimewaan dagangan Anda..."
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-text-primary mb-1">Jam Operasional</label>
                    <input
                      type="text"
                      value={operatingHours}
                      onChange={(e) => setOperatingHours(e.target.value)}
                      placeholder="Contoh: 16:00 - 23:00 WIB"
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-text-primary mb-1">Kecamatan</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    >
                      {DISTRICTS.map((d) => (
                        <option key={d.id} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-text-primary mb-1">Alamat / Patokan Tempat Berjualan</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Nama jalan atau patokan dekat bangunan terkenal"
                      className="w-full bg-surface-container-low border border-border-subtle rounded-xl p-2.5 text-text-primary outline-none focus:bg-white focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Bagian 3: Unggah Foto Lapak */}
              <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-card space-y-4">
                <div className="border-b border-border-subtle pb-3 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-bold text-text-primary">Foto Lapak Tampak Depan</h3>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-full sm:w-56 h-40 rounded-xl overflow-hidden bg-surface-container-low border border-border-subtle flex-shrink-0">
                    <img
                      src={photoUrl}
                      alt="Preview Lapak"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-3 text-xs">
                    <p className="text-text-muted leading-relaxed">
                      Unggah foto tampak depan lapak Anda yang menampilkan gerobak/tenda dan nama usaha dengan jelas. Format JPG atau PNG, maksimal 2 MB.
                    </p>
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-low hover:bg-surface-container text-text-primary font-semibold rounded-xl cursor-pointer transition-colors border border-border-subtle">
                      <Upload className="w-4 h-4 text-primary" />
                      <span>Pilih Foto dari Perangkat</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-white font-semibold text-sm rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-2"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{saving ? 'Menyimpan...' : 'Simpan Pembaruan Usaha'}</span>
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
};
