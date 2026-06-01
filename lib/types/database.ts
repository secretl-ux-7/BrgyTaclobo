export interface UserProfile {
  id: string
  first_name: string | null
  last_name: string | null
  role: 'admin' | 'staff'
  phone: string | null
  email: string | null
  barangay_name: string | null
  avatar_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Resident {
  id: string
  first_name: string
  last_name: string
  middle_name: string | null
  date_of_birth: string | null
  gender: string | null
  civil_status: string | null
  occupation: string | null
  educational_attainment: string | null
  religion: string | null
  contact_number: string | null
  email: string | null
  house_number: string | null
  street: string | null
  zone: string | null
  barangay_name: string | null
  city: string | null
  province: string | null
  postal_code: string | null
  voter_id: string | null
  ssn: string | null
  voter_status: string | null
  age_group: string | null
  pwd_id: string | null
  is_pwd: boolean
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface Household {
  id: string
  household_number: string
  house_number: string | null
  street: string | null
  zone: string | null
  barangay_name: string | null
  number_of_members: number | null
  monthly_income: number | null
  housing_type: string | null
  water_source: string | null
  sanitary_facility: string | null
  head_of_household_id: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface HouseholdMember {
  id: string
  household_id: string
  resident_id: string
  relationship: string | null
  created_at: string
}

export interface Certificate {
  id: string
  certificate_type: string
  resident_id: string | null
  purpose: string | null
  amount: number | null
  status: 'pending' | 'approved' | 'rejected'
  document_url: string | null
  issued_date: string | null
  expiry_date: string | null
  issued_by: string | null
  created_at: string
  updated_at: string
}

export interface IncidentReport {
  id: string
  title: string
  description: string | null
  incident_date: string
  location: string | null
  incident_type: string
  status: 'reported' | 'investigating' | 'resolved' | 'closed'
  severity: 'low' | 'medium' | 'high' | null
  reported_by: string | null
  assigned_to: string | null
  created_at: string
  updated_at: string
}

export interface BlotterRecord {
  id: string
  complaint_number: string
  complainant_name: string
  complainant_id: string | null
  respondent_name: string
  respondent_id: string | null
  complaint_description: string
  complaint_date: string
  barangay_action: string | null
  status: 'filed' | 'mediated' | 'settled' | 'escalated'
  action_date: string | null
  action_by: string | null
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  project_name: string
  project_description: string | null
  project_type: string
  status: 'planning' | 'ongoing' | 'completed' | 'cancelled'
  start_date: string | null
  end_date: string | null
  budget: number | null
  location: string | null
  beneficiaries: number | null
  project_lead: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  announcement_type: string | null
  priority: 'low' | 'normal' | 'high' | 'urgent'
  published: boolean
  published_date: string | null
  expires_at: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: string
  user_id: string | null
  action: string
  table_name: string | null
  record_id: string | null
  old_values: Record<string, any> | null
  new_values: Record<string, any> | null
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string | null
  notification_type: string | null
  read: boolean
  action_url: string | null
  created_at: string
  updated_at: string
}
