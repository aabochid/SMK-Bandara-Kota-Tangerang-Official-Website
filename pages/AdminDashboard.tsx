
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSite, ELearningModule, LibraryItem, Applicant, BlogPost } from '../context/SiteContext';

const AdminDashboard: React.FC = () => {
  const { siteData, updateSiteData, deleteApplicant, isLoggedIn, logout } = useSite();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pendaftar');
  const [formData, setFormData] = useState(siteData);
  const [success, setSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

  // News States
  const [isEditingNews, setIsEditingNews] = useState(false);
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsFormData, setNewsFormData] = useState<Omit<BlogPost, 'id'>>({
    title: '',
    excerpt: '',
    content: '',
    date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    category: 'Kegiatan Sekolah',
    author: 'Admin Sekolah',
    image: ''
  });

  // E-Learning Local States
  const [newModule, setNewModule] = useState({ title: '', type: 'PDF', size: '', icon: '📄', fileData: '', fileName: '' });
  const [newLibItem, setNewLibItem] = useState({ title: '', fileData: '', fileName: '' });

  // Gallery States
  const [newGalleryItem, setNewGalleryItem] = useState({ title: '', url: '' });

  useEffect(() => {
    setFormData(siteData);
  }, [siteData]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  const handleSave = () => {
    updateSiteData(formData);
    setSuccess(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string, size?: string, name?: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
      const sizeStr = parseFloat(sizeInMB) < 1 ? `${(file.size / 1024).toFixed(0)} KB` : `${sizeInMB} MB`;
      const name = file.name;

      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string, sizeStr, name);
      };
      reader.readAsDataURL(file);
    }
  };

  const exportToCSV = () => {
    if (siteData.applicants.length === 0) {
      alert("Tidak ada data pendaftar untuk diunduh.");
      return;
    }
    const headers = ["ID Pendaftaran", "Tanggal Daftar", "Nama Lengkap", "NIK", "No KK", "NISN", "Asal Sekolah", "WhatsApp Siswa", "Pilihan Jurusan", "Nama Orang Tua", "WhatsApp Orang Tua", "Alamat"];
    const rows = siteData.applicants.map(app => [
      app.id, app.timestamp, app.namaLengkap, `'${app.nik}`, `'${app.noKK}`, `'${app.nisn}`, app.asalSekolah, app.whatsapp, app.pilihanJurusan, app.namaOrangTua, app.whatsappOrangTua, `"${app.alamat.replace(/"/g, '""')}"`
    ]);
    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Data_Pendaftar_SMK_Bandara_${new Date().toLocaleDateString('id-ID').replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveNews = () => {
    if (!newsFormData.title || !newsFormData.content) return;
    let updatedNews = [...formData.news];
    if (editingNewsId) {
      updatedNews = updatedNews.map(n => n.id === editingNewsId ? { ...newsFormData, id: editingNewsId } : n);
    } else {
      const newId = newsFormData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      updatedNews = [{ ...newsFormData, id: `${newId}-${Date.now()}` }, ...updatedNews];
    }
    const newSiteData = { ...formData, news: updatedNews };
    setFormData(newSiteData);
    updateSiteData(newSiteData);
    setIsEditingNews(false);
    setEditingNewsId(null);
    setNewsFormData({ title: '', excerpt: '', content: '', date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), category: 'Kegiatan Sekolah', author: 'Admin Sekolah', image: '' });
  };

  const deleteNews = (id: string) => {
    if (window.confirm('Hapus berita ini?')) {
      const updatedNews = formData.news.filter(n => n.id !== id);
      setFormData({ ...formData, news: updatedNews });
    }
  };

  const addModule = () => {
    if (newModule.title) {
      const moduleToAdd = { 
        id: `mod-${Date.now()}`, 
        title: newModule.title, 
        type: newModule.type, 
        size: newModule.size, 
        icon: newModule.icon,
        fileData: newModule.fileData 
      };
      const updatedModules = [...formData.elearning.modules, moduleToAdd];
      setFormData({ ...formData, elearning: { ...formData.elearning, modules: updatedModules } });
      setNewModule({ title: '', type: 'PDF', size: '', icon: '📄', fileData: '', fileName: '' });
    }
  };

  const deleteModule = (id: string) => {
    const updatedModules = formData.elearning.modules.filter(m => m.id !== id);
    setFormData({ ...formData, elearning: { ...formData.elearning, modules: updatedModules } });
  };

  const addLibItem = () => {
    if (newLibItem.title) {
      const itemToAdd = { 
        id: `lib-${Date.now()}`, 
        title: newLibItem.title, 
        fileData: newLibItem.fileData 
      };
      const updatedLib = [...formData.elearning.libraryItems, itemToAdd];
      setFormData({ ...formData, elearning: { ...formData.elearning, libraryItems: updatedLib } });
      setNewLibItem({ title: '', fileData: '', fileName: '' });
    }
  };

  const deleteLibItem = (id: string) => {
    const updatedLib = formData.elearning.libraryItems.filter(l => l.id !== id);
    setFormData({ ...formData, elearning: { ...formData.elearning, libraryItems: updatedLib } });
  };

  const addGalleryItem = () => {
    if (newGalleryItem.title && newGalleryItem.url) {
      setFormData({ ...formData, gallery: [{ id: Date.now().toString(), ...newGalleryItem }, ...formData.gallery] });
      setNewGalleryItem({ title: '', url: '' });
    }
  };

  const tabs = [
    { id: 'pendaftar', label: 'Data Pendaftar (SPMB)' },
    { id: 'berita', label: 'Kelola Berita' },
    { id: 'beranda', label: 'Identitas & Beranda' },
    { id: 'profil', label: 'Visi, Misi & Sejarah' },
    { id: 'program', label: 'Program Keahlian' },
    { id: 'media', label: 'Upload Galeri' },
    { id: 'elearning', label: 'Kelola E-Learning' },
  ];

  const filteredApplicants = siteData.applicants.filter(a => 
    a.namaLengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.nisn.includes(searchTerm) ||
    a.pilihanJurusan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isDirty = JSON.stringify(formData) !== JSON.stringify(siteData);

  const ImageUploader = ({ label, currentImage, onUpload, id }: { label: string, currentImage: string, onUpload: (b64: string) => void, id: string }) => (
    <div className="space-y-4">
      <label className="text-sm font-bold text-slate-500 uppercase tracking-widest block">{label}</label>
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {currentImage && (
          <div className="relative w-40 h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <img src={currentImage} className="w-full h-full object-cover" alt="Preview" />
          </div>
        )}
        <div className="flex-1 w-full">
          <input type="file" id={id} accept="image/*" onChange={(e) => handleFileUpload(e, b64 => onUpload(b64))} className="hidden" />
          <label htmlFor={id} className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-500 font-bold text-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4-4m4 4v12" /></svg>
            Pilih Foto dari Perangkat
          </label>
        </div>
      </div>
    </div>
  );

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-white text-slate-900 flex flex-col fixed h-full shadow-xl z-50 border-r border-slate-200">
        <div className="p-8 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center p-1 bg-blue-50 rounded-lg">
            <img src={formData.logoUrl} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold tracking-tight text-lg text-blue-900">SMK Bandara</span>
        </div>
        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setIsEditingNews(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-3 ${
                activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button onClick={() => { logout(); navigate('/'); }} className="w-full text-left px-4 py-3 rounded-xl text-red-500 font-medium hover:bg-red-50 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Keluar Panel
          </button>
        </div>
      </aside>

      <div className="w-64 flex-shrink-0"></div>

      <main className="flex-grow p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10 sticky top-0 bg-slate-50/90 backdrop-blur-md z-40 py-4 -mt-4 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Admin Panel</h1>
            <p className="text-slate-500">Halaman: <span className="text-blue-600 font-bold">{tabs.find(t => t.id === activeTab)?.label}</span></p>
          </div>
          <div className="flex items-center gap-4">
            {success && <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg font-bold animate-in fade-in">Tersimpan!</div>}
            {activeTab !== 'pendaftar' && activeTab !== 'berita' && (
              <button onClick={handleSave} disabled={!isDirty} className={`px-8 py-3 rounded-xl font-bold transition-all ${isDirty ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>
                Simpan Perubahan
              </button>
            )}
          </div>
        </header>

        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 p-10 min-h-[600px]">
          
          {activeTab === 'pendaftar' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-slate-900">Data Calon Siswa</h2>
                  <button onClick={exportToCSV} className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 active:scale-95 transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Download Data (CSV)
                  </button>
                </div>
                <div className="relative w-full md:w-80">
                  <input type="text" placeholder="Cari pendaftar..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Nama Lengkap</th>
                      <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredApplicants.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/50 group transition-colors">
                        <td className="py-4 px-4 font-bold text-slate-900">{app.namaLengkap}</td>
                        <td className="py-4 px-4 text-right">
                          <button onClick={() => setSelectedApplicant(app)} className="p-2 bg-blue-50 text-blue-600 rounded-lg">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'berita' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-900">Kolom Pengelolaan Berita</h2>
                <button onClick={() => setIsEditingNews(true)} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">Tulis Berita Baru</button>
              </div>
              {isEditingNews ? (
                <div className="bg-white p-8 rounded-3xl border border-slate-100 space-y-6">
                  <input type="text" value={newsFormData.title} onChange={e => setNewsFormData({...newsFormData, title: e.target.value})} className="w-full p-4 border rounded-xl" placeholder="Judul Berita" />
                  <ImageUploader label="Gambar Berita" currentImage={newsFormData.image} onUpload={b64 => setNewsFormData({...newsFormData, image: b64})} id="news-up" />
                  <textarea value={newsFormData.content} onChange={e => setNewsFormData({...newsFormData, content: e.target.value})} rows={10} className="w-full p-4 border rounded-xl" placeholder="Isi Berita"></textarea>
                  <div className="flex gap-4">
                    <button onClick={handleSaveNews} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Simpan</button>
                    <button onClick={() => setIsEditingNews(false)} className="bg-slate-200 px-8 py-3 rounded-xl font-bold">Batal</button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {formData.news.map(n => (
                    <div key={n.id} className="bg-white border rounded-[2rem] p-6 flex justify-between items-center">
                      <h3 className="font-bold truncate">{n.title}</h3>
                      <button onClick={() => deleteNews(n.id)} className="text-red-500 font-bold">Hapus</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'elearning' && (
            <div className="space-y-12 animate-in fade-in duration-500">
              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Kelola Modul Pembelajaran</h2>
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Judul Modul</label>
                      <input type="text" value={newModule.title} onChange={e => setNewModule({...newModule, title: e.target.value})} placeholder="Contoh: Modul Akuntansi Dasar" className="w-full p-4 border rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tipe & Icon</label>
                      <select value={newModule.type} onChange={e => {
                        const icon = e.target.value === 'PDF' ? '📄' : e.target.value === 'Video' ? '🎬' : '📖';
                        setNewModule({...newModule, type: e.target.value, icon});
                      }} className="w-full p-4 border rounded-xl">
                        <option value="PDF">PDF (Dokumen)</option>
                        <option value="Video">Video (MP4)</option>
                        <option value="E-Book">E-Book</option>
                        <option value="PPT">PowerPoint</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pilih File dari Device</label>
                      <input type="file" id="mod-file" onChange={e => handleFileUpload(e, (b64, size, name) => {
                        setNewModule({...newModule, fileData: b64, size: size || '', fileName: name || ''});
                      })} className="hidden" />
                      <label htmlFor="mod-file" className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-500 font-bold text-sm">
                        {newModule.fileName ? `Selesai: ${newModule.fileName}` : 'Klik untuk Unggah File'}
                      </label>
                      {newModule.size && <p className="text-[10px] text-emerald-600 font-bold">Ukuran Terdeteksi: {newModule.size}</p>}
                    </div>
                  </div>
                  <button onClick={addModule} className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold shadow-lg shadow-blue-600/20">Tambah Modul ke Daftar</button>
                  <div className="divide-y divide-slate-100">
                    {formData.elearning.modules.map(m => (
                      <div key={m.id} className="py-4 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <span className="text-2xl">{m.icon}</span>
                          <div>
                            <p className="font-bold text-slate-900">{m.title}</p>
                            <p className="text-xs text-slate-400">{m.type} • {m.size} {m.fileData ? '✅ File Siap' : '⚠️ No File'}</p>
                          </div>
                        </div>
                        <button onClick={() => deleteModule(m.id)} className="text-red-500 font-bold hover:bg-red-50 px-4 py-2 rounded-lg">Hapus</button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Kelola Perpustakaan Digital</h2>
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Judul Buku</label>
                      <input type="text" value={newLibItem.title} onChange={e => setNewLibItem({...newLibItem, title: e.target.value})} placeholder="Judul Buku/Referensi" className="w-full p-4 border rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Unggah E-Book</label>
                      <input type="file" id="lib-file" onChange={e => handleFileUpload(e, (b64, _, name) => {
                        setNewLibItem({...newLibItem, fileData: b64, fileName: name || ''});
                      })} className="hidden" />
                      <label htmlFor="lib-file" className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-500 font-bold text-sm">
                        {newLibItem.fileName ? `Selesai: ${newLibItem.fileName}` : 'Klik untuk Pilih E-Book'}
                      </label>
                    </div>
                  </div>
                  <button onClick={addLibItem} className="w-full bg-blue-600 text-white px-8 py-4 rounded-xl font-bold">Tambah ke Perpustakaan</button>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {formData.elearning.libraryItems.map(l => (
                      <div key={l.id} className="p-4 bg-slate-50 border rounded-2xl flex justify-between items-start">
                        <div>
                          <p className="font-bold text-sm text-slate-700 line-clamp-2">{l.title}</p>
                          {l.fileData && <p className="text-[10px] text-emerald-600 font-black mt-1">FILE OK</p>}
                        </div>
                        <button onClick={() => deleteLibItem(l.id)} className="text-red-500 hover:text-red-700">✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'beranda' && (
            <div className="space-y-12 animate-in fade-in duration-500">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Identitas & Beranda</h2>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Nama Sekolah</label>
                    <input type="text" value={formData.schoolName} onChange={e => setFormData({...formData, schoolName: e.target.value})} className="w-full px-5 py-4 border rounded-xl" />
                  </div>
                  <ImageUploader label="Logo Sekolah" id="logo-up" currentImage={formData.logoUrl} onUpload={b64 => setFormData({...formData, logoUrl: b64})} />
                  <ImageUploader label="Hero Image" id="hero-up" currentImage={formData.heroImage} onUpload={b64 => setFormData({...formData, heroImage: b64})} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profil' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Visi, Misi & Sejarah</h2>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <textarea value={formData.vision} onChange={e => setFormData({...formData, vision: e.target.value})} rows={3} className="w-full p-4 border rounded-xl" placeholder="Visi Sekolah"></textarea>
                <textarea value={formData.history} onChange={e => setFormData({...formData, history: e.target.value})} rows={10} className="w-full p-4 border rounded-xl" placeholder="Sejarah Sekolah"></textarea>
              </div>
            </div>
          )}

          {activeTab === 'program' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Kelola Program Keahlian</h2>
              {formData.programs.map((p, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 mb-4">
                  <input type="text" value={p.title} onChange={e => {
                    const nextP = [...formData.programs];
                    nextP[i].title = e.target.value;
                    setFormData({...formData, programs: nextP});
                  }} className="font-bold text-lg w-full mb-2 p-2" />
                  <textarea value={p.desc} onChange={e => {
                    const nextP = [...formData.programs];
                    nextP[i].desc = e.target.value;
                    setFormData({...formData, programs: nextP});
                  }} className="w-full p-2 text-slate-600" rows={3}></textarea>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <h2 className="text-2xl font-bold text-slate-900">Upload Galeri Foto</h2>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input type="text" value={newGalleryItem.title} onChange={e => setNewGalleryItem({...newGalleryItem, title: e.target.value})} placeholder="Keterangan Foto" className="p-4 border rounded-xl" />
                  {/* Fix: removed duplicate id attribute from ImageUploader */}
                  <ImageUploader label="Pilih Foto" id="gal-up-file" currentImage={newGalleryItem.url} onUpload={b64 => setNewGalleryItem({...newGalleryItem, url: b64})} />
                </div>
                <button onClick={addGalleryItem} className="bg-blue-600 text-white px-12 py-4 rounded-xl font-bold">Tambahkan ke Galeri</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mt-12">
                {formData.gallery.map(g => (
                  <div key={g.id} className="relative group rounded-3xl overflow-hidden h-48">
                    <img src={g.url} className="w-full h-full object-cover" />
                    <button onClick={() => setFormData({...formData, gallery: formData.gallery.filter(x => x.id !== g.id)})} className="absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full">✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {selectedApplicant && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="bg-white rounded-[2.5rem] p-10 max-w-2xl w-full">
            <h3 className="text-2xl font-bold mb-4">{selectedApplicant.namaLengkap}</h3>
            <p className="text-slate-600 mb-8">{selectedApplicant.alamat}</p>
            <button onClick={() => setSelectedApplicant(null)} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
