import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  CompanyProfile,
  DocumentItem,
  ConsultationRequest,
  ActivityLog,
  DocumentStatus,
} from '../types';
import {
  INITIAL_PROFILES,
  INITIAL_DOCUMENTS,
  INITIAL_CONSULTATIONS,
  INITIAL_ACTIVITY_LOGS,
} from '../mockData';

interface AppContextType {
  currentUser: User | null;
  activeRole: 'client' | 'admin';
  setActiveRole: (role: 'client' | 'admin') => void;
  profiles: CompanyProfile[];
  currentProfile: CompanyProfile | null;
  documents: DocumentItem[];
  consultations: ConsultationRequest[];
  activityLogs: ActivityLog[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  login: (email: string, role: 'client' | 'admin') => void;
  logout: () => void;
  registerClient: (data: Omit<CompanyProfile, 'id' | 'userId' | 'completionScore' | 'updatedAt'>, email: string) => void;
  updateProfile: (updatedData: Partial<CompanyProfile>) => void;
  uploadDocument: (doc: Omit<DocumentItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDocumentStatus: (docId: string, status: DocumentStatus, notes?: string) => void;
  deleteDocument: (docId: string) => void;
  submitConsultation: (data: Omit<ConsultationRequest, 'id' | 'createdAt' | 'status'>) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from localStorage or fallback to initial seed data
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('bizlife_current_user');
    return saved ? JSON.parse(saved) : {
      id: 'user_client_1',
      email: 'sipho@apexholdings.co.za',
      name: 'Sipho Dlamini',
      role: 'client',
      companyId: 'comp_1',
    };
  });

  const [activeRole, setActiveRole] = useState<'client' | 'admin'>(() => {
    return currentUser?.role || 'client';
  });

  const [profiles, setProfiles] = useState<CompanyProfile[]>(() => {
    const saved = localStorage.getItem('bizlife_profiles');
    return saved ? JSON.parse(saved) : INITIAL_PROFILES;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem('bizlife_documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() => {
    const saved = localStorage.getItem('bizlife_consultations');
    return saved ? JSON.parse(saved) : INITIAL_CONSULTATIONS;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('bizlife_activity_logs');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('bizlife_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('bizlife_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('bizlife_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('bizlife_consultations', JSON.stringify(consultations));
  }, [consultations]);

  useEffect(() => {
    localStorage.setItem('bizlife_activity_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    if (currentUser) {
      setActiveRole(currentUser.role);
    }
  }, [currentUser]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const currentProfile = currentUser?.companyId
    ? profiles.find((p) => p.id === currentUser.companyId) || profiles[0]
    : profiles[0];

  const login = (email: string, role: 'client' | 'admin') => {
    if (role === 'admin') {
      const adminUser: User = {
        id: 'admin_nicole',
        email: email || 'nicole@bizlife.co.za',
        name: 'Nicole Marescia',
        role: 'admin',
      };
      setCurrentUser(adminUser);
      setActiveRole('admin');
      showToast('Logged in as Nicole Marescia (BizLife Admin)');
    } else {
      const matchingProfile = profiles.find((p) => p.email.toLowerCase() === email.toLowerCase()) || profiles[0];
      const clientUser: User = {
        id: matchingProfile.userId,
        email: matchingProfile.email,
        name: matchingProfile.contactName,
        role: 'client',
        companyId: matchingProfile.id,
      };
      setCurrentUser(clientUser);
      setActiveRole('client');
      showToast(`Logged in as ${matchingProfile.contactName} (${matchingProfile.companyName})`);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Logged out successfully.');
  };

  const registerClient = (
    data: Omit<CompanyProfile, 'id' | 'userId' | 'completionScore' | 'updatedAt'>,
    email: string
  ) => {
    const newId = `comp_${Date.now()}`;
    const newUserId = `user_${Date.now()}`;
    const newProfile: CompanyProfile = {
      ...data,
      id: newId,
      userId: newUserId,
      email,
      completionScore: 100,
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setProfiles((prev) => [newProfile, ...prev]);

    const newUser: User = {
      id: newUserId,
      email,
      name: data.contactName,
      role: 'client',
      companyId: newId,
    };
    setCurrentUser(newUser);
    setActiveRole('client');
    showToast(`Welcome to BizLife! Company profile for ${data.companyName} created & saved.`);
  };

  const updateProfile = (updatedData: Partial<CompanyProfile>) => {
    if (!currentProfile) return;
    const updated = profiles.map((p) => {
      if (p.id === currentProfile.id) {
        return {
          ...p,
          ...updatedData,
          completionScore: 100,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      }
      return p;
    });
    setProfiles(updated);
    showToast('Company profile saved successfully.');
  };

  const uploadDocument = (docData: Omit<DocumentItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDoc: DocumentItem = {
      ...docData,
      id: `doc_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setDocuments((prev) => [newDoc, ...prev]);

    const newLog: ActivityLog = {
      id: `log_${Date.now()}`,
      companyId: docData.companyId,
      companyName: docData.companyName,
      action: `Uploaded document: ${docData.title} (${docData.category})`,
      actor: docData.uploaderType === 'staff' ? `${docData.uploaderName} (BizLife Staff)` : `${docData.uploaderName} (Client)`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setActivityLogs((prev) => [newLog, ...prev]);

    showToast(`Successfully uploaded & saved "${docData.title}"`);
  };

  const updateDocumentStatus = (docId: string, status: DocumentStatus, notes?: string) => {
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === docId) {
          return {
            ...doc,
            status,
            notes: notes !== undefined ? notes : doc.notes,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return doc;
      })
    );

    const targetDoc = documents.find((d) => d.id === docId);
    if (targetDoc) {
      const newLog: ActivityLog = {
        id: `log_${Date.now()}`,
        companyId: targetDoc.companyId,
        companyName: targetDoc.companyName,
        action: `Updated document "${targetDoc.title}" status to [${status}]`,
        actor: 'Nicole Marescia (BizLife Staff)',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      };
      setActivityLogs((prev) => [newLog, ...prev]);
    }

    showToast(`Document status updated to ${status}`);
  };

  const deleteDocument = (docId: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
    showToast('Document removed successfully.');
  };

  const submitConsultation = (data: Omit<ConsultationRequest, 'id' | 'createdAt' | 'status'>) => {
    const newCon: ConsultationRequest = {
      ...data,
      id: `con_${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setConsultations((prev) => [newCon, ...prev]);
    showToast('Consultation request saved! Nicole or Luke will contact you shortly.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeRole,
        setActiveRole,
        profiles,
        currentProfile,
        documents,
        consultations,
        activityLogs,
        toastMessage,
        showToast,
        login,
        logout,
        registerClient,
        updateProfile,
        uploadDocument,
        updateDocumentStatus,
        deleteDocument,
        submitConsultation,
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
