
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Applicant {
  id: string;
  timestamp: string;
  namaLengkap: string;
  nik: string;
  noKK: string;
  nisn: string;
  asalSekolah: string;
  whatsapp: string;
  pilihanJurusan: string;
  namaOrangTua: string;
  whatsappOrangTua: string;
  alamat: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  author: string;
  image: string;
}

interface Program {
  code: string;
  title: string;
  desc: string;
  features: string[];
}

interface GalleryItem {
  id: string;
  title: string;
  url: string;
}

interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  whatsapp: string;
}

export interface ELearningModule {
  id: string;
  title: string;
  type: string;
  size: string;
  icon: string;
  fileData?: string;
}

export interface QuizQuestion {
  id: string;
  q: string;
  a: string[];
  correct: number;
}

export interface LibraryItem {
  id: string;
  title: string;
  fileData?: string;
}

interface SiteData {
  schoolName: string;
  schoolSubName: string;
  logoUrl: string;
  heroImage: string;
  headmaster: {
    name: string;
    title: string;
    quote: string;
    desc: string;
    image: string;
  };
  vision: string;
  mission: string[];
  history: string;
  programs: Program[];
  spmbYear: string;
  gallery: GalleryItem[];
  socials: SocialLinks;
  elearning: {
    modules: ELearningModule[];
    quizQuestions: QuizQuestion[];
    libraryItems: LibraryItem[];
  };
  applicants: Applicant[];
  news: BlogPost[];
}

