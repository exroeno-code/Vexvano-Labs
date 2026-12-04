-- Add a separate opt-in topic for the public website launch notification form.
-- Apply this migration to Supabase before enabling the launch subscription form.
alter table public.waitlist
  drop constraint if exists waitlist_topic_check;

alter table public.waitlist
  add constraint waitlist_topic_check
  check (topic in ('ai-assistant', 'website-launch'));
