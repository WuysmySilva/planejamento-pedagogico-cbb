-- =====================================================================
-- Planejamento Pedagógico · Colégio Batista Brasil (Vila Mariana)
-- Banco de dados e regras de acesso (rode uma vez no SQL Editor do Supabase)
-- =====================================================================

-- Documentos da plataforma: cada registro é um "caminho", como semanal/2027-03-01_3_lp
create table if not exists public.docs (
  path text primary key,
  colecao text not null,
  data jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now(),
  atualizado_por uuid default auth.uid(),
  constraint colecao_do_caminho check (colecao = regexp_replace(path, '/[^/]+$', ''))
);
create index if not exists docs_colecao on public.docs (colecao);
create index if not exists docs_semana on public.docs ((data->>'semana')) where colecao = 'semanal';

create or replace function public.tocar() returns trigger language plpgsql as $$
begin new.atualizado_em := now(); new.atualizado_por := auth.uid(); return new; end $$;
drop trigger if exists docs_tocar on public.docs;
create trigger docs_tocar before insert or update on public.docs for each row execute function public.tocar();

-- Gestão (acesso total) e perfis (nome e e-mail de quem entrou, para a aba Acessos)
create table if not exists public.admins (email text primary key, uid uuid unique);
alter table public.admins add column if not exists uid uuid unique;
create table if not exists public.perfis (
  uid uuid primary key references auth.users on delete cascade,
  email text, nome text, atualizado_em timestamptz default now()
);

-- ---------- funções de permissão ----------
create or replace function public.email_atual() returns text language sql stable as $$
  select lower(coalesce(auth.jwt()->>'email', '')) $$;
-- Sem restrição de domínio: qualquer conta que entrar pode pedir acesso; quem libera é a gestão.
create or replace function public.dominio_ok() returns boolean language sql stable as $$
  select auth.uid() is not null $$;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  -- vale a CONTA (uid) vinculada pelo painel do Supabase, e não só o e-mail: assim ninguém vira gestor criando conta com o e-mail da Ana
  select public.dominio_ok() and exists (select 1 from public.admins where uid = auth.uid() and lower(email) = public.email_atual()) $$;
create or replace function public.meu_acesso() returns jsonb language sql stable security definer set search_path = public as $$
  select data from public.docs where path = 'acessos/' || auth.uid()::text and data->>'status' = 'ativo' $$;
create or replace function public.ativo() returns boolean language sql stable as $$
  select public.is_admin() or (public.dominio_ok() and public.meu_acesso() is not null) $$;
create or replace function public.coordena() returns boolean language sql stable as $$
  select public.is_admin() or coalesce(public.meu_acesso()->>'papel', '') = 'coordenacao' $$;
create or replace function public.atrib() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce((select data from public.docs where path = 'config/atrib'), '{}'::jsonb) $$;
-- a pessoa leciona algum componente nesta turma?
create or replace function public.da_turma(serie text) returns boolean language sql stable as $$
  select public.coordena() or exists (
    select 1 from jsonb_each(coalesce(public.atrib()->('s' || serie), '{}'::jsonb)) e
    where jsonb_typeof(e.value) = 'array' and e.value ? (public.meu_acesso()->>'ra')) $$;
-- a pessoa leciona este componente nesta turma (e pode editar)?
create or replace function public.do_componente(serie text, comp text) returns boolean language sql stable as $$
  select public.coordena() or (
    coalesce(public.meu_acesso()->>'papel', '') = 'professora'
    and coalesce(public.atrib()->('s' || serie)->comp, '[]'::jsonb) ? (public.meu_acesso()->>'ra')) $$;
create or replace function public.comp_da_prova(prova text) returns text language sql stable security definer set search_path = public as $$
  select data->>'comp' from public.docs where path = 'provas/' || prova $$;

create or replace function public.pode_ler(p text, c text, d jsonb) returns boolean language sql stable as $$
  select case
    when public.is_admin() then true
    when c = 'pedidos' then p = 'pedidos/' || auth.uid()::text
    when c = 'acessos' then p = 'acessos/' || auth.uid()::text or public.ativo()
    when not public.ativo() then false
    when c in ('semanal', 'informa', 'roteiros') then public.da_turma(d->>'serie')
    when c in ('diag', 'diagfiles') then public.da_turma('1')
    else true end $$;

