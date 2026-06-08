import React, { useState } from 'react';
import { ExamPackage, StudentAttempt } from '../types';

interface TryoutDashboardProps {
  packages: ExamPackage[];
  locks: { [packageId: string]: boolean };
  attempts: StudentAttempt[];
  onStartExam: (packageId: string) => void;
  userRole: 'admin' | 'student';
}

export default function TryoutDashboard({ 
  packages, 
  locks, 
  attempts, 
  onStartExam, 
  userRole 
}: TryoutDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All', 
    'UTBK SNBT', 
    'Kedinasan & CPNS', 
    'TNI / Polri & BUMN', 
    'PPPK & Psikotes', 
    'TKA Umum', 
    'Bahasa Inggris & Matematika', 
    'Asesmen Nasional', 
    'Lainnya'
  ];

  // Filter packages based on Search query & selected Category
  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pkg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pkg.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Custom mapping of category tab to object metadata category
    let matchesCategory = true;
    if (selectedCategory !== 'All') {
      if (selectedCategory === 'UTBK SNBT') {
        matchesCategory = pkg.category === 'UTBK SNBT';
      } else if (selectedCategory === 'Kedinasan & CPNS') {
        matchesCategory = pkg.category === 'Kedinasan' || pkg.category === 'CPNS';
      } else if (selectedCategory === 'TNI / Polri & BUMN') {
        matchesCategory = pkg.category === 'TNI / Polri' || pkg.category === 'BUMN';
      } else if (selectedCategory === 'PPPK & Psikotes') {
        matchesCategory = pkg.category === 'PPPK' || pkg.category === 'Psikotes';
      } else if (selectedCategory === 'TKA Umum') {
        matchesCategory = pkg.category === 'TKA Umum';
      } else if (selectedCategory === 'Bahasa Inggris & Matematika') {
        matchesCategory = pkg.category === 'Bahasa Inggris' || pkg.category === 'Matematika';
      } else if (selectedCategory === 'Asesmen Nasional') {
        matchesCategory = pkg.category === 'Asesmen Nasional';
      } else if (selectedCategory === 'Lainnya') {
        matchesCategory = pkg.category === 'Test/Ujian Lainnya';
      }
    }
    
    return matchesSearch && matchesCategory;
  });

  // Check if a package is locked
  const isLocked = (pkg: ExamPackage) => {
    if (locks[pkg.id] !== undefined) {
      return locks[pkg.id];
    }
    return pkg.isPremium || false;
  };

  return (
    <div className="space-y-12 py-6 text-left" id="tryout-dashboard-container">
      
      {/* Upper header action with Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6" id="dashboard-search-bar">
        <div>
          <h2 className="font-display font-extrabold text-3xl text-slate-800">
            <i className="fa-solid fa-graduation-cap text-blue-600 mr-2"></i>
            Portal Ujian Bimbel Kata Kita
          </h2>
          <p className="text-sm text-slate-500 mt-1">Ukur kemampuan Anda secara objektif dengan simulasi standard nasional.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            type="text"
            placeholder="Cari paket tryout..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white shadow-inner"
            id="search-input"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4" id="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100/70 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
            }`}
            id={`tab-btn-${cat.replace(/[\s&/]+/g, '-').toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Available Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="packages-mesh">
        {filteredPackages.map((pkg) => {
          const locked = isLocked(pkg);
          
          return (
            <div 
              key={pkg.id} 
              className={`bg-white rounded-2xl border ${
                locked ? 'border-slate-100 bg-slate-50/50' : 'border-slate-100'
              } p-6 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between space-y-6`}
              id={`package-card-${pkg.id}`}
            >
              <div className="space-y-4">
                {/* Header row */}
                <div className="flex justify-between items-center">
                  <span className={`inline-block text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider ${
                    locked 
                      ? 'bg-amber-50 text-amber-700 border border-amber-100' 
                      : 'bg-blue-50 text-blue-700 border border-blue-100'
                  }`}>
                    <i className="fa-solid fa-folder-open mr-1.5 text-xs"></i>
                    {pkg.category}
                  </span>

                  {/* Lock Indicator */}
                  <div className="flex items-center space-x-1.5 text-xs">
                    {locked ? (
                      <span className="flex items-center space-x-1 text-xs text-amber-600 font-bold bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-100">
                        <i className="fa-solid fa-lock text-[10px] mr-1"></i>
                        <span>Premium</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                        <i className="fa-solid fa-lock-open text-[10px] mr-1"></i>
                        <span>Gratis</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Name */}
                <h3 className="font-display font-extrabold text-xl text-slate-800 leading-tight">
                  {pkg.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-505 leading-relaxed font-sans">
                  {pkg.description}
                </p>

                {/* Metadata details */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-slate-400">
                  <span className="flex items-center space-x-1.5">
                    <i className="fa-regular fa-clock text-slate-300"></i>
                    <span>{pkg.totalDurationMinutes} Menit</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <i className="fa-regular fa-file-lines text-slate-300"></i>
                    <span>{pkg.totalQuestions} Soal Sampel</span>
                  </span>
                </div>

                {/* List of sub tests */}
                <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-2">
                    <i className="fa-solid fa-list-check mr-1 text-[9px]"></i> Detail Struktur Ujian:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {pkg.subExams.map((sub, i) => (
                      <span key={i} className="text-[10px] font-bold text-slate-600 bg-white border border-slate-100/50 px-2.5 py-1 rounded-lg">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Start Button & Admin Override */}
              <div className="border-t border-slate-50 pt-4 flex items-center justify-between gap-4">
                {locked && userRole !== 'admin' ? (
                  <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                    <span className="text-amber-800 leading-snug font-semibold text-center sm:text-left flex items-start space-x-2">
                      <i className="fa-solid fa-triangle-exclamation text-amber-500 mt-0.5" />
                      <span>Paket premium terkunci. Silakan hubungi CS Bimbel Kata Kita untuk membuka akses.</span>
                    </span>
                    <a
                      href="https://wa.me/6285179973232?text=Halo%20Admin%20Bimbel%20Kata%20Kita,%20saya%20tertarik%20membuka%20paket%20tryout%20Premium%20ini."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-all hover:scale-105 shrink-0 flex items-center space-x-1 shadow-md shadow-amber-100 text-xs"
                    >
                      <span>Beli Akses</span>
                      <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="text-xs text-slate-400 leading-none">
                      {locked && userRole === 'admin' && (
                        <span className="text-[10px] text-purple-700 font-extrabold bg-purple-50 px-2 py-1 rounded-md uppercase tracking-wider border border-purple-100">
                          <i className="fa-solid fa-user-gear mr-1"></i> Admin Override
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => onStartExam(pkg.id)}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-100 flex items-center space-x-2 transition-transform hover:scale-102 cursor-pointer text-xs uppercase tracking-wider"
                    >
                      <i className="fa-solid fa-play"></i>
                      <span>Mulai Tryout</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {filteredPackages.length === 0 && (
          <div className="col-span-1 md:col-span-2 text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-slate-500 space-y-2">
            <i className="fa-solid fa-ghost text-slate-350 text-2xl mx-auto block"></i>
            <p className="font-bold">Tidak ada paket tryout yang ditemukan</p>
            <p className="text-xs">Coba cari dengan kata kunci lain atau pilih tab kriteria yang berbeda.</p>
          </div>
        )}
      </div>

      {/* History of Completed Tryouts */}
      {attempts.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6 animate-fade-in" id="attempts-history">
          <div className="flex items-center space-x-2.5">
            <i className="fa-solid fa-clock-rotate-left text-blue-600 text-lg"></i>
            <h3 className="font-display font-extrabold text-2xl text-slate-800">Riwayat Nilai Tryout Siswa</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600 border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Nama Paket & Tanggal</th>
                  <th className="py-3 px-4 text-center">Durasi Mulai</th>
                  <th className="py-3 px-4 text-center">Tab Melanggar</th>
                  <th className="py-3 px-4 text-center">Benar / Salah</th>
                  <th className="py-3 px-4 text-right">Nilai Akhir (Skala 100)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {attempts.map((att) => {
                  const pkg = packages.find(p => p.id === att.examId);
                  const formattedDate = new Date(att.startTime).toLocaleString('id-ID', {
                    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                  });

                  return (
                    <tr key={att.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-4">
                        <p className="font-bold text-slate-800">{pkg ? pkg.name : att.examId}</p>
                        <p className="text-xs text-slate-400 mt-1">{formattedDate}</p>
                      </td>
                      <td className="py-4 px-4 text-center text-xs">
                        {att.status === 'SUBMITTED' ? (
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold">Selesai</span>
                        ) : (
                          <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-semibold animate-pulse">Berjalan</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center text-xs">
                        <span className={`px-2 py-0.5 rounded font-black ${
                          att.tabSwitchViolations > 0 
                            ? 'bg-red-50 text-red-700' 
                            : 'bg-emerald-50 text-emerald-700'
                        }`}>
                          {att.tabSwitchViolations} Kali
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center text-xs flex justify-center items-center space-x-3 mt-1.5 border-none">
                        <span className="flex items-center space-x-1 text-emerald-600 font-bold">
                          <i className="fa-solid fa-circle-check text-xs"></i>
                          <span>{att.correctCount ?? 0}</span>
                        </span>
                        <span className="flex items-center space-x-1 text-red-500 font-bold">
                          <i className="fa-solid fa-circle-xmark text-xs"></i>
                          <span>{att.incorrectCount ?? 0}</span>
                        </span>
                        <span className="flex items-center space-x-1 text-slate-400 font-bold">
                          <i className="fa-solid fa-circle-minus text-xs"></i>
                          <span>{att.emptyCount ?? 0}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="font-mono font-black text-slate-800 text-lg">
                          {att.finalScore !== undefined ? att.finalScore.toFixed(0) : "0"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
