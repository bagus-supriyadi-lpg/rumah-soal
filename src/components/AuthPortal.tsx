import React, { useState } from 'react';
import { UserRegistry } from '../types';

interface AuthPortalProps {
  onLoginSuccess: (user: UserRegistry) => void;
  initialRole?: 'student' | 'admin';
  onClose?: () => void;
}

export default function AuthPortal({ onLoginSuccess, initialRole = 'student', onClose }: AuthPortalProps) {
  const [role, setRole] = useState<'student' | 'admin'>(initialRole);
  const [isRegister, setIsRegister] = useState(false);
  
  // Form values
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [categoryInterest, setCategoryInterest] = useState('UTBK SNBT');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Password Visibility Eyes
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Status flags
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const tryoutCategories = [
    "UTBK SNBT", "Kedinasan", "CPNS", "TNI / Polri", 
    "BUMN", "PPPK", "Psikotes", "TKA Umum", 
    "Bahasa Inggris", "Matematika", "Asesmen Nasional"
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Harap masukkan email/username dan kata sandi Anda!');
      return;
    }

    if (role === 'admin') {
      // Default admin validation (admin / admin123)
      const isDefaultAdmin = (email.trim() === 'admin' || email.trim() === 'admin@katakita.id') && password === 'admin123';
      
      // Also allow checking localStorage for manually registered admins
      const savedUsers: UserRegistry[] = JSON.parse(localStorage.getItem('katakita_users') || '[]');
      const registeredAdmin = savedUsers.find(u => u.role === 'admin' && (u.email === email || u.fullname === email) && u.password === password);

      if (isDefaultAdmin || registeredAdmin) {
        setSuccessMsg('Masuk sebagai Admin berhasil!');
        const adminUser: UserRegistry = {
          id: 'ADMIN-DEFAULT',
          email: 'admin@katakita.id',
          fullname: 'Administrator Pusat',
          role: 'admin'
        };
        setTimeout(() => {
          onLoginSuccess(adminUser);
        }, 1000);
      } else {
        setErrorMsg('Autentikasi admin gagal! Username atau kata sandi admin salah.');
      }
    } else {
      // Student login: MUST check localStorage database, if not found reject
      const savedUsers: UserRegistry[] = JSON.parse(localStorage.getItem('katakita_users') || '[]');
      const matchedUser = savedUsers.find(u => u.role === 'student' && u.email.toLowerCase() === email.toLowerCase());

      if (!matchedUser) {
        setErrorMsg('Akun siswa belum terdaftar! Silakan klik "Daftar Akun Baru" di bawah.');
        return;
      }

      if (matchedUser.password !== password) {
        setErrorMsg('Kata sandi yang Anda masukkan salah! Periksa kembali.');
        return;
      }

      setSuccessMsg(`Selamat datang kembali, ${matchedUser.fullname}!`);
      setTimeout(() => {
        onLoginSuccess(matchedUser);
      }, 1000);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!fullname || !email || !password || !confirmPassword) {
      setErrorMsg('Harap isi seluruh kolom formulir pendaftaran!');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi kata sandi tidak cocok dengan kata sandi asli!');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Kata sandi minimal harus terdiri dari 6 karakter demi keamanan akun!');
      return;
    }

    const savedUsers: UserRegistry[] = JSON.parse(localStorage.getItem('katakita_users') || '[]');
    const isEmailTaken = savedUsers.some(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);

    if (isEmailTaken) {
      setErrorMsg('Alamat surel ini sudah terdaftar sebelumnya di sistem!');
      return;
    }

    // Register user
    const newUser: UserRegistry = {
      id: `USER-${Math.floor(100000 + Math.random() * 900000)}`,
      email: email.trim(),
      fullname,
      role,
      categoryInterest,
      password
    };

    const updatedUsers = [...savedUsers, newUser];
    localStorage.setItem('katakita_users', JSON.stringify(updatedUsers));

    setSuccessMsg('Pendaftaran akun berhasil! Silakan masuk menggunakan akun baru Anda.');
    
    // Clear registration fields
    setFullname('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    
    // Switch to login card after registration transition
    setTimeout(() => {
      setIsRegister(false);
      setSuccessMsg('');
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden font-sans text-left" id="auth-portal-card">
      
      {/* Tab select role */}
      <div className="flex border-b border-slate-100 bg-slate-50">
        <button
          onClick={() => {
            setRole('student');
            setErrorMsg('');
            setSuccessMsg('');
          }}
          className={`flex-1 py-4 text-center font-bold text-sm transition-all cursor-pointer ${
            role === 'student'
              ? 'bg-white text-blue-600 border-b-2 border-blue-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
          id="role-tab-student"
        >
          <i className="fa-solid fa-graduation-cap mr-2"></i>
          Portal Siswa
        </button>
        <button
          onClick={() => {
            setRole('admin');
            setErrorMsg('');
            setSuccessMsg('');
            setIsRegister(false); // Default admin has preset credentials
          }}
          className={`flex-1 py-4 text-center font-bold text-sm transition-all cursor-pointer ${
            role === 'admin'
              ? 'bg-white text-indigo-600 border-b-2 border-indigo-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
          id="role-tab-admin"
        >
          <i className="fa-solid fa-user-shield mr-2"></i>
          Portal Admin
        </button>
      </div>

      <div className="p-8 space-y-6">
        
        {/* Brand header */}
        <div className="text-center space-y-2">
          <img 
            src="https://bagus-supriyadi.biz.id/uploads/logo-bimbel-kata-kita-utbk-snbt.png" 
            alt="Logo Kata Kita" 
            className="h-16 w-auto mx-auto object-contain"
          />
          <h3 className="font-display font-bold text-2xl text-slate-800">
            {role === 'student' ? 'Portal Tryout Siswa' : 'Panel Akses Admin'}
          </h3>
          <p className="text-xs text-slate-400">
            {isRegister 
              ? 'Daftarkan data diri Anda untuk memulai simulasi resmi' 
              : 'Silakan isi kredensial akun Anda untuk melanjutkan'}
          </p>
        </div>

        {/* Info alerts */}
        {errorMsg && (
          <div className="bg-red-50 border-l-4 border-red-500 p-3.5 rounded-lg text-xs font-semibold text-red-700 flex items-start space-x-2 animate-pulse" id="auth-error-alert">
            <i className="fa-solid fa-triangle-exclamation text-red-500 mt-0.5 shrink-0"></i>
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-3.5 rounded-lg text-xs font-semibold text-emerald-700 flex items-start space-x-2" id="auth-success-alert">
            <i className="fa-solid fa-circle-check text-emerald-600 mt-0.5 shrink-0"></i>
            <span>{successMsg}</span>
          </div>
        )}

        {/* Dynamic Forms */}
        {!isRegister ? (
          /* ================= LOGIN FORM ================= */
          <form onSubmit={handleLoginSubmit} className="space-y-4" id="login-form">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Email / Nama Pengguna:</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-envelope"></i>
                </span>
                <input
                  type={role === 'admin' ? "text" : "email"}
                  placeholder={role === 'admin' ? "Masukkan username admin" : "contoh@email.com"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Kata Sandi:</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="******"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs cursor-pointer focus:outline-none"
                  tabIndex={-1}
                >
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 text-white font-bold rounded-xl text-xs shadow-md transition-all hover:scale-[1.01] hover:shadow cursor-pointer ${
                role === 'admin' ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-100'
              }`}
            >
              <i className="fa-solid fa-right-to-bracket mr-2"></i>
              Masuk ke Dashboard
            </button>
          </form>
        ) : (
          /* ================= REGISTER FORM (Siswa) ================= */
          <form onSubmit={handleRegisterSubmit} className="space-y-4" id="register-form">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Nama Lengkap Siswa:</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-user"></i>
                </span>
                <input
                  type="text"
                  placeholder="Nama Lengkap Anda"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Alamat Surel (Email):</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-envelope"></i>
                </span>
                <input
                  type="email"
                  placeholder="contoh@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Kategori Minat Seleksi:</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-list"></i>
                </span>
                <select
                  value={categoryInterest}
                  onChange={(e) => setCategoryInterest(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                >
                  {tryoutCategories.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Kata Sandi Baru:</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs cursor-pointer focus:outline-none"
                  tabIndex={-1}
                >
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Konfirmasi Kata Sandi:</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  <i className="fa-solid fa-lock-open"></i>
                </span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Ulangi kata sandi"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 border border-slate-200 focus:border-blue-500 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs cursor-pointer focus:outline-none"
                  tabIndex={-1}
                >
                  <i className={`fa-solid ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md shadow-emerald-100 transition-all hover:scale-[1.01] hover:shadow cursor-pointer"
            >
              <i className="fa-solid fa-user-plus mr-2"></i>
              Daftar Akun Baru
            </button>
          </form>
        )}

        {/* Footer selector to toggle Register / Login */}
        {role === 'student' && (
          <div className="text-center pt-2 text-xs text-slate-500">
            {!isRegister ? (
              <p>
                Belum memiliki akun?{' '}
                <button
                  onClick={() => {
                    setIsRegister(true);
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="text-blue-600 hover:underline font-bold cursor-pointer inline"
                >
                  Daftar Akun Baru
                </button>
              </p>
            ) : (
              <p>
                Sudah memiliki akun?{' '}
                <button
                  onClick={() => {
                    setIsRegister(false);
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="text-blue-600 hover:underline font-bold cursor-pointer inline"
                >
                  Masuk Sekarang
                </button>
              </p>
            )}
          </div>
        )}

        {role === 'admin' && (
          <div className="text-center pt-2 text-xs text-slate-400 leading-relaxed font-semibold italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <i className="fa-solid fa-Circle-info mr-1 text-slate-500"></i>
            <span>Gunakan kredensial admin kantor pusat untuk masuk ke Panel Kontrol.</span>
          </div>
        )}
      </div>
    </div>
  );
}