interface SiteContextType {
  siteData: SiteData;
  updateSiteData: (newData: Partial<SiteData>) => void;
  addApplicant: (applicant: Omit<Applicant, 'id' | 'timestamp'>) => void;
  deleteApplicant: (id: string) => void;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

const STORAGE_KEY = 'smk_bandara_site_data';

const defaultData: SiteData = {
  schoolName: "SMK BANDARA",
  schoolSubName: "KOTA TANGERANG",
  logoUrl: "https://i.ibb.co.com/TB3HKXn7/lodo.png",
  heroImage: "https://images.unsplash.com/photo-1523050335392-93851179ae22?auto=format&fit=crop&w=1920&q=80",
  headmaster: {
    name: "H. Abdul Hakim Mufid, S.HI., M.Pd",
    title: "Kepala Sekolah SMK Bandara",
    quote: "Assalamu'alaikum Wr. Wb. Selamat datang di SMK Bandara Kota Tangerang. Di era industri 4.0 ini, pendidikan bukan sekadar transfer ilmu, melainkan pembentukan karakter dan keterampilan praktis.",
    desc: "Melalui Kurikulum Merdeka dan kolaborasi aktif dengan dunia industri, kami memastikan setiap lulusan SMK Bandara memiliki 'link and match' yang kuat dengan dunia kerja.",
    image: "https://picsum.photos/600/700?random=1"
  },
  vision: "Menjadi lembaga pendidikan vokasi unggulan yang menghasilkan lulusan kompeten secara profesional, memiliki karakter luhur, religius, serta mampu beradaptasi dengan inovasi teknologi global pada tahun 2030.",
  mission: [
    "Menyelenggarakan pendidikan vokasi yang berbasis pada kebutuhan dunia usaha dan dunia industri (DUDI).",
    "Mengintegrasikan pendidikan karakter dan nilai-nilai spiritual dalam setiap aspek pembelajaran.",
    "Memfasilitasi penguasaan teknologi digital dan literasi informasi bagi seluruh civitas akademika."
  ],
  history: "SMK Bandara Kota Tangerang didirikan dengan semangat untuk menjawab tantangan ketersediaan tenaga kerja profesional di kawasan strategis penyangga Ibu Kota dan bandara internasional. Berawal dari inisiatif para pendidik yang melihat potensi besar anak muda Tangerang, sekolah ini resmi berdiri dan mulai beroperasi dengan visi mencetak lulusan yang mandiri.\n\nSeiring berjalannya waktu, SMK Bandara telah bertransformasi menjadi salah satu sekolah vokasi pilihan di Kota Tangerang. Kepercayaan masyarakat yang terus meningkat membawa kami untuk terus berinovasi dalam penyediaan fasilitas dan pengembangan kurikulum yang adaptif.",
  spmbYear: "2026/2027",
  programs: [
    {
      code: "PH",
      title: "Perhotelan",
      desc: "Mencetak tenaga profesional di bidang hospitality. Siswa belajar manajemen operasional hotel, front office, housekeeping, hingga food & beverage service.",
      features: ["Simulasi Lab Hotel", "Sertifikasi Kompetensi LSP", "Praktik Industri Bintang 5"]
    },
    {
      code: "AKL",
      title: "Akuntansi Keuangan Lembaga",
      desc: "Membekali siswa dengan kemampuan pengelolaan keuangan, audit, dan perpajakan berbasis software digital.",
      features: ["Lab Akuntansi Komputer", "Software MYOB/Accurate", "Laporan Keuangan Digital"]
    },
    {
      code: "BDP",
      title: "Bisnis Daring Pemasaran",
      desc: "Program dinamis yang mempersiapkan siswa menguasai dunia digital marketing, e-commerce, dan kewirausahaan modern.",
      features: ["Lab Digital Marketing", "Pengelolaan Marketplace", "Simulasi Bisnis Ritel"]
    }
  ],
  gallery: [
    { id: '1', title: "Kunjungan Industri", url: "https://picsum.photos/800/600?random=10" },
    { id: '2', title: "Praktik Lab Komputer", url: "https://picsum.photos/800/600?random=11" },
    { id: '3', title: "Upacara Bendera", url: "https://picsum.photos/800/600?random=12" },
    { id: '4', title: "Kegiatan Ekstrakurikuler", url: "https://picsum.photos/800/600?random=13" },
    { id: '5', title: "Wisuda Kelulusan", url: "https://picsum.photos/800/600?random=14" },
    { id: '6', title: "Lomba Kompetensi Siswa", url: "https://picsum.photos/800/600?random=15" },
  ],
  socials: {
    facebook: "https://www.facebook.com/smkbandara.tangerang",
    instagram: "https://www.instagram.com/bandara_vocational_high_school/",
    tiktok: "https://www.tiktok.com/@smk_bandara?_r=1&_t=ZS-93ZhQowkLJq",
    youtube: "https://www.youtube.com/@bandaravocationalhighschoo5980",
    whatsapp: "https://wa.me/6281290303331"
  },
  elearning: {
    modules: [
      { id: 'm1', title: 'Dasar-Dasar Perhotelan', type: 'PDF', size: '2.4 MB', icon: '📄' },
      { id: 'm2', title: 'Video Tutorial: Front Office Etiquette', type: 'Video', size: '45 MB', icon: '🎬' },
      { id: 'm3', title: 'Manajemen Keuangan Perusahaan', type: 'E-Book', size: '8.1 MB', icon: '📖' },
      { id: 'm4', title: 'Digital Marketing Strategies 2024', type: 'PPT', size: '5.6 MB', icon: '📊' },
    ],
    quizQuestions: [
      { id: 'q1', q: "Apa yang dimaksud dengan 'Check-In' di hotel?", a: ["Proses pendaftaran tamu", "Proses pembayaran", "Proses membersihkan kamar"], correct: 0 },
      { id: 'q2', q: "Dalam akuntansi, 'Aset = Liabilitas + ...'", a: ["Beban", "Modal", "Pendapatan"], correct: 1 }
    ],
    libraryItems: [
      { id: 'lib1', title: 'Referensi Belajar Vokasi Vol. 1' },
      { id: 'lib2', title: 'Referensi Belajar Vokasi Vol. 2' },
      { id: 'lib3', title: 'Referensi Belajar Vokasi Vol. 3' },
      { id: 'lib4', title: 'Referensi Belajar Vokasi Vol. 4' },
    ]
  },
  applicants: [],
  news: [
    {
      id: 'table-manner-2024',
      title: "Elegan dan Beretika: Keseruan Table Manner SMK Bandara di Hotel Golden Boutique Jakarta",
      excerpt: "Suasana mewah dan penuh tata krama menyelimuti ballroom Hotel Golden Boutique Jakarta pada Selasa lalu.",
      content: "Suasana mewah dan penuh tata krama menyelimuti ballroom Hotel Golden Boutique Jakarta pada Selasa lalu. Puluhan siswa Program Keahlian Perhotelan SMK Bandara Kota Tangerang tampak antusias mengikuti kegiatan rutin tahunan yang paling dinanti: Pelatihan Table Manner.\n\nKegiatan ini bukan sekadar acara makan bersama yang mewah, melainkan sebuah laboratorium nyata bagi siswa untuk mempraktikkan etika profesi yang mereka pelajari di bangku kelas. Memasuki dunia industri perhotelan yang penuh dengan standar protokol yang ketat, kemampuan menguasai tata cara makan internasional (fine dining) menjadi syarat mullak bagi calon profesional hospitality.",
      date: "12 Januari 2026",
      category: "Kegiatan Sekolah",
      author: "Admin Sekolah",
      image: "https://images.unsplash.com/photo-1551632432-c735e830117b?auto=format&fit=crop&w=1600&q=80"
    }
  ]
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider = ({ children }: { children: ReactNode }) => {
  const [siteData, setSiteData] = useState<SiteData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure all keys exist
        return { ...defaultData, ...parsed };
      } catch (e) {
        return defaultData;
      }
    }
    return defaultData;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('is_logged_in') === 'true';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
  }, [siteData]);

  const updateSiteData = (newData: Partial<SiteData>) => {
    setSiteData(prev => ({ ...prev, ...newData }));
  };

  const addApplicant = (applicant: Omit<Applicant, 'id' | 'timestamp'>) => {
    const newApplicant: Applicant = {
      ...applicant,
      id: `REG-${Date.now()}`,
      timestamp: new Date().toLocaleString('id-ID'),
    };
    setSiteData(prev => ({
      ...prev,
      applicants: [newApplicant, ...prev.applicants]
    }));
  };

  const deleteApplicant = (id: string) => {
    setSiteData(prev => ({
      ...prev,
      applicants: prev.applicants.filter(a => a.id !== id)
    }));
  };

  const login = () => {
    setIsLoggedIn(true);
    localStorage.setItem('is_logged_in', 'true');
  };
  
  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('is_logged_in');
  };

  return (
    <SiteContext.Provider value={{ siteData, updateSiteData, addApplicant, deleteApplicant, isLoggedIn, login, logout }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within SiteProvider");
  return context;
};
