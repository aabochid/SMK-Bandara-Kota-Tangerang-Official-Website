
import React from 'react';
import { useSite } from '../context/SiteContext';

const Programs: React.FC = () => {
  const { siteData } = useSite();

  const facilities = [
    {
      name: "Laboratorium Komputer",
      icon: "💻",
      desc: "Lab dengan spesifikasi tinggi untuk menunjang pembelajaran AKL dan BDP."
    },
    {
      name: "Perpustakaan Digital",
      icon: "📚",
      desc: "Akses ribuan judul buku dan jurnal secara digital di mana saja."
    },
    {
      name: "Ruang Seni & Kreativitas",
      icon: "🎨",
      desc: "Wadah pengembangan bakat seni, musik, dan desain bagi para siswa."
    }
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-blue-600 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold mb-6">Program Keahlian</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Kurikulum Merdeka yang dirancang untuk membangun kompetensi nyata sesuai minat bakat siswa.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-24">
        
        {/* Kompetensi Keahlian */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 uppercase tracking-wider">Kompetensi Keahlian</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.programs.map((item) => (
              <div key={item.code} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col">
                <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <span className="bg-blue-600 px-3 py-1 rounded-lg text-sm font-bold">{item.code}</span>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <p className="text-slate-600 leading-relaxed mb-8 flex-1">
                    {item.desc}
                  </p>
                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">Unggulan:</h4>
                    {item.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-500">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        <span className="text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fasilitas */}
        <section className="bg-slate-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Fasilitas Unggulan</h2>
              <p className="text-slate-600">Dukungan sarana prasarana terbaik untuk kenyamanan belajar.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {facilities.map((fac, i) => (
                <div key={i} className="text-center space-y-4">
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-md mx-auto flex items-center justify-center text-4xl">
                    {fac.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{fac.name}</h3>
                  <p className="text-slate-500">{fac.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Programs;
