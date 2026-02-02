
import React from 'react';
import { useSite } from '../context/SiteContext';

const Gallery: React.FC = () => {
  const { siteData } = useSite();

  return (
    <div className="pb-24">
      <div className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-slate-900">Galeri Kegiatan</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Momen-momen berharga dan keceriaan civitas akademika SMK Bandara Kota Tangerang.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        {siteData.gallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.gallery.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-3xl shadow-md bg-white">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <h3 className="text-white font-bold text-xl">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400 italic">
            Belum ada foto yang ditambahkan ke galeri.
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
