// User and Authentication Types
export type UserRole = 'admin' | 'staff';

export interface UserProfile {
  id: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  phone?: string;
  email: string;
  barangay_name?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Residents Module
export interface Resident {
  id: string;
  first_name: string;
  last_name: string;
  middle_name?: string;
  date_of_birth?: string;
  gender?: 'Male' | 'Female' | 'Other';
  civil_status?: 'Single' | 'Married' | 'Divorced' | 'Widowed' | 'Separated';
  occupation?: string;
  educational_attainment?: string;
  religion?: string;
  contact_number?: string;
  email?: string;
  house_number?: string;
  street?: string;
  zone?: string;
  barangay_name?: string;
  city?: string;
  province?: string;
  postal_code?: string;
  voter_id?: string;
  ssn?: string;
  voter_status?: string;
  age_group?: string;
  pwd_id?: string;
  is_pwd: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Households Module
export interface Household {
  id: string;
  household_number: string;
  house_number?: string;
  street?: string;
  zone?: string;
  barangay_name?: string;
  number_of_members?: number;
  monthly_income?: number;
  housing_type?: string;
  water_source?: string;
  sanitary_facility?: string;
  head_of_household_id?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface HouseholdMember {
  id: string;
  household_id: string;
  resident_id: string;
  relationship?: string;
  created_at: string;
}

// Certificates Module
export type CertificateType =
  | 'Barangay Clearance'
  | 'Residency'
  | 'Indigency'
  | 'Solo Parent'
  | 'PWD'
  | 'Senior Citizen';

export interface Certificate {
  id: string;
  certificate_type: CertificateType;
  resident_id?: string;
  purpose?: string;
  amount?: number;
  status: 'pending' | 'approved' | 'rejected';
  document_url?: string;
  issued_date?: string;
  expiry_date?: string;
  issued_by: string;
  created_at: string;
  updated_at: string;
}

// Incidents Module
export interface IncidentReport {
  id: string;
  title: string;
  description?: string;
  incident_date: string;
  location?: string;
  incident_type: string;
  status: 'reported' | 'investigating' | 'resolved' | 'closed';
  severity?: 'low' | 'medium' | 'high';
  reported_by: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
}

// Blotter Module
export interface BlotterRecord {
  id: string;
  complaint_number: string;
  complainant_name: string;
  complainant_id?: string;
  respondent_name: string;
  respondent_id?: string;
  complaint_description: string;
  complaint_date: string;
  barangay_action?: string;
  status: 'filed' | 'mediated' | 'settled' | 'escalated';
  action_date?: string;
  action_by?: string;
  created_at: string;
  updated_at: string;
}

// Projects Module
export interface Project {
  id: string;
  project_name: string;
  project_description?: string;
  project_type: string;
  status: 'planning' | 'ongoing' | 'completed' | 'cancelled';
  start_date?: string;
  end_date?: string;
  budget?: number;
  location?: string;
  beneficiaries?: number;
  project_lead?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Announcements Module
export interface Announcement {
  id: string;
  title: string;
  content: string;
  announcement_type?: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  published: boolean;
  published_date?: string;
  expires_at?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Audit Logs
export interface AuditLog {
  id: string;
  user_id?: string;
  action: string;
  table_name?: string;
  record_id?: string;
  old_values?: Record<string, unknown>;
  new_values?: Record<string, unknown>;
  created_at: string;
}

// Notifications
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message?: string;
  notification_type?: string;
  read: boolean;
  action_url?: string;
  created_at: string;
  updated_at: string;
}

// Dashboard Statistics
export interface DashboardStats {
  totalResidents: number;
  totalHouseholds: number;
  pendingCertificates: number;
  activeProjects: number;
  recentIncidents: number;
  totalAnnouncements: number;
}
