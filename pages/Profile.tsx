
import React from 'react';
import { useSite } from '../context/SiteContext';

const Profile: React.FC = () => {
  const { siteData } = useSite();

  return (
    <div className="pb-24">
      {/* Header Profile */}
      <div className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-slate-900">Profil Sekolah</h1>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto">
            Mengenal lebih dekat {siteData.schoolName} {siteData.schoolSubName}: Dedikasi kami untuk pendidikan vokasi berkualitas.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-16">
          
          {/* Sejarah Singkat */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="p-3 bg-blue-100 rounded-xl text-blue-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              </span>
              <h2 className="text-3xl font-bold text-slate-900">Sejarah Singkat</h2>
            </div>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed whitespace-pre-wrap">
              {siteData.history.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Visi & Misi */}
          <section className="bg-blue-600 text-white p-12 rounded-[2.5rem] shadow-lg">
            <div className="space-y-12">
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-blue-200 mb-4">Visi Kami</h3>
                <p className="text-3xl font-bold leading-tight">{siteData.vision}</p>
              </div>
              <div className="w-full h-px bg-white/20"></div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-blue-200 mb-6">Misi Kami</h3>
                <ul className="space-y-4">
                  {siteData.mission.map((m, i) => (
                    m.trim() && (
                      <li key={i} className="flex gap-4 items-start text-lg">
                        <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 font-bold">{i + 1}</span>
                        <p>{m}</p>
                      </li>
                    )
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Akreditasi */}
          <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 bg-white rounded-full shadow-md flex items-center justify-center border-4 border-blue-500">
                <span className="text-5xl font-black text-blue-600">B</span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Terakreditasi B (Baik)</h3>
                <p className="text-slate-600 text-lg">
                  {siteData.schoolName} secara resmi memegang predikat Akreditasi B dari Badan Akreditasi Nasional Sekolah/Madrasah (BAN-S/M). Hal ini menegaskan komitmen kami dalam menjaga standar mutu pendidikan nasional.
                </p>
              </div>
            </div>
          </section>

          {/* Fokus Pendidikan */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="p-3 bg-blue-100 rounded-xl text-blue-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.183.445l-1.668 1.251A2 2 0 003.5 18h17a2 2 0 001.251-3.572l-2.323-1.742z" /><path d="M12 11V3L4 14h7v7l9-11h-7z" /></svg>
              </span>
              <h2 className="text-3xl font-bold text-slate-900">Karakter & Teknologi</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-blue-600">Pendidikan Karakter</h4>
                <p className="text-slate-600 leading-relaxed">
                  Kami percaya bahwa kecerdasan tanpa karakter hanyalah sia-sia. Di {siteData.schoolName}, siswa dibekali dengan pembiasaan disiplin, etika kerja, dan nilai-nilai religius dalam setiap kegiatan belajar mengajar.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-blue-600">Integrasi Teknologi</h4>
                <p className="text-slate-600 leading-relaxed">
                  Sebagai sekolah yang berorientasi masa depan, teknologi adalah nafas kami. Penggunaan Learning Management System (LMS), akses digital library, dan pembelajaran berbasis proyek digital menjadi standar kami.
                </p>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <p className="text-slate-500 mb-6 italic">"Join our community and build your legacy."</p>
            <a 
              href={siteData.socials.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-blue-700 transition-all inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.675 1.439 5.662 1.439h.05c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
