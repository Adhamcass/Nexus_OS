create table if not exists public.source_connection (
  id text primary key,
  user_id uuid,
  source_kind text not null check (source_kind in ('email', 'whatsapp', 'document')),
  label text not null,
  status text not null check (status in ('ready', 'planned')),
  mode text not null,
  note text not null,
  forwarding_address text,
  created_at timestamptz not null default now()
);

create table if not exists public.capture_item (
  id text primary key,
  user_id uuid,
  source_kind text not null check (source_kind in ('email', 'whatsapp', 'document')),
  title text not null,
  sender_label text not null,
  subject text,
  received_at timestamptz not null,
  raw_text text not null,
  normalized_text text not null,
  summary text not null,
  attachment_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.capture_fragment (
  id text primary key,
  capture_id text not null references public.capture_item(id) on delete cascade,
  kind text not null check (kind in ('body', 'message', 'attachment')),
  label text not null,
  text text not null,
  item_order integer not null,
  keyword_score integer not null default 0
);

create table if not exists public.processing_run (
  id text primary key,
  capture_id text not null references public.capture_item(id) on delete cascade,
  status text not null check (status in ('processed', 'needs_review', 'failed')),
  parser_version text not null,
  confidence numeric(4,3) not null,
  note text not null,
  error_message text,
  created_at timestamptz not null default now()
);

create table if not exists public.extracted_signal (
  id text primary key,
  capture_id text not null references public.capture_item(id) on delete cascade,
  type text not null check (type in ('lecture', 'tutorial', 'lab', 'placement', 'assignment', 'study_plan', 'admin')),
  title text not null,
  course text,
  scheduled_at timestamptz,
  due_at timestamptz,
  location text,
  link text,
  required_actions jsonb not null default '[]'::jsonb,
  urgency text not null check (urgency in ('low', 'medium', 'high')),
  estimated_effort_minutes integer not null,
  confidence numeric(4,3) not null,
  source_snippet text not null,
  rationale text not null
);

create table if not exists public.quest_draft (
  id text primary key,
  capture_id text not null references public.capture_item(id) on delete cascade,
  signal_id text not null references public.extracted_signal(id) on delete cascade,
  title text not null,
  description text not null,
  duration_minutes integer not null,
  due_at timestamptz not null,
  xp_reward integer not null,
  track text not null,
  tasks jsonb not null default '[]'::jsonb,
  confidence numeric(4,3) not null,
  rationale text not null,
  source_kind text not null check (source_kind in ('email', 'whatsapp', 'document')),
  source_label text not null,
  review_disposition text not null check (review_disposition in ('pending', 'approved', 'ignored', 'merged')),
  source_snippet text not null,
  merged_into_draft_id text references public.quest_draft(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.source_link (
  id text primary key,
  capture_id text not null references public.capture_item(id) on delete cascade,
  draft_id text not null references public.quest_draft(id) on delete cascade,
  quest_id text,
  created_at timestamptz not null default now()
);

create index if not exists capture_item_received_at_idx on public.capture_item (received_at desc);
create index if not exists quest_draft_review_disposition_idx on public.quest_draft (review_disposition);
create index if not exists extracted_signal_due_at_idx on public.extracted_signal (due_at);
