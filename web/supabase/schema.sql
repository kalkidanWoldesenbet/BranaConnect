-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES
create type user_role as enum ('admin', 'moderator', 'writer', 'reader');

create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  bio text,
  role user_role default 'reader',
  updated_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- CONTENT (Stories, Books, Articles)
create table content (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  body text, -- Markdown or HTML content
  summary text,
  cover_image text,
  author_id uuid references profiles(id) on delete set null,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Content
alter table content enable row level security;

create policy "Published content is viewable by everyone."
  on content for select
  using ( is_published = true );

create policy "Authors can view their own unpublished content."
  on content for select
  using ( auth.uid() = author_id );

create policy "Writers can create content."
  on content for insert
  with check ( 
    auth.uid() = author_id 
    and exists (select 1 from profiles where id = auth.uid() and role in ('writer', 'admin'))
  );

create policy "Authors can update their own content."
  on content for update
  using ( auth.uid() = author_id );

-- DISCUSSIONS (Forums)
create table discussions (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  created_by uuid references profiles(id) on delete set null,
  linked_content_id uuid references content(id) on delete set null, -- Optional link to a book
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table discussions enable row level security;

create policy "Discussions are viewable by everyone."
  on discussions for select using ( true );

create policy "Authenticated users can create discussions."
  on discussions for insert with check ( auth.role() = 'authenticated' );

-- COMMENTS / POSTS (in discussions)
create table discussion_posts (
  id uuid default uuid_generate_v4() primary key,
  discussion_id uuid references discussions(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete set null,
  body text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table discussion_posts enable row level security;

create policy "Posts are viewable by everyone."
  on discussion_posts for select using ( true );

create policy "Authenticated users can create posts."
  on discussion_posts for insert with check ( auth.role() = 'authenticated' );

create policy "Users can update their own posts."
  on discussion_posts for update using ( auth.uid() = user_id );

-- BOOK CLUBS
create table book_clubs (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  cover_image text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table book_clubs enable row level security;

create policy "Book clubs are viewable by everyone" on book_clubs for select using (true);
create policy "Authenticated users can create clubs" on book_clubs for insert with check (auth.role() = 'authenticated');

-- CLUB MEMBERS
create table club_members (
  club_id uuid references book_clubs(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  role text default 'member', -- 'admin', 'member'
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (club_id, user_id)
);

alter table club_members enable row level security;

create policy "Members are viewable by everyone" on club_members for select using (true);
create policy "Users can join clubs" on club_members for insert with check (auth.uid() = user_id);

-- UTILS: Function to handle new user signup automatically
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
