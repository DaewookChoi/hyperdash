-- HyperDash initial schema

-- Watchlist: saved wallet addresses
create table if not exists public.watchlist (
  id uuid default gen_random_uuid() primary key,
  address text not null unique,
  label text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.watchlist enable row level security;

-- Allow all reads (public dashboard)
create policy "Public read watchlist" on public.watchlist
  for select using (true);

-- Allow inserts/updates (anyone can save addresses)
create policy "Public upsert watchlist" on public.watchlist
  for insert with check (true);

create policy "Public update watchlist" on public.watchlist
  for update using (true);

-- Referral clicks tracking (optional analytics)
create table if not exists public.referral_clicks (
  id uuid default gen_random_uuid() primary key,
  referral_code text not null,
  source_address text,
  clicked_at timestamptz default now()
);

alter table public.referral_clicks enable row level security;

create policy "Public insert referral clicks" on public.referral_clicks
  for insert with check (true);
