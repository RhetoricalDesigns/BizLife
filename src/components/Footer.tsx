import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, ExternalLink, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                BizLife<span className="text-emerald-500">.co.za</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed italic">
              "We do Business – You do Life"
            </p>
            <p className="text-slate-400 text-xs leading-relaxed">
              Professional South African business administration, compliance, bookkeeping, and advisory consultancy designed for ambitious founders.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/27835177085"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Leadership & Direct Contacts */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase text-xs text-emerald-400">
              Leadership & Contacts
            </h3>
            <div className="space-y-3 text-xs">
              <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/50">
                <p className="text-white font-bold">Nicole Marescia</p>
                <p className="text-slate-400">Operations & Client Relations</p>
                <div className="mt-2 space-y-1">
                  <a href="mailto:nicole@bizlife.co.za" className="flex items-center space-x-1.5 text-emerald-400 hover:underline">
                    <Mail className="w-3 h-3" />
                    <span>nicole@bizlife.co.za</span>
                  </a>
                  <a href="tel:+27835177085" className="flex items-center space-x-1.5 text-slate-300 hover:text-white">
                    <Phone className="w-3 h-3" />
                    <span>083 517 7085</span>
                  </a>
                </div>
              </div>

              <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/50">
                <p className="text-white font-bold">Luke Marescia</p>
                <p className="text-slate-400">Financial Advisory & Strategy</p>
                <div className="mt-2 space-y-1">
                  <a href="mailto:luke@bizlife.co.za" className="flex items-center space-x-1.5 text-emerald-400 hover:underline">
                    <Mail className="w-3 h-3" />
                    <span>luke@bizlife.co.za</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase text-xs text-emerald-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { onNavigate('home'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition flex items-center space-x-1">
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('services'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition flex items-center space-x-1">
                  <span>Our Services</span>
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('about'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition flex items-center space-x-1">
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('contact'); window.scrollTo(0,0); }} className="hover:text-emerald-400 transition flex items-center space-x-1">
                  <span>Contact Us</span>
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('login'); window.scrollTo(0,0); }} className="text-emerald-400 hover:underline font-semibold flex items-center space-x-1">
                  <span>Client & Admin Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance & Offices */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase text-xs text-emerald-400">
              Compliance & Location
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Proudly serving South African SMEs, startups, and entrepreneurs across Johannesburg, Cape Town, Durban, and nationwide.
            </p>
            <div className="flex items-start space-x-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Gauteng & Western Cape, South Africa (bizlife.co.za)</span>
            </div>
            <div className="pt-2 text-[11px] text-slate-500">
              CIPC & SARS Compliant Document Vault & Secure Client Portal.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} BizLife (bizlife.co.za). All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Engagement</span>
            <span className="hover:text-slate-400 cursor-pointer">POPIA Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
