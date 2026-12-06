import React from 'react';
import { ShieldCheck, Clock, FileLock, Users, ArrowRight, CheckCircle, Briefcase, Calculator, TrendingUp, Phone, ChevronRight } from 'lucide-react';
import { SERVICES_LIST } from '../mockData';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-20 pb-28">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wide uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>South African Business Administration & Compliance</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                We do Business <span className="text-emerald-400 block sm:inline">– You do Life</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Led by Nicole & Luke Marescia, BizLife takes the friction out of CIPC compliance, monthly bookkeeping, SARS readiness, and operational paperwork so you can focus on growing your enterprise.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-emerald-600/30 transition transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate('login')}
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-8 py-4 rounded-xl font-bold transition flex items-center justify-center space-x-2"
                >
                  <span>Access Client Portal</span>
                  <FileLock className="w-5 h-5 text-emerald-400" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-8 border-t border-slate-800 grid grid-cols-3 gap-4 text-left">
                <div>
                  <p className="text-2xl font-extrabold text-emerald-400">100%</p>
                  <p className="text-xs text-slate-400">CIPC & SARS Compliant</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-400">Personal</p>
                  <p className="text-xs text-slate-400">Hands-on Partnership</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-400">Secure</p>
                  <p className="text-xs text-slate-400">Two-Way Document Vault</p>
                </div>
              </div>
            </div>

            {/* Hero Card / Interactive Preview */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl relative">
                <div className="absolute -top-3 -right-3 bg-emerald-500 text-slate-950 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  Live Portal Ready
                </div>
                <h3 className="text-xl font-bold text-white mb-2">BizLife Client Portal</h3>
                <p className="text-xs text-slate-400 mb-6">
                  Secure document exchange and company profile management built for South African SMEs.
                </p>

                <div className="space-y-4">
                  <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                        AP
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">Apex Holdings (Pty) Ltd</p>
                        <p className="text-xs text-slate-400">CIPC Reg: 2022/584921/07</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full">
                      Verified
                    </span>
                  </div>

                  <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700 space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-slate-400">
                      <span>Recent Document Vault Activity</span>
                      <span className="text-emerald-400">Synced Today</span>
                    </div>
                    <div className="text-xs text-slate-300 flex items-center justify-between py-1 border-t border-slate-800">
                      <span>October Management Accounts.pdf</span>
                      <span className="text-emerald-400 font-bold">Completed</span>
                    </div>
                    <div className="text-xs text-slate-300 flex items-center justify-between py-1 border-t border-slate-800">
                      <span>FNB Bank Statements (Nov).pdf</span>
                      <span className="text-amber-400 font-bold">In Review</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('login')}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold text-sm transition flex items-center justify-center space-x-2 shadow-md"
                  >
                    <span>Launch Portal Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Why South African Founders Choose Us</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Relentless Focus on Your Peace of Mind
            </p>
            <p className="mt-4 text-slate-600 text-base">
              We replace administrative chaos with structured, hands-on partnership. Here is how we protect and empower your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-3xl hover:shadow-xl transition group">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Time Freedom</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Hand off repetitive CIPC filings, bookkeeping reconciliation, and vendor paperwork so you can invest 100% of your energy into product, clients, and growth.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-3xl hover:shadow-xl transition group">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Regulatory & Financial Peace</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Never miss a SARS deadline or CIPC annual return. Our meticulous oversight ensures your entity remains in immaculate standing with South African authorities.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-slate-50 border border-slate-200/80 p-8 rounded-3xl hover:shadow-xl transition group">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition">
                <FileLock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Dedicated Two-Way Vault</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Access a secure, encrypted document exchange portal. Upload slips and statements in seconds, and retrieve signed financial statements and certificates instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Comprehensive Support</h2>
              <p className="text-3xl font-extrabold text-slate-900">Tailored SME Business Services</p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 font-bold text-emerald-600 hover:text-emerald-700"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SERVICES_LIST.map((srv) => (
              <div key={srv.id} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                    {srv.id === 'admin-ops' ? <Briefcase className="w-6 h-6" /> : srv.id === 'financial-bookkeeping' ? <Calculator className="w-6 h-6" /> : <TrendingUp className="w-6 h-6" />}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{srv.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{srv.shortDesc}</p>
                </div>
                <div className="pt-6 border-t border-slate-100">
                  <button
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center space-x-2 text-sm font-bold text-slate-900 hover:text-emerald-600 transition"
                  >
                    <span>Explore deliverables</span>
                    <ChevronRight className="w-4 h-4 text-emerald-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the Client Portal Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Seamless Digital Workflow</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900">How the BizLife Portal Works</p>
            <p className="mt-4 text-slate-600 text-base">
              Get started in under 3 minutes with our secure client onboarding and document vault.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl relative">
              <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center text-sm shadow">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">Create Your Company Profile</h3>
              <p className="text-slate-600 text-sm">
                Enter your CIPC registration number, tax reference, industry, and contact details to set up your secure workspace.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl relative">
              <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center text-sm shadow">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">Upload & Organize Documents</h3>
              <p className="text-slate-600 text-sm">
                Drag and drop bank statements, invoices, and legal contracts into categorized folders with optional notes for Nicole & Luke.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl relative">
              <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center text-sm shadow">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">Track & Receive Processed Files</h3>
              <p className="text-slate-600 text-sm">
                Monitor review statuses in real-time and download finalized management accounts and SARS submissions directly from BizLife staff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture / Consultation CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Phone className="w-4 h-4" />
            <span>Ready to take back your time?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Let Nicole & Luke Handle Your Business Admin
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Book a discovery consultation today or log in to the client portal to experience stress-free business compliance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-8 py-4 rounded-xl font-bold shadow-xl transition transform hover:-translate-y-0.5"
            >
              Book a Consultation
            </button>
            <a
              href="https://wa.me/27835177085"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl font-bold transition flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp 083 517 7085</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
