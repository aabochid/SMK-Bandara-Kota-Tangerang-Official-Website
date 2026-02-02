
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

const Navbar: React.FC = () => {
  const { siteData } = useSite();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const menuItems = [
    { label: 'Beranda', href: '/' },
    { 
      label: 'Profil', 
      submenu: [
        { label: 'Sejarah & Visi Misi', href: '/profil' },
        { label: 'Struktur Organisasi', href: '/profil' },
        { label: 'Akreditasi', href: '/profil' }
      ] 
    },
    { 
      label: 'Akademik', 
      submenu: [
        { label: 'Program Keahlian', href: '/akademik' },
        { label: 'Kurikulum Merdeka', href: '/akademik' }
      ] 
    },
    { label: 'E-Learning', href: '/elearning' },
    { label: 'Berita', href: '/berita' },
    { label: 'Galeri', href: '/galeri' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <img src={siteData.logoUrl} alt="Logo SMK Bandara" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-lg font-bold text-slate-900 block leading-tight">SMK BANDARA</span>
                <span className="text-xs text-slate-500 block">KOTA TANGERANG</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div 
                key={item.label} 
                className="relative group py-2"
                onMouseEnter={() => setActiveSubmenu(item.label)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                {item.href ? (
                  <Link to={item.href} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <button className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center">
                    {item.label}
                    <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}

                {item.submenu && activeSubmenu === item.label && (
                  <div className="absolute top-full left-0 w-48 bg-white border border-slate-100 shadow-xl rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.href}
                        className="block px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link 
              to="/spmb" 
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Daftar Sekarang
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2">
          {menuItems.map((item) => (
            <div key={item.label}>
              {item.href ? (
                <Link
                  to={item.href}
                  className="block py-3 text-slate-600 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <div className="py-3 text-slate-400 font-bold text-xs uppercase tracking-wider">{item.label}</div>
              )}
              {item.submenu && item.submenu.map((sub) => (
                <Link
                  key={sub.label}
                  to={sub.href}
                  className="block py-2 pl-4 text-slate-600"
                  onClick={() => setIsOpen(false)}
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          ))}
          <Link 
            to="/spmb" 
            className="block w-full text-center bg-blue-600 text-white px-6 py-3 rounded-xl font-bold mt-4"
          >
            Pendaftaran SPMB
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
