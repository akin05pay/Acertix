create table public.members(
 id uuid primary key references auth.users, role int not null check(role between 0 and 6),
 network uuid not null, school uuid, class_id uuid, scope text not null,
 check(role not in (2,3,4,5) or school is not null),
 check(role not in (4,5) or class_id is not null)
);
create table public.events(
 id uuid primary key default gen_random_uuid(), created timestamptz not null default now(),
 actor uuid not null, role int not null, network uuid not null, school uuid,class_id uuid,
 kind text not null,detail text not null check(length(trim(detail)) between 1 and 200),
 parent uuid references public.events,
 unique(parent,kind)
);
create unique index once_per_mission on public.events(actor,detail) where kind='conclusao';
create index events_network on public.events(network,school,class_id);
alter table public.members enable row level security;
alter table public.events enable row level security;
revoke all on public.members,public.events from anon,authenticated;
grant select on public.members,public.events to authenticated;
grant insert(kind,detail,parent) on public.events to authenticated;
create policy own on public.members for select to authenticated using(id=(select auth.uid()));
create policy visible on public.events for select to authenticated using(
exists(select from public.members m where m.id=(select auth.uid()) and m.network=events.network and
(m.role in (0,1,6) or (m.role in (2,3) and m.school=events.school)
or (m.role=4 and m.school=events.school and m.class_id=events.class_id)
or (m.role=5 and events.actor=m.id))));
create policy write_event on public.events for insert to authenticated with check(actor=(select auth.uid()));
create function public.validate_event() returns trigger language plpgsql set search_path='' as $$
declare m public.members; p public.events;
begin
 select * into strict m from public.members where id=auth.uid();
 new.actor:=m.id; new.role:=m.role; new.network:=m.network; new.school:=m.school; new.class_id:=m.class_id;
 if new.parent is null then
 if new.kind='conclusao' and m.role=5 and new.detail in ('Frações equivalentes','Pistas do texto','Misturas do cotidiano') then return new; end if;
 if new.kind='proposta' and m.role in (2,3,4) then return new; end if;
 else
 select * into strict p from public.events where id=new.parent and kind='proposta' and actor<>m.id;
 new.school:=p.school; new.class_id:=p.class_id;
 if new.kind='revisada' and m.role in (2,3) then return new; end if;
 if new.kind='aprovada' and m.role in (0,1,2) and exists(select from public.events where parent=p.id and kind='revisada' and actor<>m.id) then return new; end if;
 end if;
 raise exception 'Operação não autorizada';
end $$;
create trigger validate_event before insert on public.events for each row execute function public.validate_event();
