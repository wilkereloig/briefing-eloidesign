# ELOI Studio — site público

Vitrine e área do cliente do ELOI Studio. Produção <https://www.eloidesign.com.br> ·
GitHub `wilkereloig/briefing-eloidesign` (**público**) · Vercel publica no push para `master`.

**A gestão (painel `/admin`, financeiro, edge functions, banco) é outro repositório:**
`eloi/gestao/` (privado), gestao.eloidesign.com.br. Separada em 2026-12-09.

## Fonte e publicação

- Fonte das páginas: `eloi/identidade-2026/site-novo/` (preview `identidade-2026`, porta 5225,
  `http://localhost:5225/site-novo/`). Este repositório é a **cópia publicada**: editar lá.
- Publicar, só com autorização do Wilker a cada vez: `node publicar.mjs` na fonte monta tudo num
  clone limpo e para antes do commit. As regras das páginas estão no manual da fonte (`manual/`).
- Marca: kit `manual-eloi/` (`marca.css` + `marca.js`). Aperfeiçoar na fonte
  (`eloi/identidade-2026/manual-eloi/`), nunca copiar e divergir.
- HTML estático, sem build, sem instalação.

## Rotas

| Rota | Arquivo | O quê |
|---|---|---|
| `/` | `index.html` | Desde 29/12: tela de espera ("A maré está enchendo", `espera.css`), com WhatsApp, Instagram e serviços. Projetos, serviços e páginas de clientes desviam para cá (`vercel.json`) até o site novo entrar |
| `/servicos.html` | `servicos.html` | Os oito serviços, um por vez, cada um com a sua cena (`img/sv-*.svg`) |
| `/sweet-coffee-week.html` · `/cazzabela.html` · `/guia-viver-bem.html` | `projeto.css`, `projeto.js` | Projetos |
| `/marca/` | `marca/`, `blocos.js` | A marca do ELOI e os arquivos para baixar |
| `/briefing/` | `briefing/` | Briefing em 8 perguntas: edge `briefing-submit` + Formspree |
| `/portal/` | `portal/`, `blocos.js`, `clientes.js` | Área do cliente: senha por cliente, edge `portal-cliente` |
| `/ver.html?p=<id>` | `ver.*`, `site.*`, `projetos-cliente.js`, arquivos em `ver/` | Apresentação de projeto para o cliente |
| `/manual-eloi/` | `manual-eloi/` | Manual da marca |
| `/projetos.html`, `/projeto.html` | `vercel.json` | Endereços antigos: levam às páginas novas |
| `/admin*`, `/painel*`, `/gestao` | `vercel.json` | 301 para gestao.eloidesign.com.br |

A navegação guiada (um gesto, uma tela) está em `guia.js`; a altura das telas e as ondas, em `telas.css`.

## Dados

- Supabase `hisechdcsmekbjctiijl`. Chave publicável no HTML de propósito: o RLS nega tudo
  para `anon`; o site só fala com edge functions (`portal-cliente`, `briefing-submit`),
  cujo código vive no repositório da gestão.
- Formspree `https://formspree.io/f/xpqeraow`: backup por e-mail de todo briefing.

## Regras

- Repositório público: nenhum dado pessoal, financeiro, chave ou senha.
- Logo nunca centralizada. Voz: 1ª pessoa, fatos.
- Mudou rota? Atualize a tabela acima e o `CHANGELOG.md` no mesmo commit.
