import React from 'react';
import { SERVICES_LIST } from '../mockData';
import { CheckCircle2, ArrowRight, ShieldCheck, Briefcase, Calculator, TrendingUp } from 'lucide-react';

interface ServicesProps {
  onNavigate: (tab: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>Professional Consultancy & Compliance</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Our SME Support Services
        </h1>
        <p className="mt-4 text-slate-600 text-lg">
          Designed specifically for South African entrepreneurs, startups, and established companies. Get expert administration, flawless bookkeeping, and strategic advisory.
        </p>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {SERVICES_LIST.map((srv, idx) => (
          <div
            key={srv.id}
            className={`bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                {srv.id === 'admin-ops' ? <Briefcase className="w-7 h-7" /> : srv.id === 'financial-bookkeeping' ? <Calculator className="w-7 h-7" /> : <TrendingUp className="w-7 h-7" />}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{srv.title}</h2>
              <p className="text-slate-600 text-base leading-relaxed">{srv.shortDesc}</p>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Deliverables:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {srv.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-8 rounded-2xl space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Ideal Client Fit</span>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed font-medium">{srv.idealFit}</p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pricing Structure</span>
                <p className="mt-1 text-xs text-slate-600 font-semibold">{srv.pricingNote}</p>
              </div>

              <button
                onClick={() => onNavigate('contact')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-sm transition flex items-center justify-center space-x-2 shadow-md"
              >
                <span>Inquire About This Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Consultation Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-slate-900 text-white rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-xl">
          <h2 className="text-3xl font-extrabold">Need a Custom Retainer Package?</h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            Every business is unique. Talk directly with Nicole & Luke Marescia to tailor a combined bookkeeping, CIPC compliance, and advisory package.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-8 py-3.5 rounded-xl font-bold text-sm transition"
            >
              Book Consultation Now
            </button>
            <a
              href="https://wa.me/27835177085"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-3.5 rounded-xl font-bold text-sm transition"
            >
              WhatsApp 083 517 7085
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
