
import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { Link } from 'react-router-dom';

const SPMB: React.FC = () => {
  const { siteData, addApplicant } = useSite();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [regId, setRegId] = useState('');
  
  const [formData, setFormData] = useState({
    namaLengkap: '',
    nik: '',
    noKK: '',
    nisn: '',
    asalSekolah: '',
    whatsapp: '',
    pilihanJurusan: '',
    namaOrangTua: '',
    whatsappOrangTua: '',
    alamat: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Kirim ke context
    setTimeout(() => {
      addApplicant(formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
      setRegId(`REG-${Math.floor(Math.random() * 90000) + 10000}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl p-12 text-center animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Pendaftaran Berhasil!</h1>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Terima kasih, <span className="font-bold text-blue-600">{formData.namaLengkap}</span>. Data pendaftaran Anda telah kami terima. Tim panitia SPMB SMK Bandara akan menghubungi Anda melalui WhatsApp dalam waktu 1x24 jam untuk langkah selanjutnya.
          </p>
          <div className="bg-slate-50 rounded-2xl p-6 text-left mb-8 space-y-2 border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ringkasan Pendaftaran:</p>
            <p className="text-sm"><strong>No. Pendaftaran:</strong> {regId}</p>
            <p className="text-sm"><strong>Jurusan:</strong> {formData.pilihanJurusan}</p>
            <p className="text-sm"><strong>NISN:</strong> {formData.nisn}</p>
            <p className="text-sm"><strong>NIK:</strong> {formData.nik}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/" className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg text-center">
              Kembali ke Beranda
            </Link>
            <button onClick={() => setIsSubmitted(false)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all">
              Daftar Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Pendaftaran Online</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Mulai langkah suksesmu hari ini. Silakan isi formulir di bawah ini dengan data yang sebenar-benarnya.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">1</span>
                  Identitas Calon Siswa
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nama Lengkap</label>
                    <input 
                      required
                      type="text" 
                      name="namaLengkap"
                      value={formData.namaLengkap}
                      onChange={handleChange}
                      placeholder="Sesuai Ijazah/Akte" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">NIK Calon Siswa</label>
                    <input 
                      required
                      type="text" 
                      name="nik"
                      value={formData.nik}
                      onChange={handleChange}
                      placeholder="16 Digit NIK" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">No. Kartu Keluarga</label>
                    <input 
                      required
                      type="text" 
                      name="noKK"
                      value={formData.noKK}
                      onChange={handleChange}
                      placeholder="16 Digit No. KK" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">NISN</label>
                    <input 
                      required
                      type="text" 
                      name="nisn"
                      value={formData.nisn}
                      onChange={handleChange}
                      placeholder="10 Digit NISN" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">No. WhatsApp / HP Siswa</label>
                    <input 
                      required
                      type="tel" 
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="Contoh: 08123456789" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nama Orang Tua / Wali</label>
                    <input 
                      required
                      type="text" 
                      name="namaOrangTua"
                      value={formData.namaOrangTua}
                      onChange={handleChange}
                      placeholder="Nama Ayah/Ibu/Wali" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">No. WhatsApp / HP Orang Tua</label>
                    <input 
                      required
                      type="tel" 
                      name="whatsappOrangTua"
                      value={formData.whatsappOrangTua}
                      onChange={handleChange}
                      placeholder="Contoh: 08129876543" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Alamat Lengkap</label>
                  <textarea 
                    required
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Alamat domisili sesuai KK/KTP" 
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              <hr className="border-slate-100" />

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">2</span>
                  Akademik & Minat
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Asal Sekolah (SMP/MTs)</label>
                    <input 
                      required
                      type="text" 
                      name="asalSekolah"
                      value={formData.asalSekolah}
                      onChange={handleChange}
                      placeholder="Nama Sekolah Asal" 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Pilihan Jurusan</label>
                    <select 
                      required
                      name="pilihanJurusan"
                      value={formData.pilihanJurusan}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    >
                      <option value="">Pilih Kompetensi Keahlian</option>
                      {siteData.programs.map(p => (
                        <option key={p.code} value={p.title}>{p.title} ({p.code})</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${
                    isSubmitting 
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/20 hover:-translate-y-1 active:translate-y-0'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-6 w-6 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sedang Memproses...
                    </>
                  ) : (
                    <>
                      Kirim Formulir Pendaftaran
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-slate-400 mt-4 italic">
                  * Dengan mengeklik tombol di atas, Anda menyetujui syarat & ketentuan pendaftaran di SMK Bandara Kota Tangerang.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SPMB;
