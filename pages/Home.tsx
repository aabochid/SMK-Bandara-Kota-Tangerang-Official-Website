
import React from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

const Home: React.FC = () => {
  const { siteData } = useSite();

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/40 z-10"></div>
        <img 
          src={siteData.heroImage} 
          alt="smk bandara background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl animate-in slide-in-from-left duration-1000">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Terbang Tinggi Menuju <span className="text-blue-400">Masa Depan</span> Gemilang
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-slate-200">
              SMK Bandara Kota Tangerang: Tempat lahirnya profesional muda yang kompeten, berkarakter, dan siap bersaing di era digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/spmb" 
                className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all text-center shadow-lg hover:scale-105 active:scale-95"
              >
                Pendaftaran Siswa Baru (SPMB)
              </Link>
              <Link 
                to="/profil" 
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all text-center"
              >
                Jelajahi Profil Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sambutan Kepala Sekolah */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-64 h-64 bg-blue-100 rounded-3xl -z-10"></div>
            <img 
              src={siteData.headmaster.image} 
              alt="Kepala Sekolah" 
              className="rounded-3xl shadow-2xl object-cover aspect-[4/5] w-full"
            />
            <div className="absolute bottom-6 right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
              <p className="font-bold text-slate-900 text-lg">{siteData.headmaster.name}</p>
              <p className="text-blue-600 font-medium">{siteData.headmaster.title}</p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-slate-900">Kata Sambutan</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed italic">
              "{siteData.headmaster.quote}"
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              {siteData.headmaster.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Program Keahlian Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Program Keahlian Kami</h2>
          <p className="text-slate-500">Mencetak lulusan siap kerja di bidang yang paling dicari dunia industri saat ini.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteData.programs.map((p) => (
            <div key={p.code} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-black mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {p.code}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{p.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8">{p.desc}</p>
              <Link to="/akademik" className="text-blue-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Pelajari Lebih Lanjut
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Berita Terbaru Section */}
      <section className="bg-slate-50 py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Berita Terbaru</h2>
              <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
            </div>
            <Link to="/berita" className="text-blue-600 font-bold hover:underline flex items-center gap-2">
              Lihat Semua Berita
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.news.slice(0, 3).map((post) => (
              <Link 
                key={post.id} 
                to={`/blog/${post.id}`}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.image || "https://picsum.photos/800/600"} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-600 mb-3 uppercase tracking-widest">
                    <span>{post.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2 flex-1">
                    {post.excerpt}
                  </p>
                  <span className="text-xs text-slate-400 font-medium">{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-blue-600 rounded-[3rem] py-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-6">Siap Menjadi Bagian Dari Kami?</h2>
          <p className="text-xl mb-10 text-blue-100">Pendaftaran Siswa Baru Tahun Pelajaran {siteData.spmbYear} telah dibuka.</p>
          <Link 
            to="/spmb" 
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full text-xl font-bold hover:bg-blue-50 transition-all shadow-xl hover:scale-105"
          >
            Daftar SPMB Online
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
