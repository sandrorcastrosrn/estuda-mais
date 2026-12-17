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
