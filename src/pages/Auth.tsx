import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, Mail, User, Building, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AuthProps {
  onNavigate: (tab: string) => void;
}

export const Auth: React.FC<AuthProps> = ({ onNavigate }) => {
  const { login, registerClient } = useApp();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('sipho@apexholdings.co.za');
  const [loginRole, setLoginRole] = useState<'client' | 'admin'>('client');

  // Register form state
  const [regContactName, setRegContactName] = useState('');
  const [regRoleTitle, setRegRoleTitle] = useState('Managing Director');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCompanyName, setRegCompanyName] = useState('');
  const [regRegNumber, setRegRegNumber] = useState('');
  const [regTaxNumber, setRegTaxNumber] = useState('');
  const [regIndustry, setRegIndustry] = useState('Technology & SaaS');
  const [regAddress, setRegAddress] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(loginEmail, loginRole);
    if (loginRole === 'admin') {
      onNavigate('portal-admin');
    } else {
      onNavigate('portal-docs');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regContactName || !regEmail || !regCompanyName || !regRegNumber) {
      alert('Please fill in all required company and contact fields.');
      return;
    }

    registerClient(
      {
        contactName: regContactName,
        roleTitle: regRoleTitle,
        email: regEmail,
        phone: regPhone,
        companyName: regCompanyName,
        registrationNumber: regRegNumber,
        taxNumber: regTaxNumber,
        industry: regIndustry,
        address: regAddress,
      },
      regEmail
    );
    onNavigate('portal-docs');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200">
        {/* Brand Header */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md mb-3">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">BizLife Client Portal</h2>
          <p className="text-xs text-slate-500 mt-1">Secure Two-Way Document Exchange & Compliance Vault</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setAuthMode('login')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition ${
              authMode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthMode('register')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition ${
              authMode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Register Company
          </button>
        </div>

        {/* Quick Demo Logins Banner */}
        <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl space-y-2 text-xs">
          <p className="font-bold text-emerald-900">⚡ Instant Demo Access:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                login('sipho@apexholdings.co.za', 'client');
                onNavigate('portal-docs');
              }}
              className="bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300 p-2 rounded-xl text-left font-semibold transition"
            >
              <span className="block font-bold">Client View</span>
              <span className="text-[10px] text-slate-600">Sipho (Apex Holdings)</span>
            </button>
            <button
              onClick={() => {
                login('nicole@bizlife.co.za', 'admin');
                onNavigate('portal-admin');
              }}
              className="bg-white hover:bg-teal-100 text-teal-800 border border-teal-300 p-2 rounded-xl text-left font-semibold transition"
            >
              <span className="block font-bold">Admin View</span>
              <span className="text-[10px] text-slate-600">Nicole Marescia</span>
            </button>
          </div>
        </div>

        {authMode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="client@company.co.za"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Portal Role</label>
              <select
                value={loginRole}
                onChange={(e) => setLoginRole(e.target.value as 'client' | 'admin')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="client">Client Portal User (Sipho Dlamini / Apex Holdings)</option>
                <option value="admin">BizLife Staff / Admin (Nicole Marescia)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Password</label>
              <input
                type="password"
                defaultValue="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/20 transition flex items-center justify-center space-x-2"
            >
              <span>Sign In to Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Contact Person Name *</label>
              <input
                type="text"
                required
                value={regContactName}
                onChange={(e) => setRegContactName(e.target.value)}
                placeholder="e.g. Liam van Zyl"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Email *</label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="liam@company.co.za"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Phone</label>
                <input
                  type="text"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+27 82 111 2222"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Company / Entity Name *</label>
              <input
                type="text"
                required
                value={regCompanyName}
                onChange={(e) => setRegCompanyName(e.target.value)}
                placeholder="e.g. Nova Digital (Pty) Ltd"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">CIPC Reg No *</label>
                <input
                  type="text"
                  required
                  value={regRegNumber}
                  onChange={(e) => setRegRegNumber(e.target.value)}
                  placeholder="2025/123456/07"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Tax Reference</label>
                <input
                  type="text"
                  value={regTaxNumber}
                  onChange={(e) => setRegTaxNumber(e.target.value)}
                  placeholder="Optional SARS No"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Industry</label>
              <input
                type="text"
                value={regIndustry}
                onChange={(e) => setRegIndustry(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/20 transition flex items-center justify-center space-x-2"
            >
              <span>Create Company Profile & Vault</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-slate-100 text-center">
          <button
            onClick={() => onNavigate('home')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            ← Back to BizLife Home
          </button>
        </div>
      </div>
    </div>
  );
};
