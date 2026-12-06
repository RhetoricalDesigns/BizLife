import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Phone, Mail, MapPin, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface ContactProps {
  onNavigate: (tab: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const { submitConsultation } = useApp();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState('Business Administration & Operations');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !companyName) {
      alert('Please fill in your full name, company name, and email address.');
      return;
    }

    submitConsultation({
      fullName,
      companyName,
      email,
      phone,
      serviceNeeded,
      message,
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>Get in Touch with BizLife</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Let's Discuss Your Business Needs
        </h1>
        <p className="mt-4 text-slate-600 text-lg leading-relaxed">
          Reach out directly to Nicole or Luke Marescia, or fill out the consultation request form below for an immediate response.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-xl font-extrabold text-slate-900">Direct Contact Details</h2>

              {/* Nicole */}
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Nicole Marescia</h3>
                    <p className="text-xs text-emerald-600 font-semibold">Operations & Client Relations</p>
                  </div>
                  <a
                    href="https://wa.me/27835177085"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition flex items-center space-x-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <div className="pt-2 border-t border-slate-200 space-y-1.5 text-xs">
                  <a href="mailto:nicole@bizlife.co.za" className="flex items-center space-x-2 text-slate-700 hover:text-emerald-600">
                    <Mail className="w-3.5 h-3.5 text-emerald-600" />
                    <span>nicole@bizlife.co.za</span>
                  </a>
                  <a href="tel:+27835177085" className="flex items-center space-x-2 text-slate-700 hover:text-emerald-600">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>083 517 7085</span>
                  </a>
                </div>
              </div>

              {/* Luke */}
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Luke Marescia</h3>
                    <p className="text-xs text-emerald-600 font-semibold">Financial Advisory & Strategy</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200 space-y-1.5 text-xs">
                  <a href="mailto:luke@bizlife.co.za" className="flex items-center space-x-2 text-slate-700 hover:text-emerald-600">
                    <Mail className="w-3.5 h-3.5 text-emerald-600" />
                    <span>luke@bizlife.co.za</span>
                  </a>
                </div>
              </div>

              {/* Office & Hours */}
              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Serving clients nationwide across Johannesburg, Cape Town, and Durban (bizlife.co.za)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="font-semibold text-slate-900">Business Hours: Monday – Friday, 8:00 AM – 5:00 PM SAST</span>
                </div>
              </div>
            </div>

            {/* Portal Callout */}
            <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-4">
              <h3 className="text-lg font-bold">Already a BizLife Client?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Log in to your secure client portal to upload tax slips, check CIPC status, or download monthly management accounts.
              </p>
              <button
                onClick={() => onNavigate('login')}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-sm transition"
              >
                Access Client Portal
              </button>
            </div>
          </div>

          {/* Right: Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-3xl shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-6 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900">Consultation Request Received!</h2>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-slate-900">{fullName}</span>. Nicole or Luke Marescia will review your inquiry for <span className="font-bold text-slate-900">{companyName}</span> and contact you within 24 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setCompanyName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Book a Consultation</h2>
                    <p className="text-xs text-slate-500">
                      Fill out the form below and our team will get back to you promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sipho Dlamini"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Company Name *</label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Apex Holdings (Pty) Ltd"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. sipho@apexholdings.co.za"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Phone / WhatsApp Number</label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +27 82 456 7890"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Service Needed</label>
                    <select
                      value={serviceNeeded}
                      onChange={(e) => setServiceNeeded(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Business Administration & Operations">Business Administration & Operations (CIPC / Governance)</option>
                      <option value="Financial & Bookkeeping Support">Financial & Bookkeeping Support (Monthly Accounts / SARS)</option>
                      <option value="Business Advisory & Growth Structuring">Business Advisory & Growth Structuring</option>
                      <option value="Full Retainer Package (All Services)">Full Retainer Package (All Services)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Message / Details</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us a bit about your business and what support you are looking for..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/20 transition flex items-center justify-center space-x-2"
                  >
                    <span>Submit Consultation Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
