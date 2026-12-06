export type UserRole = 'client' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyId?: string;
}

export interface CompanyProfile {
  id: string;
  userId: string;
  contactName: string;
  roleTitle: string;
  email: string;
  phone: string;
  companyName: string;
  registrationNumber: string; // CIPC e.g. 2023/123456/07
  taxNumber?: string;
  industry: string;
  address: string;
  completionScore: number; // e.g. 100%
  updatedAt: string;
}

export type DocumentCategory =
  | 'Company Registration / CIPC'
  | 'Tax & SARS'
  | 'Bank Statements & Receipts'
  | 'Contracts & Legal'
  | 'Payroll & HR'
  | 'General Admin';

export type DocumentStatus = 'Uploaded' | 'In Review' | 'Action Required' | 'Completed';

export interface DocumentItem {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  category: DocumentCategory;
  uploaderType: 'client' | 'staff'; // client or staff (BizLife)
  uploaderName: string;
  fileName: string;
  fileSize: string;
  fileType: string;
  fileUrl?: string; // object URL or data URL
  status: DocumentStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceNeeded: string;
  message: string;
  status: 'New' | 'Scheduled' | 'Completed';
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  companyId: string;
  companyName: string;
  action: string;
  actor: string;
  timestamp: string;
}
