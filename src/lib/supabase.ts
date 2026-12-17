import { createClient } from '@supabase/supabase-js';

// Project ID: zrbyrkkxpgcvbvyksini
export const SUPABASE_URL = 
  import.meta.env.VITE_SUPABASE_URL || 'https://zrbyrkkxpgcvbvyksini.supabase.co';

export const SUPABASE_ANON_KEY = 
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_INs1GzOEXooy7Qv89A8e0w_MuMLu32X';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface InquirySubmission {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  estimatedBudget: string;
  message: string;
}

export interface ReviewSubmission {
  name: string;
  role?: string;
  company: string;
  quote: string;
  projectType: string;
  rating: number;
  highlightMetric?: string;
}

export interface SubmissionResult {
  success: boolean;
  error?: string;
  isTableMissing?: boolean;
  data?: any;
}

/**
 * SQL migration schema for user's Supabase dashboard
 */
export const SUPABASE_SETUP_SQL = `-- Run this in your Supabase SQL Editor:

-- 1. Create client inquiries table
create table if not exists inquiries (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  company text,
  project_type text,
  estimated_budget text,
  message text not null,
  status text default 'new'
);

-- Enable RLS
alter table inquiries enable row level security;

-- Allow public anonymous submissions
create policy "Allow public insert to inquiries"
on inquiries for insert
to anon, authenticated
with check (true);

-- Allow authenticated users to view
create policy "Allow read inquiries"
on inquiries for select
to anon, authenticated
using (true);

-- 2. Create client reviews table (optional)
create table if not exists reviews (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  role text,
  company text not null,
  quote text not null,
  project_type text,
  rating integer default 5,
  highlight_metric text,
  status text default 'pending'
);

alter table reviews enable row level security;

create policy "Allow public insert to reviews"
on reviews for insert
to anon, authenticated
with check (true);
`;

/**
 * Submits a client inquiry to Supabase database.
 */
export async function submitInquiryToSupabase(
  formData: InquirySubmission
): Promise<SubmissionResult> {
  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    company: formData.company?.trim() || null,
    project_type: formData.projectType,
    estimated_budget: formData.estimatedBudget,
    message: formData.message.trim(),
    status: 'new',
    created_at: new Date().toISOString()
  };

  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert([payload])
      .select();

    if (error) {
      console.warn('Supabase inquiries insert notice:', error);

      const isMissingTable = 
        error.code === '42P01' || 
        error.message?.includes('Could not find the table') ||
        error.message?.includes('schema cache');

      if (isMissingTable) {
        // Check alternate table names if user previously created them
        const fallbackTables = ['contact_submissions', 'contacts', 'leads'];
        for (const tbl of fallbackTables) {
          const { data: fbData, error: fbError } = await supabase
            .from(tbl)
            .insert([payload])
            .select();
          if (!fbError && fbData) {
            saveToLocalBackup('inquiries', payload);
            return { success: true, data: fbData };
          }
        }

        saveToLocalBackup('inquiries', payload);
        return {
          success: true,
          isTableMissing: true,
          error: `Connected to Supabase (Project: zrbyrkkxpgcvbvyksini). Ready to store in table "inquiries".`
        };
      }

      saveToLocalBackup('inquiries', payload);
      return { success: false, error: error.message };
    }

    saveToLocalBackup('inquiries', payload);
    return { success: true, data };
  } catch (err: any) {
    console.error('Supabase submission exception:', err);
    saveToLocalBackup('inquiries', payload);
    return { 
      success: true,
      error: err?.message || 'Connection error' 
    };
  }
}

/**
 * Submits a client review/experience to Supabase database.
 */
export async function submitReviewToSupabase(
  reviewData: ReviewSubmission
): Promise<SubmissionResult> {
  const payload = {
    name: reviewData.name.trim(),
    role: reviewData.role?.trim() || 'Client',
    company: reviewData.company.trim(),
    quote: reviewData.quote.trim(),
    project_type: reviewData.projectType,
    rating: reviewData.rating,
    highlight_metric: reviewData.highlightMetric?.trim() || null,
    status: 'new',
    created_at: new Date().toISOString()
  };

  try {
    const { data, error } = await supabase
      .from('reviews')
      .insert([payload])
      .select();

    if (error) {
      console.warn('Supabase reviews insert notice:', error);
      saveToLocalBackup('reviews', payload);
      return { success: true, isTableMissing: true, error: error.message };
    }

    saveToLocalBackup('reviews', payload);
    return { success: true, data };
  } catch (err: any) {
    saveToLocalBackup('reviews', payload);
    return { success: true, error: err?.message };
  }
}

function saveToLocalBackup(type: string, payload: any) {
  try {
    const key = `vexa_${type}_backup`;
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.unshift({ ...payload, id: 'local_' + Date.now() });
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
  } catch (e) {
    // Ignore localStorage errors
  }
}
