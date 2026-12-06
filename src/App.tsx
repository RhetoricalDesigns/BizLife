/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { PortalLayout } from './components/PortalLayout';

import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Auth } from './pages/Auth';
import { ClientDocuments } from './pages/ClientDocuments';
import { ClientProfile } from './pages/ClientProfile';
import { AdminDashboard } from './pages/AdminDashboard';

function MainRouter() {
  const { currentUser, activeRole } = useApp();
  const [currentTab, setCurrentTab] = useState<string>('home');

  const isPortalView = currentTab.startsWith('portal-');

  // If trying to access portal without auth, redirect to login
  const handleNavigate = (tab: string) => {
    if (tab.startsWith('portal-') && !currentUser) {
      setCurrentTab('login');
      return;
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isPortalView) {
    return (
      <PortalLayout
        activePortalTab={currentTab}
        onNavigatePortal={handleNavigate}
        onNavigateHome={(tab) => setCurrentTab(tab)}
      >
        {currentTab === 'portal-docs' && <ClientDocuments />}
        {currentTab === 'portal-profile' && <ClientProfile />}
        {currentTab === 'portal-admin' && <AdminDashboard />}
      </PortalLayout>
    );
  }

  if (currentTab === 'login') {
    return <Auth onNavigate={handleNavigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      <Navbar onNavigate={handleNavigate} currentTab={currentTab} />
      <main className="flex-1">
        {currentTab === 'home' && <Home onNavigate={handleNavigate} />}
        {currentTab === 'services' && <Services onNavigate={handleNavigate} />}
        {currentTab === 'about' && <About onNavigate={handleNavigate} />}
        {currentTab === 'contact' && <Contact onNavigate={handleNavigate} />}
      </main>
      <Footer onNavigate={handleNavigate} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
