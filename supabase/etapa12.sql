-- Executar somente em projeto Supabase de desenvolvimento, após revisar perfis e políticas existentes.
-- Administradores são concedidos exclusivamente por operador SQL autorizado.
begin;
create table if not exists public.estuda_admins (id uuid primary key references auth.users(id) on delete cascade);
alter table public.estuda_admins enable row level security;
revoke all on public.estuda_admins from anon, authenticated;
grant select on public.estuda_admins to authenticated;
create policy estuda_admin_self on public.estuda_admins for select to authenticated using (id=auth.uid());
create table if not exists public.estuda_conteudos (
 id uuid primary key default gen_random_uuid(), disciplina text not null, capitulo text not null,
 titulo text not null, tipo text not null check(tipo in ('aprenda','resumo','exemplos','video','link','apostila','pratique','simulado','cartoes','infograficos','caderno','simulacao','jogo')),
 corpo text not null default '', publicado boolean not null default false,
 criado_em timestamptz not null default now()
);
alter table public.estuda_conteudos enable row level security;
revoke all on public.estuda_conteudos from anon, authenticated;
grant select,insert,update,delete on public.estuda_conteudos to authenticated;
create policy estuda_conteudo_leitura on public.estuda_conteudos for select to authenticated using (publicado or exists(select 1 from public.estuda_admins where id=auth.uid()));
create policy estuda_conteudo_admin on public.estuda_conteudos for all to authenticated using (exists(select 1 from public.estuda_admins where id=auth.uid())) with check (exists(select 1 from public.estuda_admins where id=auth.uid()));
commit;
-- Não inserir usuários reais durante testes. Concessão manual: insert into public.estuda_admins(id) values ('UUID DA CONTA DE TESTE');
