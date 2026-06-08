import React, { useState } from 'react';
import { UserRegistry } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserRegistry | null;
  onLogout: () => void;
}

export default function Navbar({ activeTab, setActiveTab, currentUser, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Beranda', iconClass: 'fa-solid fa-house' },
    { id: 'tryouts', label: 'Portal Tryout', iconClass: 'fa-solid fa-award' },
    { id: 'ai-tutor', label: 'Tutor AI', iconClass: 'fa-solid fa-robot' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm" id="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Logo & Brand Info */}
          <div className="flex items-center">
            <button 
              onClick={() => setActiveTab('home')} 
              className="flex items-center space-x-3 cursor-pointer group text-left"
              id="brand-logo-btn"
            >
              <img 
                src="https://bagus-supriyadi.biz.id/uploads/logo-bimbel-kata-kita-utbk-snbt.png" 
                alt="Logo Bimbel Kata Kita" 
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="flex flex-col text-left">
                <span className="font-display font-black text-slate-800 tracking-tight text-base sm:text-lg leading-tight">
                  Kata Kita
                </span>
                <span className="font-sans text-[9px] text-slate-550 font-bold uppercase tracking-wider leading-none">
                  Bimbingan Belajar
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <i className={`${item.iconClass} text-sm`}></i>
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Admin Panel button - ONLY visible for admin roles */}
            {currentUser?.role === 'admin' && (
              <button
                id="nav-tab-admin"
                onClick={() => setActiveTab('admin')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-250 cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-indigo-55 text-indigo-600 bg-indigo-50/50'
                    : 'text-indigo-605 hover:text-indigo-900 hover:bg-indigo-50/20'
                }`}
              >
                <i className="fa-solid fa-crown"></i>
                <span>Panel Kontrol</span>
              </button>
            )}

            <div className="h-5 w-[1px] bg-slate-200 mx-2"></div>

            {/* Auth Session Info */}
            <div className="flex items-center space-x-3">
              {currentUser ? (
                <div className="flex items-center space-x-3 bg-slate-50 border border-slate-100 p-1.5 pr-3 rounded-xl">
                  {/* Avatar */}
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black uppercase text-xs">
                    {currentUser.fullname.charAt(0)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-slate-800 text-xs truncate max-w-[110px]" title={currentUser.fullname}>
                      {currentUser.fullname.split(' ')[0]}
                    </span>
                    <span className={`text-[9px] uppercase font-bold tracking-widest ${
                      currentUser.role === 'admin' ? 'text-indigo-600' : 'text-blue-550'
                    }`}>
                      {currentUser.role === 'admin' ? 'Pengajar / Admin' : 'Siswa'}
                    </span>
                  </div>
                  {/* Logout trigger button */}
                  <button
                    onClick={onLogout}
                    className="p-1 px-2.5 bg-red-50 hover:bg-red-100 text-red-650 rounded-lg text-[10px] font-black transition-colors cursor-pointer"
                    title="Keluar Akun"
                  >
                    Keluar <i className="fa-solid fa-right-from-bracket ml-0.5"></i>
                  </button>
                </div>
              ) : (
                <button
                  id="nav-tab-auth"
                  onClick={() => setActiveTab('auth')}
                  className={`px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm transition-all hover:scale-103 cursor-pointer flex items-center space-x-1.5 ${
                    activeTab === 'auth' ? 'bg-indigo-700' : ''
                  }`}
                >
                  <i className="fa-solid fa-circle-user text-sm"></i>
                  <span>Masuk Siswa / Admin</span>
                </button>
              )}
            </div>

          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <i className="fa-solid fa-xmark text-lg"></i> : <i className="fa-solid fa-bars text-lg"></i>}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu layout */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-3 pt-2 pb-4 space-y-2 shadow-lg text-left" id="mobile-menu">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-mob-tab-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <i className={`${item.iconClass} w-5 text-sm`}></i>
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Admin Panel button inside mobile menu */}
          {currentUser?.role === 'admin' && (
            <button
              id="nav-mob-tab-admin"
              onClick={() => {
                setActiveTab('admin');
                setIsOpen(false);
              }}
              className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-colors ${
                activeTab === 'admin'
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-indigo-600 hover:bg-indigo-50/20'
              }`}
            >
              <i className="fa-solid fa-crown w-5"></i>
              <span>Panel Kontrol</span>
            </button>
          )}

          <div className="h-[1px] bg-slate-100 my-2"></div>

          {/* User Profile session button under mobile */}
          <div className="px-3">
            {currentUser ? (
              <div className="space-y-3.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black uppercase text-sm">
                    {currentUser.fullname.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 text-xs">{currentUser.fullname}</span>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">{currentUser.role === 'admin' ? 'Admin' : 'Siswa'}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-650 text-xs font-bold rounded-lg transition-colors cursor-pointer text-center"
                >
                  <i className="fa-solid fa-right-from-bracket mr-1.5"></i> Keluar Akun
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setActiveTab('auth');
                  setIsOpen(false);
                }}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <i className="fa-solid fa-circle-user"></i>
                <span>Masuk Siswa / Admin</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
