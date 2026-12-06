import React from 'react';
import { ShieldCheck, Award, HeartHandshake, Zap, Lock, Phone, Mail } from 'lucide-react';

interface AboutProps {
  onNavigate: (tab: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>About BizLife</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          We do Business – You do Life
        </h1>
        <p className="mt-4 text-slate-600 text-lg leading-relaxed">
          Founded on the belief that entrepreneurs should spend their time building their vision—not wrestling with CIPC renewals, SARS filings, and administrative red tape.
        </p>
      </div>

      {/* Story & Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-14 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Personalized Consultancy over Impersonal Call Centers
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Too many South African small businesses get lost in massive, faceless accounting firms where junior clerks handle your books and phone calls go to voicemail. 
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              BizLife was established by Nicole and Luke Marescia to provide a boutique, highly responsive partnership. We know every client by name, understand the nuances of your industry, and proactively guide you through South Africa's regulatory landscape.
            </p>
            <div className="pt-2 flex items-center space-x-6">
              <div>
                <p className="text-3xl font-extrabold text-emerald-600">15+</p>
                <p className="text-xs text-slate-500">Years Combined Expertise</p>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div>
                <p className="text-3xl font-extrabold text-emerald-600">100%</p>
                <p className="text-xs text-slate-500">Client Retention Focus</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 text-white p-8 sm:p-10 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
            <h3 className="text-xl font-bold text-emerald-400">Our Core Values</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <Lock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Absolute Confidentiality</span>
                  <span className="text-slate-400 text-xs">Bank-grade security and POPIA compliance across all document vaults.</span>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Meticulous Accuracy</span>
                  <span className="text-slate-400 text-xs">Zero tolerance for sloppy bookkeeping or missed compliance dates.</span>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Proactive Support</span>
                  <span className="text-slate-400 text-xs">We reach out before deadlines arrive with actionable recommendations.</span>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Zap className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Digital Simplicity</span>
                  <span className="text-slate-400 text-xs">Zero friction document exchange via our dedicated online portal.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Leadership & Partners</h2>
          <p className="text-3xl font-extrabold text-slate-900">Meet Nicole & Luke Marescia</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Nicole */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center text-2xl font-extrabold shadow-md">
                NM
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">Nicole Marescia</h3>
              <p className="text-emerald-600 font-bold text-sm">Operations, CIPC Governance & Client Relations</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Nicole brings extensive expertise in South African corporate secretarial compliance, company registrations, and administrative workflows. She ensures every client's governance is bulletproof and day-to-day operations run effortlessly.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <a href="mailto:nicole@bizlife.co.za" className="text-xs font-bold text-slate-700 hover:text-emerald-600 flex items-center space-x-1.5">
                <Mail className="w-4 h-4 text-emerald-600" />
                <span>nicole@bizlife.co.za</span>
              </a>
              <a href="tel:+27835177085" className="text-xs font-bold text-slate-700 hover:text-emerald-600 flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>083 517 7085</span>
              </a>
            </div>
          </div>

          {/* Luke */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-600 to-slate-800 text-white flex items-center justify-center text-2xl font-extrabold shadow-md">
                LM
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">Luke Marescia</h3>
              <p className="text-emerald-600 font-bold text-sm">Financial Bookkeeping, SARS Readiness & Strategic Growth</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Luke specializes in financial management accounts, tax preparation, and business growth structuring. His meticulous approach to cash flow and financial reporting gives founders the clarity needed to make high-stakes decisions with confidence.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <a href="mailto:luke@bizlife.co.za" className="text-xs font-bold text-slate-700 hover:text-emerald-600 flex items-center space-x-1.5">
                <Mail className="w-4 h-4 text-emerald-600" />
                <span>luke@bizlife.co.za</span>
              </a>
              <span className="text-xs font-semibold text-slate-500">Advisory & Finance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 text-white rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-xl">
          <h2 className="text-3xl font-extrabold">Partner with BizLife Today</h2>
          <p className="text-emerald-100 max-w-xl mx-auto text-sm sm:text-base">
            Experience the difference of having dedicated, hands-on professionals managing your business administration.
          </p>
          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white text-slate-900 px-8 py-3.5 rounded-xl font-bold text-sm shadow-md hover:bg-slate-100 transition"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
