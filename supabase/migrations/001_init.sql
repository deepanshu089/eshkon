-- ============================================================================
-- Eshkon Intelligent Client Acquisition Platform — Initial PostgreSQL Schema
-- Target: Supabase PostgreSQL 15+
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Lead status enum
do $$
begin
  if not exists (select 1 from pg_type where typname = 'lead_status') then
    create type public.lead_status as enum (
      'New',
      'Contacted',
      'Qualified',
      'Proposal sent',
      'Closed'
    );
  end if;
end$$;

-- 2. Admin profiles (linked to auth.users)
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'admin' check (role in ('admin', 'delivery_lead', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. AI Recommendations (generated before or alongside enquiry submission)
create table if not exists public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  session_token text not null,
  problem_summary text not null,
  timeline_preference text not null,
  budget_range text not null,
  existing_capability text not null,
  industry_context text,
  primary_service_slug text not null,
  alternative_service_slug text not null,
  generation_mode text not null check (generation_mode in ('gemini', 'deterministic_fallback')),
  model_name text,
  structured_output jsonb not null,
  consent_for_storage boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Project Briefs (normalized structured briefs linked to recommendations & enquiries)
create table if not exists public.project_briefs (
  id uuid primary key default gen_random_uuid(),
  ai_recommendation_id uuid references public.ai_recommendations (id) on delete set null,
  title text not null,
  business_problem text not null,
  recommended_service text not null,
  alternative_service text,
  suggested_approach text not null,
  delivery_phases jsonb not null default '[]'::jsonb,
  team_composition jsonb not null default '[]'::jsonb,
  assumptions jsonb not null default '[]'::jsonb,
  risks_and_dependencies jsonb not null default '[]'::jsonb,
  discovery_questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 5. Enquiries (client submissions)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  name text not null,
  work_email text not null,
  company text not null,
  phone text,
  project_objective text not null,
  service_interest text not null,
  budget_range text not null,
  timeline text not null,
  requirements text not null,
  consent_accepted boolean not null default false check (consent_accepted = true),
  nda_requested boolean not null default true,
  status public.lead_status not null default 'New',
  project_brief_id uuid references public.project_briefs (id) on delete set null,
  ai_summary text,
  source text not null default 'contact_form' check (source in ('contact_form', 'ai_advisor', 'synthetic_demo')),
  is_synthetic boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Lead Status History (immutable audit log)
create table if not exists public.lead_status_history (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  previous_status public.lead_status,
  new_status public.lead_status not null,
  changed_by uuid references public.admin_profiles (id) on delete set null,
  changed_by_label text not null default 'system',
  note text,
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_enquiries_status_created on public.enquiries (status, created_at desc);
create index if not exists idx_enquiries_service on public.enquiries (service_interest);
create index if not exists idx_lead_history_enquiry on public.lead_status_history (enquiry_id, created_at desc);

-- Updated-at trigger
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_admin_profiles_updated_at on public.admin_profiles;
create trigger trg_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.touch_updated_at();

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================
alter table public.admin_profiles enable row level security;
alter table public.ai_recommendations enable row level security;
alter table public.project_briefs enable row level security;
alter table public.enquiries enable row level security;
alter table public.lead_status_history enable row level security;

-- Helper function: checks active admin status
create or replace function public.is_active_admin()
returns boolean language sql stable security definer as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid() and is_active = true
  );
$$;

-- Admin profiles: authenticated admins can read their own profile
create policy "Admins read own profile"
  on public.admin_profiles for select
  to authenticated
  using (id = auth.uid());

-- Enquiries: no public anonymous select/update/delete; service_role inserts via server API,
-- active admins can read & update lead status.
create policy "Active admins read enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_active_admin());

create policy "Active admins update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

-- Project briefs & AI recommendations: active admins only for reads
create policy "Active admins read project briefs"
  on public.project_briefs for select
  to authenticated
  using (public.is_active_admin());

create policy "Active admins read ai recommendations"
  on public.ai_recommendations for select
  to authenticated
  using (public.is_active_admin());

-- Lead status history: active admins can read and append audit notes
create policy "Active admins read status history"
  on public.lead_status_history for select
  to authenticated
  using (public.is_active_admin());

create policy "Active admins insert status history"
  on public.lead_status_history for insert
  to authenticated
  with check (public.is_active_admin());

