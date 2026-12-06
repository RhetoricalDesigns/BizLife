import React from 'react';
import { useApp } from '../context/AppContext';
import { FileText, User, Building, Settings, LogOut, ShieldCheck, Users, UploadCloud, Bell } from 'lucide-react';

interface PortalLayoutProps {
  children: React.ReactNode;
  activePortalTab: string;
  onNavigatePortal: (tab: string) => void;
  onNavigateHome: (tab: string) => void;
}

export const PortalLayout: React.FC<PortalLayoutProps> = ({
  children,
  activePortalTab,
  onNavigatePortal,
  onNavigateHome,
}) => {
  const { currentUser, logout, activeRole, currentProfile, documents } = useApp();

  const clientDocsCount = documents.filter((d) => d.companyId === currentProfile?.id).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-slate-900 text-white flex flex-col justify-between shrink-0 border-r border-slate-800">
        <div>
          {/* Logo & Role Badge */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div 
              onClick={() => onNavigateHome('home')}
              className="cursor-pointer flex items-center space-x-3"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-lg">BizLife</span>
                <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">
                  {activeRole === 'admin' ? 'Admin Portal' : 'Client Vault'}
                </span>
              </div>
            </div>
          </div>

          {/* User Info Card */}
          <div className="p-4 m-4 bg-slate-800/80 rounded-2xl border border-slate-700/60 space-y-1">
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {activeRole === 'admin' ? 'Staff Member' : 'Client Account'}
            </p>
            <p className="text-sm font-bold text-white">{currentUser?.name || 'User'}</p>
            <p className="text-xs text-slate-400 truncate">{currentProfile?.companyName || currentUser?.email}</p>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 space-y-1.5 pb-6">
            {activeRole === 'client' ? (
              <>
                <button
                  onClick={() => onNavigatePortal('portal-docs')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    activePortalTab === 'portal-docs'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>My Documents Vault</span>
                  <span className="ml-auto bg-slate-900 text-emerald-400 text-xs px-2 py-0.5 rounded-full font-bold">
                    {clientDocsCount}
                  </span>
                </button>

                <button
                  onClick={() => onNavigatePortal('portal-profile')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    activePortalTab === 'portal-profile'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Building className="w-4 h-4" />
                  <span>Company & Profile</span>
                  <span className="ml-auto bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {currentProfile?.completionScore || 100}%
                  </span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigatePortal('portal-admin')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    activePortalTab === 'portal-admin'
                      ? 'bg-teal-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Client Directory & Vaults</span>
                </button>
              </>
            )}

            <div className="pt-4 border-t border-slate-800 mt-4">
              <button
                onClick={() => onNavigateHome('home')}
                className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition"
              >
                <span>← Return to Public Website</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Footer Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={() => {
              logout();
              onNavigateHome('home');
            }}
            className="w-full flex items-center space-x-2 text-rose-400 hover:bg-rose-500/10 px-4 py-2.5 rounded-xl text-xs font-bold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Securely</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-10">
        <div className="max-w-6xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
};
