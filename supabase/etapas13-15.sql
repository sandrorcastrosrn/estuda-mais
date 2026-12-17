-- Aplicar após etapa12.sql em ambiente de desenvolvimento separado.
begin;
create table public.estuda_vinculos (responsavel uuid references auth.users(id) on delete cascade, estudante uuid references auth.users(id) on delete cascade, primary key(responsavel,estudante),check(responsavel<>estudante));
alter table public.estuda_vinculos enable row level security;
revoke all on public.estuda_vinculos from anon,authenticated;
grant select on public.estuda_vinculos to authenticated;
create policy vinculo_leitura on public.estuda_vinculos for select to authenticated using(responsavel=auth.uid() or estudante=auth.uid());
create table public.estuda_questoes (id uuid primary key default gen_random_uuid(), disciplina text not null, capitulo text not null, enunciado text not null, alternativas text[] not null check(cardinality(alternativas)=3), correta integer not null check(correta between 0 and 2), explicacao text not null, publicada boolean not null default false);
alter table public.estuda_questoes enable row level security;
revoke all on public.estuda_questoes from anon,authenticated;
grant select,insert,update,delete on public.estuda_questoes to authenticated;
create policy questao_leitura on public.estuda_questoes for select to authenticated using(publicada or exists(select 1 from public.estuda_admins where id=auth.uid()));
create policy questao_admin on public.estuda_questoes for all to authenticated using(exists(select 1 from public.estuda_admins where id=auth.uid())) with check(exists(select 1 from public.estuda_admins where id=auth.uid()));
create table public.estuda_tentativas (id uuid primary key default gen_random_uuid(), estudante uuid not null default auth.uid() references auth.users(id) on delete cascade, disciplina text not null, capitulo text not null, acertos integer not null, total integer not null check(total>0), erros jsonb not null default '[]', criado_em timestamptz not null default now(),check(acertos between 0 and total));
alter table public.estuda_tentativas enable row level security;
revoke all on public.estuda_tentativas from anon,authenticated;
grant select,insert on public.estuda_tentativas to authenticated;
create policy tentativa_leitura on public.estuda_tentativas for select to authenticated using(estudante=auth.uid() or exists(select 1 from public.estuda_vinculos v where v.estudante=estuda_tentativas.estudante and v.responsavel=auth.uid()));
create policy tentativa_insercao on public.estuda_tentativas for insert to authenticated with check(estudante=auth.uid() and exists(select 1 from public.perfis p where p.id=auth.uid() and p.tipo='estudante'));
commit;
-- Questões são para prática formativa: gabarito acessível ao cliente, não usar em prova oficial.
-- Tentativas são autorrelatadas pelo cliente, não certificam notas.
-- Vínculos somente por operador autorizado após verificar consentimento e perfis.
