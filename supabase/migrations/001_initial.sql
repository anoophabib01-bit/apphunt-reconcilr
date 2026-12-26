-- Reconcilr: Payment Reconciliation Tables

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (shared pattern)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Reconciliations table
create table public.reconciliations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null default 'Reconciliation',
  status text not null default 'pending',
  total_transactions integer default 0,
  matched_count integer default 0,
  unmatched_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reconciliations enable row level security;

create policy "Users can view own reconciliations" on public.reconciliations
  for select using (auth.uid() = user_id);
create policy "Users can insert own reconciliations" on public.reconciliations
  for insert with check (auth.uid() = user_id);
create policy "Users can update own reconciliations" on public.reconciliations
  for update using (auth.uid() = user_id);
create policy "Users can delete own reconciliations" on public.reconciliations
  for delete using (auth.uid() = user_id);

create index idx_reconciliations_user_id on public.reconciliations(user_id);

-- Transactions table
create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  reconciliation_id uuid references public.reconciliations on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  date text not null,
  processor text not null,
  processor_amount numeric not null,
  bank_amount numeric,
  status text not null default 'unmatched',
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.transactions enable row level security;

create policy "Users can view own transactions" on public.transactions
  for select using (auth.uid() = user_id);
create policy "Users can insert own transactions" on public.transactions
  for insert with check (auth.uid() = user_id);
create policy "Users can update own transactions" on public.transactions
  for update using (auth.uid() = user_id);
create policy "Users can delete own transactions" on public.transactions
  for delete using (auth.uid() = user_id);

create index idx_transactions_reconciliation_id on public.transactions(reconciliation_id);
create index idx_transactions_user_id on public.transactions(user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
