'use server';

import { createClient } from '@/lib/supabase/server';
import type {
  Resident,
  Household,
  Certificate,
  IncidentReport,
  BlotterRecord,
  Project,
  Announcement,
} from '@/lib/types';

// Residents API
export async function getResidents() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('residents')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Resident[];
}

export async function getResident(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('residents')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw new Error(error.message);
  return data as Resident;
}

export async function createResident(resident: Omit<Resident, 'id' | 'created_at' | 'updated_at'>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('residents')
    .insert([
      {
        ...resident,
        created_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Resident;
}

export async function updateResident(id: string, resident: Partial<Resident>) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('residents')
    .update(resident)
    .eq('id', id)
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Resident;
}

// Households API
export async function getHouseholds() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('households')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Household[];
}

export async function createHousehold(household: Omit<Household, 'id' | 'created_at' | 'updated_at'>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('households')
    .insert([
      {
        ...household,
        created_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Household;
}

// Certificates API
export async function getCertificates() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Certificate[];
}

export async function createCertificate(
  certificate: Omit<Certificate, 'id' | 'created_at' | 'updated_at'>
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('certificates')
    .insert([
      {
        ...certificate,
        issued_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Certificate;
}

export async function updateCertificateStatus(id: string, status: Certificate['status']) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('certificates')
    .update({ status })
    .eq('id', id)
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Certificate;
}

// Incidents API
export async function getIncidents() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('incident_reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as IncidentReport[];
}

export async function createIncident(
  incident: Omit<IncidentReport, 'id' | 'created_at' | 'updated_at'>
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('incident_reports')
    .insert([
      {
        ...incident,
        reported_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as IncidentReport;
}

// Blotter API
export async function getBlotterRecords() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('blotter_records')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as BlotterRecord[];
}

export async function createBlotterRecord(
  record: Omit<BlotterRecord, 'id' | 'created_at' | 'updated_at'>
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('blotter_records')
    .insert([
      {
        ...record,
        action_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as BlotterRecord;
}

// Projects API
export async function getProjects() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Project[];
}

export async function createProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('projects')
    .insert([
      {
        ...project,
        created_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Project;
}

// Announcements API
export async function getAnnouncements() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('announcements')
    .select('*')
    .eq('published', true)
    .order('published_date', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Announcement[];
}

export async function createAnnouncement(
  announcement: Omit<Announcement, 'id' | 'created_at' | 'updated_at'>
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('announcements')
    .insert([
      {
        ...announcement,
        created_by: user?.id,
      },
    ])
    .select();

  if (error) throw new Error(error.message);
  return data?.[0] as Announcement;
}

// Dashboard Statistics
export async function getDashboardStats() {
  const supabase = await createClient();

  const [residentsCount, householdsCount, pendingCerts, activeProjects, recentIncidents] =
    await Promise.all([
      supabase.from('residents').select('id').then((r) => r.data?.length || 0),
      supabase.from('households').select('id').then((r) => r.data?.length || 0),
      supabase
        .from('certificates')
        .select('id')
        .eq('status', 'pending')
        .then((r) => r.data?.length || 0),
      supabase
        .from('projects')
        .select('id')
        .eq('status', 'ongoing')
        .then((r) => r.data?.length || 0),
      supabase
        .from('incident_reports')
        .select('id')
        .in('status', ['reported', 'investigating'])
        .then((r) => r.data?.length || 0),
    ]);

  return {
    totalResidents: residentsCount,
    totalHouseholds: householdsCount,
    pendingCertificates: pendingCerts,
    activeProjects,
    recentIncidents,
    totalAnnouncements: 0,
  };
}
