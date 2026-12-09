# ELOI Studio — site público

Vitrine e área do cliente do ELOI Studio. Produção <https://www.eloidesign.com.br> ·
GitHub `wilkereloig/briefing-eloidesign` (**público**) · Vercel publica no push para `master`.

**A gestão (painel `/admin`, financeiro, edge functions, banco) é outro repositório:**
`eloi/gestao/` (privado), gestao.eloidesign.com.br. Separada em 2026-12-09.

## Fonte e publicação

- Fonte das páginas: `eloi/identidade-2026/site/` (preview `identidade-2026`, porta 5225,
  `http://localhost:5225/site/`). Esta pasta é a **cópia publicada**: editar lá, copiar
  para cá só com autorização do Wilker a cada vez.
- Marca: kit `manual-eloi/` (`marca.css` + `marca.js`). Aperfeiçoar na fonte
  (`eloi/identidade-2026/manual-eloi/`), nunca copiar e divergir.
- HTML estático, sem build, sem instalação.

## Rotas

| Rota | Arquivo | O quê |
|---|---|---|
| `/` | `index.html` (+ `inicio.*`, `site.*`) | Home |
| `/projetos.html` · `/projeto.html?p=` | `projetos.*`, `projeto.html` | Portfólio |
| `/ver.html?p=<id>` | `ver.*` (dados em `ver.js`, arquivos em `ver/`) | Apresentação de projeto para o cliente |
| `/portal/` | `portal/index.html` | Área do cliente: senha por cliente, edge `portal-cliente` |
| `/briefing-hop/` | `briefing-hop/index.html` | Briefing direcionado HOP: edge `briefing-submit` + Formspree |
| `/admin*`, `/painel*`, `/gestao` | `vercel.json` | 301 para gestao.eloidesign.com.br |

## Dados

- Supabase `hisechdcsmekbjctiijl`. Chave publicável no HTML de propósito: o RLS nega tudo
  para `anon`; o site só fala com edge functions (`portal-cliente`, `briefing-submit`),
  cujo código vive no repositório da gestão.
- Formspree `https://formspree.io/f/xpqeraow`: backup por e-mail de todo briefing.

## Regras

- Repositório público: nenhum dado pessoal, financeiro, chave ou senha.
- Logo nunca centralizada. Voz: 1ª pessoa, fatos.
- Mudou rota? Atualize a tabela acima e o `CHANGELOG.md` no mesmo commit.