create or replace function public.pode_escrever(p text, c text, d jsonb) returns boolean language sql stable as $$
  select case
    when public.is_admin() then true
    when c = 'pedidos' then p = 'pedidos/' || auth.uid()::text and public.dominio_ok() and d->>'uid' = auth.uid()::text
    when not public.ativo() or coalesce(public.meu_acesso()->>'papel', '') = 'leitura' then false
    when c = 'semanal' then p = 'semanal/' || (d->>'semana') || '_' || (d->>'serie') || '_' || (d->>'comp')
                        and public.do_componente(d->>'serie', d->>'comp')
    when c = 'informa' then p = 'informa/e' || (d->>'etapa') || '_s' || (d->>'serie') || '_' || (d->>'comp')
                        and public.do_componente(d->>'serie', d->>'comp')
    when c = 'roteiros' then p = 'roteiros/' || (d->>'prova') || '_' || (d->>'serie')
                         and public.do_componente(d->>'serie', public.comp_da_prova(d->>'prova'))
    when c in ('diag', 'diagfiles') then public.da_turma('1')
    else false   -- config, coord, provas e acessos: somente a gestão
  end $$;

-- ---------- regras (RLS) ----------
alter table public.docs enable row level security;
drop policy if exists ler on public.docs;      create policy ler on public.docs for select to authenticated using (public.pode_ler(path, colecao, data));
drop policy if exists criar on public.docs;    create policy criar on public.docs for insert to authenticated with check (public.pode_escrever(path, colecao, data));
drop policy if exists alterar on public.docs;  create policy alterar on public.docs for update to authenticated using (public.pode_escrever(path, colecao, data)) with check (public.pode_escrever(path, colecao, data));
drop policy if exists apagar on public.docs;   create policy apagar on public.docs for delete to authenticated using (public.pode_escrever(path, colecao, data));

alter table public.admins enable row level security;   -- sem políticas: só se edita pelo painel do Supabase

alter table public.perfis enable row level security;
drop policy if exists perfil_ler on public.perfis;     create policy perfil_ler on public.perfis for select to authenticated using (uid = auth.uid() or public.is_admin());
drop policy if exists perfil_criar on public.perfis;   create policy perfil_criar on public.perfis for insert to authenticated with check (uid = auth.uid() and public.dominio_ok());
drop policy if exists perfil_alterar on public.perfis; create policy perfil_alterar on public.perfis for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());

grant execute on function public.is_admin() to authenticated;

-- ---------- tempo real ----------
alter table public.docs replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- ---------- anexos (diagnósticas e imagens do Batista Informa) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', false, 33554432, array['application/pdf', 'image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;
drop policy if exists anexos_ler on storage.objects;
create policy anexos_ler on storage.objects for select to authenticated using (bucket_id = 'uploads' and public.ativo());
drop policy if exists anexos_enviar on storage.objects;
create policy anexos_enviar on storage.objects for insert to authenticated with check (
  bucket_id = 'uploads' and public.ativo() and coalesce(public.meu_acesso()->>'papel', 'gestao') <> 'leitura'
  and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists anexos_apagar on storage.objects;
create policy anexos_apagar on storage.objects for delete to authenticated using (bucket_id = 'uploads' and (owner = auth.uid() or public.is_admin()));

-- ---------- redefinição de senha pela gestão ----------
-- A Ana (ou outro gestor) define uma senha provisória para uma professora; contas de gestão não podem ser alteradas por aqui.
create or replace function public.redefinir_senha(alvo uuid, nova text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.is_admin() then raise exception 'sem permissão' using errcode = '42501'; end if;
  if exists (select 1 from public.admins where uid = alvo) and alvo <> auth.uid() then raise exception 'conta de gestão' using errcode = '42501'; end if;
  if length(coalesce(nova, '')) < 8 then raise exception 'senha curta'; end if;
  update auth.users set encrypted_password = extensions.crypt(nova, extensions.gen_salt('bf')), updated_at = now() where id = alvo;
end $$;
revoke all on function public.redefinir_senha(uuid, text) from public, anon;
grant execute on function public.redefinir_senha(uuid, text) to authenticated;
