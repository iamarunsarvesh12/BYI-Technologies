-- Drop the permissive policy
drop policy if exists "Anonymous users may insert enquiries" on public.contact_enquiries;

-- Create hardened policy
create policy "Anonymous users may insert enquiries"
on public.contact_enquiries for insert
with check (
  char_length(full_name) > 0 and char_length(full_name) <= 100
  and work_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  and char_length(message) >= 10 and char_length(message) <= 2000
);

-- Ensure NO OTHER operations are possible for anon
-- (Implicitly true as no other policies exist, but explicit is safer)
create policy "No access for public"
on public.contact_enquiries for select
using (false);

create policy "No update for public"
on public.contact_enquiries for update
using (false);
