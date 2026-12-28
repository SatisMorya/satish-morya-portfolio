create table public.owners(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.owners enable row level security;
revoke all on public.owners from anon,authenticated;
create function public.is_owner() returns boolean language sql stable security definer set search_path='' as $$
select exists(select 1 from public.owners where user_id=auth.uid())
$$;
revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon,authenticated;
create table public.content (
 kind text check(kind in ('settings','projects','experience','certificates')),
 slug text check(slug ~ '^[a-z0-9-]+$'), body jsonb not null check(jsonb_typeof(body)='object' and length(body::text)<60000 and body ? 'title'),
 published boolean not null default false, ordinal int not null default 0,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 primary key(kind,slug),check(kind!='settings' or slug='main')
);
create function public.stamp() returns trigger language plpgsql set search_path='' as $$
begin new.updated_at=now();return new;end $$;
create trigger update_stamp before update on public.content for each row execute function public.stamp();
alter table public.content enable row level security;
grant select on public.content to anon,authenticated;
grant insert,update,delete on public.content to authenticated;
create policy published_read on public.content for select using (published);
create policy owner_write on public.content for all to authenticated using(public.is_owner()) with check(public.is_owner());
create table public.contact_messages(
 id uuid primary key default gen_random_uuid(),name text not null check(length(name) between 1 and 150),
 email text not null check(length(email)<=150 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
 subject text not null check(length(subject) between 1 and 150),
 message text not null check(length(message) between 10 and 3000),seen boolean not null default false,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
create trigger update_messages before update on public.contact_messages for each row execute function public.stamp();
create index messages_recent on public.contact_messages(created_at);
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon,authenticated;
grant select,update(seen) on public.contact_messages to authenticated;
create policy owner_inbox on public.contact_messages for select to authenticated using(public.is_owner());
create policy owner_seen on public.contact_messages for update to authenticated using(public.is_owner()) with check(public.is_owner());
create function public.submit_message(payload jsonb) returns void language plpgsql security definer set search_path='' as $$
declare sender text:=lower(trim(payload->>'email'));
begin
 if coalesce(payload->>'website','')<>'' or length(payload::text)>5000 then raise exception 'Invalid request';end if;
 perform pg_advisory_xact_lock(82916);
 if (select count(*) from public.contact_messages where created_at>now()-interval '10 minutes' and email=sender)>=3
 or (select count(*) from public.contact_messages where created_at>now()-interval '1 minute')>=20 then raise exception 'Try later';end if;
 insert into public.contact_messages(name,email,subject,message) values(trim(payload->>'name'),sender,trim(payload->>'subject'),trim(payload->>'message'));
exception when integrity_constraint_violation then raise exception 'Invalid message';
end $$;
revoke all on function public.submit_message(jsonb) from public;
grant execute on function public.submit_message(jsonb) to anon,authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('portfolio','portfolio',true,5242880,array['image/jpeg','image/webp','image/png','application/pdf']);
create policy portfolio_upload on storage.objects for insert to authenticated with check(bucket_id='portfolio' and public.is_owner() and name ~ '^[a-f0-9-]+[.](png|jpeg|webp|pdf)$');
create policy portfolio_delete on storage.objects for delete to authenticated using(bucket_id='portfolio' and public.is_owner());
create policy portfolio_read on storage.objects for select to authenticated using(bucket_id='portfolio' and public.is_owner());
