
-- Create enum for bid status
create type public.bid_status as enum ('draft', 'active', 'closed');

-- Create table for origins (previously suppliers)
create table public.origins (
  id uuid default gen_random_uuid() primary key,
  supplier text not null,
  country text not null,
  local text not null,
  boarding text not null,
  address text not null,
  incoterm text not null,
  currency text not null,
  destination text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create table for bids
create table public.bids (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  status public.bid_status default 'draft',
  end_date timestamp with time zone not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create table for bid custom fields
create table public.bid_custom_fields (
  id uuid default gen_random_uuid() primary key,
  bid_id uuid references public.bids(id) on delete cascade,
  name text not null,
  label text not null,
  type text not null check (type in ('text', 'number', 'textarea', 'select')),
  section text not null,
  required boolean default false,
  options jsonb,
  created_at timestamp with time zone default now()
);

-- Create table for bid responses
create table public.bid_responses (
  id uuid default gen_random_uuid() primary key,
  bid_id uuid references public.bids(id) on delete cascade,
  origin_id uuid references public.origins(id) on delete cascade,
  response_data jsonb not null,
  status text not null check (status in ('draft', 'submitted')),
  submitted_at timestamp with time zone,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create table for bid files
create table public.bid_files (
  id uuid default gen_random_uuid() primary key,
  bid_id uuid references public.bids(id) on delete cascade,
  response_id uuid references public.bid_responses(id) on delete cascade,
  file_name text not null,
  file_type text not null,
  file_size integer not null,
  file_path text not null,
  uploaded_at timestamp with time zone default now()
);

-- Add RLS policies
alter table public.origins enable row level security;
alter table public.bids enable row level security;
alter table public.bid_custom_fields enable row level security;
alter table public.bid_responses enable row level security;
alter table public.bid_files enable row level security;

-- Create policies
create policy "Enable read access for all users" on public.origins
  for select using (true);

create policy "Enable insert for authenticated users only" on public.origins
  for insert with check (auth.role() = 'authenticated');

create policy "Enable update for authenticated users only" on public.origins
  for update using (auth.role() = 'authenticated');

create policy "Enable delete for authenticated users only" on public.origins
  for delete using (auth.role() = 'authenticated');

-- Similar policies for other tables
-- ... Add similar policies for bids, bid_custom_fields, bid_responses, and bid_files tables
