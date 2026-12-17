# estuda-mais
Portal educacional de aprendizagem e recuperação escolar do 9º ano do Ensino Fundamental.

## Desenvolvimento 3.0 — segurança

- Trabalhar na branch `estuda-mais-3.0`; não publicar na `main` sem autorização.
- Teste local: `python -m http.server 3001 --bind 127.0.0.1`.
- Login: `http://localhost:3001/login.html`. Recuperação: mesmo navegador e origem da solicitação (PKCE).
- A chave publicável do Supabase não é segredo; nunca versionar chaves secretas, senhas, tokens ou dados pessoais.
- A autorização dos dados depende das políticas RLS do servidor, não dos redirecionamentos HTML.
- CSP e política no-referrer nas cinco páginas de autenticação/sessão; estilos internos mantidos por compatibilidade.
- Biblioteca Supabase JS atualizada para 2.119.0 nas cinco páginas de autenticação/sessão, com SRI SHA-384 calculado pelo responsável a partir do arquivo baixado via Chrome do jsDelivr e crossorigin anonymous. Correspondência com a resposta CDN e compatibilidade em execução ainda devem ser testadas. Revisão completa de dependências e histórico pendente.
- `teste-conexao.html` e `sessao-teste.html` são recursos de desenvolvimento: excluir da distribuição de produção. `sessao-teste.js` ainda é necessário aos portais; não excluir sem migrar referências.
- Antes da publicação: validar CSP no navegador, recuperação, sessões, RLS, URLs HTTPS, CAPTCHA, MFA, SMTP e políticas de senha. Avaliar cabeçalhos HTTP de segurança no ambiente de hospedagem.

## Etapa 9 — encerramento de desenvolvimento com ressalvas (17/12/2026)

Autenticação, perfis, sessões, recuperação, CSP e SRI implementados. Auditoria npm anteriormente relatada sem vulnerabilidades; histórico de 32 commits anteriormente revisado. Não equivale a certificação de segurança. Pendências: teste completo de recuperação PKCE no mesmo navegador e origem; confirmação em execução de CSP/SRI; revisão das configurações Supabase e política de senhas; validação das RLS antes de integrar dados pessoais; demais verificações de produção já listadas acima. Manter somente contas fictícias nos testes até validar os controles pertinentes.

## Etapa 10 — integração pedagógica iniciada

Preservar a main (Estuda+ 2.0) e os materiais existentes. Primeira entrega: acesso aos conteúdos legados pelo portal autenticado do estudante, sem migrar nem gravar resultados pessoais no Supabase nesta fase. Os materiais estáticos permanecem públicos; não confundir navegação autenticada com proteção de arquivos estáticos. Antes de usar dados reais, verificar armazenamento local legado, isolamento por estudante e políticas RLS. Próximas etapas: catálogo modular, administração pedagógica, banco de questões, aprendizagem, portal do responsável, interatividade, ampliação de conteúdos, testes e publicação autorizada.

## Etapa 10 — concluída em 17/12/2026

Responsável informou aprovação de 7/7 testes complementares: três ícones, retorno ao portal, retorno à central, saída e bloqueio do portal após saída. Integração inicial preservada; materiais estáticos públicos e desempenho ainda local. Ressalvas da etapa 9 mantidas.

## Etapa 11 — planejamento iniciado

Extrair catálogo de disciplinas e capítulos da apresentação, preservar identificadores, ordem, rotas e conteúdos existentes; prever metadados e recursos opcionais. Validar compatibilidade antes de migrar para gerenciamento pedagógico e banco de dados. Main permanece preservada.

## Etapa 11 — implementação inicial (17/12/2026)

11.1: inventário de quatro disciplinas, seis capítulos previstos, quatro arquivos didáticos e dois capítulos em preparação. Matemática sem capítulos; questões no preparatório IFPI.
11.2–11.3: catálogo em catalogo/disciplinas.js, metadados de capítulos e tipos de recursos opcionais; index.html consulta catálogo para disponibilidade, rotas, simulados e desempenho. Preservados índices, rotas e chaves locais. Títulos e metadados ainda são listas paralelas; manter alinhamento até evolução do modelo na etapa 12. Não há cadastro administrativo nem novos recursos interativos implementados nesta entrega.
11.4: verificações estáticas de carregamento, rotas, chaves, desempenho, simulados, saída e ícones aprovadas. Testes de navegador e expansão experimental pendentes; não declarar etapa integralmente validada. Materiais públicos e desempenho local; usar dados fictícios. Main preservada.

### Validação funcional da etapa 11

Responsável confirmou 9/9 testes aprovados: início, capítulos de Português e Biologia, Geografia, Matemática, biblioteca, simulados, histórico e controles de portal/saída. Resta teste experimental de expansão do catálogo antes do encerramento definitivo.

### Encerramento da etapa 11 — 17/12/2026

Responsável confirmou 7/7 testes de expansão: Física, ícone, três capítulos em preparação, biblioteca, simulados e preservação das quatro disciplinas anteriores. Inclusão realizada somente no catálogo, sem alteração do index.html. Total: 7 verificações estáticas + 9 testes funcionais + 7 testes de expansão aprovados. Etapa 11 encerrada; cinco disciplinas, nove capítulos cadastrados, quatro com materiais. Física permanece no catálogo de desenvolvimento. Recursos futuros, listas paralelas, registros locais e ressalvas de segurança permanecem conforme documentação anterior. Próxima etapa: administração pedagógica, com autorização e controle de acesso próprios antes de persistir dados.

## Rodada integrada 12–18 (17/12/2026)

Padronização SVG no catálogo e referências de capítulos/desempenho. Administração inicial em admin.html/admin.js, dependente da migração supabase/etapa12.sql (não aplicada); acesso exige perfil existente e autorização separada em estuda_admins. CRUD parcial de materiais; publicação ainda não integrada à leitura do estudante. Capítulo piloto Física/movimento e velocidade com três questões, revisão em memória e simulação. Não há persistência individual, banco de questões geral, vínculo responsável-estudante ou validação integrada nesta rodada. Usar somente contas e dados fictícios; não publicar main. Testes de navegador pendentes.

### Validação integrada — 17/12/2026

Responsável confirmou 14/14 testes aprovados: login, cinco disciplinas, ícones de capítulos/simulados/desempenho/ambientes, capítulo piloto de Física, simulação, cartões, exercícios, resultado, revisão, conteúdos anteriores e portal/saída. Validação restrita às funcionalidades testadas; administração, persistência individual, banco geral e vínculo responsável-estudante continuam pendentes. Não autoriza publicação oficial.
