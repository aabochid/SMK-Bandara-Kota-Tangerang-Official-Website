
import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';

const ELearning: React.FC = () => {
  const { siteData } = useSite();
  const [activeTab, setActiveTab] = useState('modul');

  // Use data from context
  const { modules, libraryItems } = siteData.elearning;

  const SidebarItem = ({ id, label, icon }: { id: string, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
        activeTab === id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* LMS Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <SidebarItem id="modul" label="Modul Pembelajaran" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>} />
          <SidebarItem id="perpus" label="Perpustakaan Digital" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>} />
        </aside>

        {/* Content Area */}
        <main className="flex-grow min-h-[600px]">
          {activeTab === 'modul' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-300">
              <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900">Modul Pembelajaran</h1>
                  <p className="text-slate-500">Akses materi belajar digital PDF, Video, dan Presentasi.</p>
                </div>
                <div className="relative">
                  <input type="text" placeholder="Cari materi..." className="pl-10 pr-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64" />
                  <svg className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {modules.length > 0 ? modules.map((m, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-500 transition-all flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{m.icon}</div>
                      <div>
                        <p className="font-bold text-slate-900">{m.title}</p>
                        <p className="text-xs text-slate-400">{m.type} • {m.size}</p>
                      </div>
                    </div>
                    {m.fileData ? (
                      <a 
                        href={m.fileData} 
                        download={`${m.title.replace(/\s+/g, '_')}`}
                        className="p-3 bg-slate-100 rounded-xl text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all"
                        title="Unduh File"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      </a>
                    ) : (
                      <div className="p-3 bg-slate-50 rounded-xl text-slate-200 cursor-not-allowed">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                      </div>
                    )}
                  </div>
                )) : <div className="col-span-2 text-center py-20 text-slate-400 italic">Belum ada modul yang diunggah.</div>}
              </div>
            </div>
          )}

          {activeTab === 'perpus' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <header>
                <h1 className="text-3xl font-bold text-slate-900">Perpustakaan Digital</h1>
                <p className="text-slate-500">Koleksi referensi dan literasi pendukung belajar.</p>
              </header>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {libraryItems.length > 0 ? libraryItems.map(item => (
                  <div key={item.id} className="space-y-3">
                    <div className="aspect-[3/4] bg-slate-200 rounded-2xl shadow-inner border border-slate-100 flex items-center justify-center relative overflow-hidden group">
                      <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                      {item.fileData && (
                        <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <a 
                            href={item.fileData} 
                            download={`${item.title.replace(/\s+/g, '_')}`}
                            className="text-white font-bold text-xs bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md"
                           >
                            Unduh E-Book
                           </a>
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                    {item.fileData ? (
                      <a href={item.fileData} target="_blank" className="text-xs font-bold text-blue-600 hover:underline">Baca Sekarang →</a>
                    ) : (
                      <p className="text-xs text-slate-300 italic">No File Available</p>
                    )}
                  </div>
                )) : <div className="col-span-4 text-center py-20 text-slate-400 italic">Perpustakaan kosong.</div>}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ELearning;
