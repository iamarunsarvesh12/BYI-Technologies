-- Create contact_enquiries table
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  work_email text not null,
  company_name text,
  phone_number text,
  enquiry_type text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.contact_enquiries enable row level security;

-- Policy: Anonymous users may INSERT valid enquiries
create policy "Anonymous users may insert enquiries"
on public.contact_enquiries for insert
with check (true);

-- Index for performance
create index if not exists contact_enquiries_created_at_idx on public.contact_enquiries (created_at);
