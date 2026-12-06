import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, User as UserIcon, LogOut, Menu, X, Phone, Briefcase, FileText, Home, Info, Mail } from 'lucide-react';

interface NavbarProps {
  onNavigate: (tab: string) => void;
  currentTab: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentTab }) => {
  const { currentUser, logout, activeRole, setActiveRole, login } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: string) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Demo Role Switcher Bar */}
      <div className="bg-slate-900 text-slate-200 px-4 py-2 text-xs font-medium flex flex-wrap justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            DEMO MODE
          </span>
          <span>Test portal as Client or BizLife Admin:</span>
        </div>
        <div className="flex items-center space-x-3 mt-1 sm:mt-0">
          <button
            onClick={() => {
              login('sipho@apexholdings.co.za', 'client');
              onNavigate('portal-docs');
            }}
            className={`px-2.5 py-1 rounded transition ${
              activeRole === 'client' && currentUser
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Client View (Sipho - Apex Holdings)
          </button>
          <button
            onClick={() => {
              login('nicole@bizlife.co.za', 'admin');
              onNavigate('portal-admin');
            }}
            className={`px-2.5 py-1 rounded transition ${
              activeRole === 'admin' && currentUser
                ? 'bg-teal-600 text-white font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Admin View (Nicole Marescia)
          </button>
          {currentUser ? (
            <button
              onClick={logout}
              className="text-rose-400 hover:text-rose-300 flex items-center space-x-1 ml-2"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="text-emerald-400 hover:text-emerald-300 ml-2"
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNav('home')} 
          className="cursor-pointer flex items-center space-x-3 group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold tracking-tight text-slate-900 flex items-center space-x-1.5">
              <span>BizLife</span>
              <span className="text-emerald-600 font-bold text-lg">.co.za</span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 tracking-wider uppercase">
              We do Business – You do Life
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          <button
            onClick={() => handleNav('home')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
              currentTab === 'home'
                ? 'text-emerald-600 bg-emerald-50/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNav('services')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
              currentTab === 'services'
                ? 'text-emerald-600 bg-emerald-50/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            Our Services
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
              currentTab === 'about'
                ? 'text-emerald-600 bg-emerald-50/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => handleNav('contact')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
              currentTab === 'contact'
                ? 'text-emerald-600 bg-emerald-50/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            Contact Us
          </button>
        </nav>

        {/* Right CTA / Portal Button */}
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="https://wa.me/27835177085"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-emerald-600 p-2 rounded-lg hover:bg-slate-100 transition"
            title="WhatsApp Nicole Marescia"
          >
            <Phone className="w-5 h-5 text-emerald-600" />
          </a>

          {currentUser ? (
            <button
              onClick={() => handleNav(currentUser.role === 'admin' ? 'portal-admin' : 'portal-docs')}
              className="inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-semibold shadow-sm transition transform hover:-translate-y-0.5"
            >
              <UserIcon className="w-4 h-4 text-emerald-400" />
              <span>{currentUser.role === 'admin' ? 'Admin Portal' : 'My Portal'}</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleNav('login')}
                className="text-slate-700 hover:text-slate-900 font-semibold px-3 py-2 text-sm"
              >
                Sign In
              </button>
              <button
                onClick={() => handleNav('login')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-emerald-600/20 transition transform hover:-translate-y-0.5"
              >
                Client Portal
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center space-x-2">
          {currentUser && (
            <button
              onClick={() => handleNav(currentUser.role === 'admin' ? 'portal-admin' : 'portal-docs')}
              className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              Portal
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          <button
            onClick={() => handleNav('home')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center space-x-3"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>
          <button
            onClick={() => handleNav('services')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center space-x-3"
          >
            <Briefcase className="w-5 h-5" />
            <span>Our Services</span>
          </button>
          <button
            onClick={() => handleNav('about')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center space-x-3"
          >
            <Info className="w-5 h-5" />
            <span>About Us</span>
          </button>
          <button
            onClick={() => handleNav('contact')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center space-x-3"
          >
            <Mail className="w-5 h-5" />
            <span>Contact Us</span>
          </button>
          <div className="pt-2 border-t border-slate-100 flex flex-col space-y-2">
            <button
              onClick={() => handleNav('login')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl font-bold text-center shadow-sm"
            >
              Client Portal Login / Register
            </button>
            <a
              href="https://wa.me/27835177085"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-3 rounded-xl font-bold text-center flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Nicole (083 517 7085)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
