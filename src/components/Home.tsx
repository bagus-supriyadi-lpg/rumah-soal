import React from 'react';

interface HomeProps {
  onStartTryout: () => void;
  onSelectCategory: (category: string) => void;
}

export default function Home({ onStartTryout, onSelectCategory }: HomeProps) {
  const waGroupLink = "https://chat.whatsapp.com/K8thJWTEXZk1lOu0OveVel";
  const portalUrl = "https://katakita-group.biz.id/";
  const developerUrl = "https://bagus-supriyadi.biz.id/";

  // 12 bento cards data with custom backgrounds
  const examsGrid = [
    { 
      no: "01", 
      title: "UTBK SNBT", 
      desc: "S8 7 Sub-Tes, 195 Menit, 160 Soal", 
      bullet: "fa-solid fa-graduation-cap",
      bgClass: "from-indigo-600 to-purple-800" 
    },
    { 
      no: "02", 
      title: "Kedinasan", 
      desc: "S8 SKD Terpadu: TWK-TIU-TKP", 
      bullet: "fa-solid fa-building-columns",
      bgClass: "from-red-600 to-orange-600" 
    },
    { 
      no: "03", 
      title: "CPNS", 
      desc: "S8 SKD Terpadu: TWK-TIU-TKP", 
      bullet: "fa-solid fa-user-tie",
      bgClass: "from-amber-500 to-orange-500" 
    },
    { 
      no: "04", 
      title: "TNI / Polri", 
      desc: "S8 Akademik & Kebangsaan", 
      bullet: "fa-solid fa-shield-halved",
      bgClass: "from-teal-700 to-emerald-800" 
    },
    { 
      no: "05", 
      title: "BUMN", 
      desc: "S8 TKD & Core Values AKHLAK", 
      bullet: "fa-solid fa-briefcase",
      bgClass: "from-indigo-505 to-purple-805" 
    },
    { 
      no: "06", 
      title: "PPPK", 
      desc: "S8 Asesmen Kompetensi Teknis", 
      bullet: "fa-solid fa-id-card-clip",
      bgClass: "from-rose-600 to-red-800" 
    },
    { 
      no: "07", 
      title: "Psikotes", 
      desc: "S8 Kognitif & Kepribadian", 
      bullet: "fa-solid fa-brain",
      bgClass: "from-sky-500 to-blue-600" 
    },
    { 
      no: "08", 
      title: "TKA Umum", 
      desc: "S8 SD, SMP, SMA Semua Mapel", 
      bullet: "fa-solid fa-book-bookmark",
      bgClass: "from-emerald-600 to-green-700" 
    },
    { 
      no: "09", 
      title: "Bahasa Inggris (SD, SMP, SMA)", 
      desc: "S8 Grammar, Reading, Structure", 
      bullet: "fa-solid fa-language",
      bgClass: "from-pink-600 to-rose-700" 
    },
    { 
      no: "10", 
      title: "Matematika (SD, SMP, SMA)", 
      desc: "S8 Aljabar, Logika & Analitis", 
      bullet: "fa-solid fa-calculator",
      bgClass: "from-blue-600 to-indigo-700" 
    },
    { 
      no: "11", 
      title: "Test Asesmen Nasional (AN)", 
      desc: "S8 AKM, Survei Karakter & Lingkungan", 
      bullet: "fa-solid fa-award",
      bgClass: "from-slate-805 to-slate-905" 
    },
    { 
      no: "12", 
      title: "Test/Ujian Lainnya", 
      desc: "S8 Tryout Ujian Saringan Masuk Lainnya", 
      bullet: "fa-solid fa-plus-minus",
      bgClass: "from-fuchsia-800 to-indigo-900" 
    }
  ];

  return (
    <div className="space-y-16 py-4" id="home-view-container">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-10" id="hero-section">
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-10 left-10 -z-10 w-72 h-72 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Taglines & CTAs */}
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <i className="fa-solid fa-sparkles text-yellow-500 animate-spin-slow"></i>
                <span className="ml-1">Tryout Online & Pembelajaran Terpadu</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-none" id="hero-title">
                Satu Kata, Berjuta <br />
                <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Solusi Prestasi!
                </span>
              </h1>

              <div className="p-4 bg-emerald-50/55 border-l-4 border-emerald-500 rounded-r-xl">
                <p className="text-sm md:text-base text-slate-700 font-sans font-semibold italic">
                  "Dari Kata Menjadi Karya, Dari Belajar Menjadi Juara. Langkah Pasti Menembus Kampus Impian, Kedinasan & CPNS Bersama Bimbel Kata Kita!"
                </p>
              </div>

              <p className="text-xs md:text-sm text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Platform CBT Tryout Online terintegrasi nasional milik Bimbingan Belajar Kata Kita Lampung. Persiapkan bekal ujian krusial Anda dengan kejujuran tinggi dan evaluasi mendalam.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                <button
                  id="btn-hero-tryouts"
                  onClick={onStartTryout}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-200 transition-all hover:scale-105 flex items-center space-x-2 cursor-pointer"
                >
                  <span>Mulai Uji Coba Tryout</span>
                  <i className="fa-solid fa-arrow-right ml-1"></i>
                </button>

                <a
                  href={waGroupLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="btn-hero-wagroup"
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md shadow-emerald-100 transition-all hover:scale-105 flex items-center space-x-2"
                >
                  <i className="fa-brands fa-whatsapp text-lg"></i>
                  <span>Gabung Grup WA Siswa</span>
                </a>
              </div>
            </div>

            {/* Logo and Big Presentation Card */}
            <div className="flex-1 w-full max-w-md lg:max-w-lg" id="hero-media">
              <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-xl relative transition-all duration-300 hover:shadow-2xl">
                <div className="absolute -top-4 -right-4 bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-xs font-black shadow-md uppercase tracking-wider flex items-center space-x-1 rotate-12">
                  <i className="fa-solid fa-award mr-1"></i>
                  <span>Akreditasi A</span>
                </div>

                <div className="flex flex-col items-center text-center space-y-6">
                  <img 
                    src="https://bagus-supriyadi.biz.id/uploads/logo-bimbel-kata-kita-utbk-snbt.png" 
                    alt="Logo Bimbel Kata Kita" 
                    className="h-44 w-auto object-contain drop-shadow-md hover:rotate-3 transition-transform duration-300"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-800">
                      Bimbingan Belajar Kata Kita
                    </h3>
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mt-1">
                      Bandar Lampung, Indonesia
                    </p>
                  </div>

                  <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Pola Basis Soal:</span>
                      <span className="font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                        Google Spreadsheet Terintegrasi
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Baku Standar Kelulusan:</span>
                      <span className="text-blue-600 font-bold">Standard Kelulusan Nasional</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROFIL BIMBEL KATA KITA */}
      <section className="space-y-10 py-4 text-center max-w-7xl mx-auto" id="profil-section">
        <div className="space-y-3">
          <p className="text-[10px] sm:text-xs text-blue-600 font-bold uppercase tracking-widest">Profil Bimbel Kata Kita</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900">Mengapa Memilih Bimbel Kami?</h2>
          <p className="text-slate-500 max-w-4xl mx-auto text-xs sm:text-sm leading-relaxed font-sans">
            BIMBEL KATA KITA adalah lembaga bimbingan belajar profesional terkemuka yang berfokus pada pendampingan calon pelamar kerja aparatur negara, taruna kedinasan, taruna militer/kepolisian, serta para pejuang UTBK perguruan tinggi negeri. Kami mengintegrasikan metode pembelajaran praktis dengan platform digital tercanggih.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-4 text-left hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-orange-55 text-orange-600 flex items-center justify-center bg-orange-50 font-bold text-lg">
              <i className="fa-solid fa-book-open"></i>
            </div>
            <h3 className="font-display font-bold text-slate-800 text-lg">Paket Ujian Komprehensif</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Tersedia 11 kategori paket ujian standar tertinggi untuk memastikan penguasaan komprehensif pada setiap sub-tes secara berkala.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-4 text-left hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-blue-55 text-blue-600 flex items-center justify-center bg-blue-50 font-bold text-lg">
              <i className="fa-solid fa-desktop"></i>
            </div>
            <h3 className="font-display font-bold text-slate-800 text-lg">Simulasi Kondisi Riil (CBT)</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Dilengkapi pembagian waktu sub-ujian dan sistem pengawasan ketat seperti pendeteksi keluar-tab yang melatih kesiapan mental serta fokus peserta.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-4 text-left hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-55 text-emerald-600 flex items-center justify-center bg-emerald-50 font-bold text-lg">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <h3 className="font-display font-bold text-slate-800 text-lg">Analisis Kinerja Detil</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Mendapatkan pembahasan mendetail, saran kelemahan dan kekuatan, serta ranking pengerjaan langsung setelah menaruh jawaban untuk dipelajari kembali.
            </p>
          </div>
        </div>
      </section>

      {/* 3. VISI & MISI BANNER */}
      <section className="bg-[#0b417e] hover:bg-[#09376c] transition-colors rounded-3xl p-8 sm:p-12 text-white text-center space-y-8 shadow-lg max-w-7xl mx-auto relative overflow-hidden" id="visi-misi-section">
        {/* Abstract decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl -z-10"></div>

        <div className="space-y-2">
          <p className="text-[10px] sm:text-xs text-orange-400 font-extrabold uppercase tracking-widest">Visi & Misi Kami</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl">Komitmen Mendidik Bangsa</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto pt-4">
          {/* Visi */}
          <div className="bg-white/10 rounded-2xl p-6 border border-white/10 text-left space-y-4">
            <h3 className="font-display font-bold text-lg text-orange-400 flex items-center">
              <i className="fa-solid fa-eye mr-2"></i>
              VISI
            </h3>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-sans">
              Menjadi lembaga bimbingan belajar berbasis inovasi digital yang terpercaya untuk melahirkan sumber daya manusia unggul yang cakap lolos saringan tes standar nasional, berdaya saing global, dan berkarakter akhlak mulia.
            </p>
          </div>

          {/* Misi */}
          <div className="bg-white/10 rounded-2xl p-6 border border-white/10 text-left space-y-4">
            <h3 className="font-display font-bold text-lg text-orange-400 flex items-center">
              <i className="fa-solid fa-bullseye mr-2"></i>
              MISI
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-100 font-sans">
              <li className="flex items-start">
                <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5 mr-2 shrink-0"></i>
                <span>Menyelenggarakan simulasi uji coba berbasis website yang andal dan selaras dengan regulasi pemerintah.</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5 mr-2 shrink-0"></i>
                <span>Menyediakan bank soal yang progresif dengan relevansi kisi-kisi terakurat.</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5 mr-2 shrink-0"></i>
                <span>Melatih kemandirian dan kesiapan mental belajar siswa melalui sistem kontrol ujian berintegritas tinggi.</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5 mr-2 shrink-0"></i>
                <span>Mendedikasikan pelayanan bimbingan bermutu optimal dengan harga yang inklusif untuk seluruh wilayah Nusantara.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. KATEGORI LAYANAN / BENTO GRID */}
      <section className="space-y-8 py-4 max-w-7xl mx-auto text-center" id="service-categories-section">
        <div className="space-y-3">
          <p className="text-[10px] sm:text-xs text-orange-600 font-extrabold uppercase tracking-widest">KATEGORI LAYANAN</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900">Lebih dari 10 Pilihan Paket Ujian Premium</h2>
          <p className="text-slate-500 max-w-3xl mx-auto text-xs sm:text-sm leading-relaxed">
            Seluruh kategori di bawah dirancang secara detail dengan visualisasi dinamis. Warna degradasi mencolok yang bervariasi membantu Anda menavigasi fokus ke setiap sektor akademis secara optimal.
          </p>
        </div>

        {/* 12 colorful bento cards matching Image 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-6 text-left">
          {examsGrid.map((exam, i) => (
            <button
              key={i}
              onClick={() => onSelectCategory(exam.title)}
              className={`bg-gradient-to-br ${exam.bgClass} rounded-2xl p-6 text-white shadow-md hover:shadow-xl hover:scale-103 transition-all duration-300 flex flex-col justify-between h-44 cursor-pointer relative overflow-hidden group`}
              id={`home-exam-card-${exam.no}`}
            >
              {/* Overlay highlight */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex justify-between items-start w-full">
                <span className="text-[10px] font-extrabold tracking-widest bg-white/20 px-2 py-0.5 rounded-md uppercase">
                  PAKET {exam.no}
                </span>
                <span className="text-white/40 group-hover:text-white/80 transition-colors">
                  <i className={exam.bullet}></i>
                </span>
              </div>

              <div className="space-y-3 w-full">
                <h4 className="font-display font-black text-lg sm:text-xl tracking-tight leading-tight">
                  {exam.title}
                </h4>
                <div className="text-[10px] font-bold py-1 px-2.5 bg-white/10 rounded-lg flex items-center space-x-1.5 w-fit">
                  <i className="fa-solid fa-circle-info text-yellow-300"></i>
                  <span>{exam.desc}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mini Prompt beneath Bento Panel */}
        <div className="bg-blue-50/50 border border-blue-10/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-3xl mx-auto mt-8">
          <div className="text-left space-y-1">
            <h4 className="font-display font-bold text-slate-800 text-sm">Siap untuk menguji kesiapan Anda?</h4>
            <p className="text-xs text-slate-500">Gunakan akun simulasi siswa dan rasakan sistem ujian berintegritas tinggi Bimbel Kata Kita.</p>
          </div>
          <button
            onClick={onStartTryout}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg transition-all hover:scale-105 shadow-sm shrink-0 cursor-pointer"
          >
            Mulai Sekarang <i className="fa-solid fa-chevron-right ml-1"></i>
          </button>
        </div>
      </section>

      {/* 5. BRAND FOOTER (Image 3 implementation) */}
      <footer className="bg-[#0b172a] rounded-3xl text-slate-300 p-8 sm:p-12 space-y-12 shadow-inner max-w-7xl mx-auto font-sans" id="home-official-footer">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Logo & Slogan Column */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <img 
                src="https://bagus-supriyadi.biz.id/uploads/logo-bimbel-kata-kita-utbk-snbt.png" 
                alt="Logo Bimbel Kata Kita" 
                className="h-14 w-auto object-contain bg-white/95 p-1 rounded-full shadow"
              />
              <div className="flex flex-col text-left">
                <span className="font-display font-black text-white text-lg tracking-tight leading-none">BIMBEL KATA KITA</span>
                <span className="text-[10px] text-orange-400 font-extrabold uppercase tracking-widest mt-1">TRYOUT ONLINE NASIONAL</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Lembaga bimbingan belajar profesional pionir platform simulasi computer-assisted test (CBT) berintegritas tinggi dengan bank soal ujian terpadu terlengkap dan tervalidasi nasional.
            </p>

            <p className="text-xs text-orange-400/80 font-bold italic">
              Mitra Utama Sukses Akademis & Karir Abdi Negara
            </p>
          </div>

          {/* Official Contacts Column */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="font-display font-black text-white text-sm tracking-wider uppercase border-b border-white/10 pb-2">
              KONTAK RESMI
            </h4>
            
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start text-xs leading-relaxed">
                <i className="fa-solid fa-map-location-dot text-orange-400 text-sm mt-0.5 mr-2 shrink-0"></i>
                <div>
                  <strong className="text-white block mb-0.5">ALAMAT KANTOR</strong>
                  <span>Belakang Welau Kaos Lampung, Jl. Wolter Monginsidi Gg.H. Musa, Kelurahan Pengajaran, Kec. Tlk. Betung Utara, Kota Bandar Lampung, Lampung 35215</span>
                </div>
              </li>

              <li className="flex items-start text-xs">
                <i className="fa-solid fa-phone text-orange-400 text-sm mt-0.5 mr-2 shrink-0"></i>
                <div>
                  <strong className="text-white block mb-0.5">Hubungi atau WhatsApp</strong>
                  <span>0851-7997-3232</span>
                  <span className="mx-1.5">•</span>
                  <span>0831-5157-2671</span>
                </div>
              </li>

              <li className="flex items-start text-xs/relaxed">
                <i className="fa-solid fa-envelope text-orange-400 text-sm mt-0.5 mr-2 shrink-0"></i>
                <div>
                  <strong className="text-white block mb-0.5">Surel Resmi</strong>
                  <a href="mailto:belajar.katakita@gmail.com" className="hover:text-blue-400 underline decoration-dotted">belajar.katakita@gmail.com</a>
                </div>
              </li>

              <li className="flex items-start text-xs">
                <i className="fa-solid fa-globe text-orange-400 text-sm mt-0.5 mr-2 shrink-0"></i>
                <div>
                  <strong className="text-white block">Portal Website Resmi</strong>
                  <a href={portalUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 underline decoration-dotted">{portalUrl}</a>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold">WEBSITE PENGEMBANG</p>
                  <a href={developerUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-orange-400 text-[11px] underline decoration-dotted block">website : {developerUrl}</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Google Maps & Social Media column */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="space-y-3">
              <h4 className="font-display font-black text-white text-sm tracking-wider uppercase border-b border-white/10 pb-2">
                KANTOR CABANG (GOOGLE MAPS)
              </h4>
              
              <div className="space-y-2 text-xs">
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-2.5 bg-slate-800 hover:bg-slate-700/80 rounded-xl transition-colors border border-slate-705 text-white/90 group"
                >
                  <i className="fa-solid fa-map-pin text-red-500 shrink-0"></i>
                  <div>
                    <p className="font-bold text-xs">Kantor Cabang Utama 1</p>
                    <p className="text-[10px] text-slate-400">Klik untuk rute petunjuk peta</p>
                  </div>
                </a>

                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-2.5 bg-slate-800 hover:bg-slate-700/80 rounded-xl transition-colors border border-slate-705 text-white/90 group"
                >
                  <i className="fa-solid fa-map-pin text-red-500 shrink-0"></i>
                  <div>
                    <p className="font-bold text-xs">Kantor Cabang Utama 2</p>
                    <p className="text-[10px] text-slate-400">Klik untuk rute petunjuk peta</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-display font-black text-white text-xs tracking-wider uppercase">
                MEDIA SOSIAL RESMI
              </h4>
              <div className="flex gap-2">
                <a 
                  href="https://www.instagram.com/belajarkatakita/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-slate-800 hover:bg-pink-600 rounded-xl text-white flex items-center justify-center transition-all hover:scale-110"
                >
                  <i className="fa-brands fa-instagram text-lg"></i>
                </a>
                <a 
                  href="https://www.facebook.com/belajarkatakita/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-xl text-white flex items-center justify-center transition-all hover:scale-110"
                >
                  <i className="fa-brands fa-facebook-f text-lg"></i>
                </a>
                <a 
                  href={waGroupLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-slate-800 hover:bg-emerald-600 rounded-xl text-white flex items-center justify-center transition-all hover:scale-110"
                >
                  <i className="fa-brands fa-whatsapp text-lg"></i>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Attribution Ribbon */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p className="font-medium">
            @2026 BIMBEL KATA KITA GROUP. Hak Cipta Dilindungi Undang-Undang
          </p>
          <p className="font-bold font-mono">
            design by. <span className="text-orange-400">{`Bagus_Supriyadi`}</span>
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Syarat Ketentuan Layanan</a>
            <span>•</span>
            <a href="#" className="hover:underline">Kebijakan Privasi CBT</a>
          </div>
        </div>

      </footer>
    </div>
  );
}
