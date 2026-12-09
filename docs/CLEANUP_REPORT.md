# Relatório de Limpeza

Duas rodadas: **2026-10-08** (aposentadoria dos painéis estáticos e do
financeiro antigo, logo abaixo) e **2026-08-05** (auditoria e renomeação, em
seguida).

## 2026-10-08 — painéis estáticos e financeiro antigo

Uma linha por remoção, com a prova. Busca feita em todo o repositório, fora
`node_modules/`, `app/dist/`, `.claude/` e `docs/historico/`.

| Removido | Prova |
|---|---|
| `painel-orcamentos/` | Já era redirect 301 → `/admin/orcamentos` desde 2026-09-03 (o `vercel.json` vence o arquivo); só `orcamento-inteligente/` linkava para ela |
| `painel-briefings/` | Já era redirect 301 → `/admin/briefings`; único consumidor vivo era o atalho do `manifest.json`, trocado para `/admin/briefings` |
| `orcamento-inteligente/` | Já era redirect 301 → `/admin/orcamentos`; nada aponta para a pasta |
| `gestao/` | Redirect 301 novo `/gestao` e `/gestao/*` → `/admin`; consumidores vivos corrigidos: `nav.js` (4 links), atalho do `manifest.json`, link em `marca/index.html`, mensagens de `entregas-marca/_tools/gerar-variacoes.mjs` |
| `painel/`, `painel-ecommerce/` | Redirect 301 novo (com `/:path*`) → `/admin/briefings`; nenhuma página, CSS, manifest ou sitemap apontava para elas |
| Entradas desses caminhos no `robots.txt` | Viraram redirect — não há conteúdo a esconder. `sitemap.xml` nunca os listou |
| `AGENTS.md` (raiz, não versionado) | 47 bytes, só um título vazio; nenhuma referência |
| `edge-functions/eloi-financeiro.ts` | Sem consumidor desde que `/gestao` saiu (`DEPLOYS.json` já dizia "sai junto com /gestao") — feito por outro agente |
| Tabelas `eloi_caixas`, `eloi_movimentos_financeiros` | 0 linhas, alvo só da edge acima — `DROP` feito por outro agente |
| Ações só do `/gestao` em `edge-functions/eloi-gestao.ts` | Único chamador era `gestao/index.html` — feito por outro agente |
| Código de movimentos em `app/src/` | Lia o modelo antigo, sem tela que o usasse — feito por outro agente |
| `app/src/routes/admin/telas/Dinheiro.tsx` | Separada em `dinheiro/Lancamentos.tsx`, `Agenda.tsx` e `Planejamento.tsx`; o único import (lazy em `router.tsx`) foi trocado. Grep em todo o repositório (código, CSS, `vercel.json`, `manifest.json`, páginas estáticas) só acha menções em docs e no CHANGELOG |
| Worktree `.claude/worktrees/apague-esse-5e518d`, branches `claude/apague-esse-5e518d` e `painel-interno-fase-a` | `git worktree list` e `git branch -a` não os mostram mais |

**Mantido:** `assets/eloi-admin/auth.js` e `nav.js` (só `/marca/` usa — links
repontados para `/admin/*`); `orcamento.js` e `orcamento.test.js` (`/orcamento/`
ainda usa); `admin.css`, `pagenav.js`, `rascunho.js`, `wordmark.svg` (briefings,
portal, orçamento).

**Movido:** `docs/INSTRUCOES-CLAUDE-CODE.md`, `PLANO-OPERACAO-2026-08-28.md`,
`PLANO-PAINEL-COMPLETO.md` e `ROTEIRO-SISTEMA-2026-08-28.md` → `docs/historico/`
(planos executados). `RELATORIO-SISTEMA-PARA-REVISAO-IA.md` e
`contexto-compactado-eloi-studio.md` (não versionados) →
`eloi-workspace/_apoio/docs/`, fora do repositório.

---

# 2026-08-05 — auditoria e renomeação

Auditoria completa, renomeação para **ELOI Studio** e reorganização da estrutura.
O motivo de cada decisão está em [DECISIONS.md](DECISIONS.md).

Ponto de restauração: tag git `pre-auditoria-eloi-studio` (commit `23c2857`).

---

## Antes → depois

```
ANTES                              DEPOIS
─────────────────────────────      ─────────────────────────────
CONTEXT.md                         docs/GLOSSARY.md
SITEMAP.md                         docs/ROUTE_MAP.md
db/                                database/migrations/
docs/superpowers/                  docs/historico/superpowers/
docs/painel-admin-unificado/       docs/historico/painel-admin-unificado/
docs/2026-07-27-diagnostico…       docs/historico/2026-07-27-diagnostico…
admin-app/                         (removido — redirect 301 para /admin)
assets/fonts/                      (removido)
—                                  README.md
—                                  CLAUDE.md
—                                  package.json  (scripts na raiz)
—                                  .env.example
—                                  deno.json
—                                  docs/PROJECT_MAP.md e mais 7 mapas
```

## Arquivos removidos (25)

### `admin-app/` — 22 arquivos
SPA React 18 substituída por `app/` (React 19). **Prova de que estava morta:**
as únicas referências no repositório eram os próprios rewrites do `vercel.json`;
nenhum HTML, JS, CSS, manifest ou script apontava para ela. Nunca foi enviada a
ninguém de fora. Duplicava `api.ts` e `types/domain.ts` com bugs de campo que já
tinham sido corrigidos no `app/`.

`vercel.json` agora **redireciona** `/admin-app*` → `/admin` com 301, em vez de
404 — link antigo continua funcionando.

### `assets/eloi-admin/periodo.js`
Zero consumidores. Perdeu o único (`admin/index.html`, o hub estático) quando ele
saiu do repositório. Verificado no navegador depois da remoção: `/gestao/` carrega
`admin.css`, `auth.js`, `nav.js`, `pagenav.js` e `wordmark.svg` — nunca pediu o `periodo.js`.

### `assets/fonts/Juturu-VariableVF.woff`
Zero referências em todo o repositório: nenhum `@font-face`, `<link>`, `url()`,
`font-family` ou manifest. As fontes em uso são Archivo e Manrope, por Google Fonts.

**Recuperáveis pelo git** se aparecer algum uso dinâmico não previsto.

## Arquivos movidos / renomeados

| De | Para | Motivo |
|---|---|---|
| `SITEMAP.md` | `docs/ROUTE_MAP.md` | Documentação na raiz por acidente histórico |
| `CONTEXT.md` | `docs/GLOSSARY.md` | Idem; o nome novo diz o que é |
| `db/` | `database/migrations/` | Nome de duas letras não diz se é schema, seed ou consulta |
| `docs/superpowers/` | `docs/historico/superpowers/` | Registro, não documentação viva |
| `docs/painel-admin-unificado/` | `docs/historico/…` | Idem |
| `docs/2026-07-27-diagnostico-reorganizacao.md` | `docs/historico/…` | Idem |

Referências atualizadas: 4 comentários em código-fonte (`projeto.ts`,
`dinheiro.ts`, `tipos.ts`, `Projetos.tsx`, `financeiro.ts`, `FolhaTransacao.tsx`),
`app/README.md`, `docs/adr/0001`, `eloi-handoff/README.md`,
`eloi-handoff/prompts/CLAUDE_CODE_CONTEXT.md`, `docs/ROUTE_MAP.md` e o cabeçalho
de 6 migrações SQL.

Documentos históricos **não** foram reescritos: um registro corrigido para
combinar com o presente deixa de ser registro. `docs/historico/README.md` avisa
que os caminhos ali são os da época.

## Consolidado

### Tokens do sistema visual
`app/src/ui/tokens.css` e `eloi-handoff/design-tokens/variables.css` **os dois se
declaravam "fonte única"** — e já tinham divergido: `--margem`, `--gap-grade` e
`--padding-card` existiam só no lado do app.

- Valores sincronizados.
- Cabeçalhos corrigidos: um diz que é a fonte, o outro que é espelho.
- **Trava nova:** `app/src/ui/tokens.test.ts` compara os dois arquivos (CSS e TS)
  e falha se divergirem.

As duas cópias continuam existindo de propósito — `eloi-handoff/` é um pacote
entregável que precisa funcionar sozinho fora do app. Ver DECISIONS D-06.

### Scripts
Antes: só `app/package.json`, sem `typecheck`. Agora `package.json` na raiz
padroniza tudo (`dev`, `build`, `lint`, `typecheck`, `test`, `edges:check`,
`edges:test`, `edges:deploy`, `verify`), delegando ao `app/`.

## Correções feitas durante a auditoria

| Achado | Correção |
|---|---|
| **`deno check` quebrado** — `jsr:@supabase/supabase-js@2` passou a puxar `npm:@supabase/realtime-js` como tipo, e o CI roda esse comando | `deno.json` com `nodeModulesDir: "auto"`. **Nenhum arquivo de edge function foi tocado**, para não criar divergência entre repo e produção |
| **Lint linta o `dist/`** — 1091 avisos vindos do build commitado escondiam qualquer aviso real | `ignorePatterns: ["dist/**"]` no `.oxlintrc.json` |
| **25 avisos crônicos de `react/only-export-components`** em arquivos que sempre vão misturar (router, store, contexto de acesso) — lint que sempre reclama para de ser sinal | Regra desligada só nesses 3 arquivos, via `overrides`. **Saída do lint agora é zero** |
| **Hex solto em `.tsx`** — `'#7D2AE8'` duas vezes em `folhas.tsx`, contra a regra do próprio sistema | Passou a usar `corCliente[0]` de `ui/tokens.ts` |
| **`<Marca complemento>`** com união `'Design' \| 'Studio'` e nenhum chamador passando o valor — parâmetro morto que convidava a marca a sair escrita de dois jeitos | Prop removida; o componente escreve "ELOI Studio" |
| `ROUTE_MAP` dizia `viewBox 0 0 750.94 177.34` e `.cls-1` branco no wordmark | O arquivo real é `0 0 540.45 348` com `--logo-1`/`--logo-2`. Corrigido |
| `.gitignore` sem `node_modules/` nem `.env` | Ambos adicionados, com comentário por seção |
| `admin-app/node_modules` (70 MB) sobrando no disco após o `git rm` | Removido |

## Renomeação para ELOI Studio

Aplicado em 30 arquivos: títulos das 15 páginas, `manifest.json`,
`app/public/manifest.webmanifest`, `app/index.html`, `package.json`,
componente `<Marca />`, `alt`/`aria-label` de logo, rodapés, template de entrega
de marca, guias do handoff e toda a documentação.

**Não renomeado, de propósito:** tabelas `eloi_*`, edge functions, buckets,
domínio, repositório GitHub, variáveis de ambiente e a pasta local. São
identificadores externos — renomear exige migração coordenada e não traz clareza.

**Não renomeado por integridade:** `entregas-marca/georgia-andrade/` credita
"ELOI Design". É entrega já feita, com PDF e .zip que o código não edita; mudar
só o HTML dessincronizaria a página do material que o cliente baixou.

**Limitação real:** o wordmark desenhado (`assets/eloi-admin/wordmark.svg`) ainda
letra "ELOI Design Studio". São curvas de SVG, não texto — re-letrar é trabalho de
design. Todo o texto ao redor já diz "ELOI Studio".

## Documentação criada

`README.md` · `CLAUDE.md` · `.env.example` · `docs/PROJECT_MAP.md` ·
`docs/ARCHITECTURE.md` · `docs/FEATURE_MAP.md` · `docs/DATA_MODEL.md` ·
`docs/DESIGN_SYSTEM.md` · `docs/FILE_INVENTORY.md` · `docs/DECISIONS.md` ·
`docs/DEVELOPMENT_GUIDE.md` · `docs/CLEANUP_REPORT.md` (este) ·
`docs/historico/README.md`

Atualizados: `docs/ROUTE_MAP.md`, `docs/GLOSSARY.md`, `CHANGELOG.md`,
`app/README.md` e o `CLAUDE.md` da pasta-mãe `eloi-workspace/` (que apontava para
arquivos que mudaram de lugar e agora aponta para a documentação do repositório
em vez de duplicá-la).

## Mantido de propósito

| Item | Por quê | Condição para sair |
|---|---|---|
| ~~`edge-functions/eloi-financeiro.ts`~~ | — | **Saiu em 2026-10-08** (ver abaixo) |
| ~~Tabelas `eloi_caixas`, `eloi_movimentos_financeiros`~~ | — | **Saíram em 2026-10-08** |
| ~~`/gestao/`~~ | Senha do portal passou para a ficha do cliente em `/admin/clientes` | **Saiu em 2026-10-08** |
| ~~`/painel-orcamentos/`~~ | `/admin/orcamentos` faz o ciclo inteiro | **Saiu em 2026-10-08** |
| ~~`/painel-briefings/`~~ | `/admin/briefings` gera, reabre e revoga convite | **Saiu em 2026-10-08** |
| ~~`/painel/`, `/painel-ecommerce/`~~ | `/admin/briefings` lê os briefings | **Saíram em 2026-10-08** |
| ~~`/orcamento-inteligente/`~~ | O link antigo é coberto pelo redirect 301 do `vercel.json`, sem arquivo | **Saiu em 2026-10-08** |
| `assets/eloi-admin/auth.js`, `nav.js` | Só `/marca/` ainda os carrega | `/marca/` migrar para o `/admin` |
| `assets/eloi-admin/orcamento.js` (+ `.test.js`) | `/orcamento/` (view do cliente) ainda calcula com ele | `/orcamento/` passar a usar o porte de `app/src/domain/orcamento.ts` |
| `orcamento-precampanha/` e `/cliente/` | Duas páginas com ~30 linhas de diferença. São propostas já enviadas a cliente | Unificar exigiria mudar URL de link já compartilhado |
| `docs/historico/` | Explica o porquê de meia dúzia de decisões | Nunca |
| `app/src/` por camada | Estrutura clara, testes assumem, nenhum arquivo órfão | Quando houver um 2º produto dentro de `app/` |
| `entregas-marca/georgia-andrade/` | Entrega feita, com PDF e .zip inalteráveis | Nunca |

## Validação executada

| Verificação | Resultado |
|---|---|
| `npm run lint` | **Zero avisos** (era 1091) |
| `npm run typecheck` | Limpo |
| `npm test` | **76 testes, 7 arquivos — todos passam** (era 74) |
| `npm run build` | `✓ built in 168ms`, `dist/` recommitado |
| `npm run edges:check` | 10 funções verificadas — **passa** (estava quebrado) |
| `npm run edges:test` | 9 testes, 0 falhas |
| Painel em build de produção | Console **completamente limpo** |
| 12 rotas a 375 px | **Zero** rolagem horizontal, **zero** alvo de toque < 44 px |
| Rota inexistente | Renderiza "não encontrada" dentro do shell |
| Edge `eloi-financas` `bootstrap` | 200, payload íntegro |
| `/` e `/gestao/` estáticos | Console limpo, todos os assets 200, marca renomeada |
| `periodo.js` após remoção | Nenhuma requisição — confirmado morto |

## O `package.json` na raiz quebrou o deploy (e o conserto)

O primeiro push desta auditoria **falhou nos dois projetos Vercel**. Causa: criar
`package.json` na raiz fez a Vercel detectar projeto Node e tentar
`npm install && npm run build`. A raiz não declara dependência nenhuma e o build
mora em `app/`, então o comando quebrou.

Conserto: `vercel.json` passou a declarar explicitamente o que sempre foi verdade
neste repositório — `framework: null`, sem `installCommand`, sem `buildCommand`,
`outputDirectory: "."`. Antes isso vinha por detecção automática; agora está
escrito, e um arquivo novo na raiz não muda mais o comportamento do deploy.

Verificado depois do conserto: status de deploy `success` nos dois projetos.

## Verificado em produção

| Verificação | Resultado |
|---|---|
| `/admin` | Título e assinatura "ELOI Studio"; painel monta com a sessão |
| Nenhum "ELOI Design" no DOM | Confirmado em `/admin` e em `/` |
| `/admin-app/clientes` | Redireciona para `/admin` (200 no destino) |
| `manifest.webmanifest` | `name: "ELOI Studio"`, `scope: "/admin"` |
| `/` (landing) | Título e `alt` do logo renomeados, assets 200 |
| Console e rede | Limpos — o único 403 foi o desafio de bot da Vercel, disparado pela minha própria sondagem por `curl`, e some na requisição seguinte |

## Não verificado

- **Login com a senha real** — não a tenho. O formulário e o tratamento de erro
  foram exercitados; a checagem da senha em si, não.

## 2026-12-09 — Telas da marca antiga para o cliente

Pedido do dono: o site foi refeito do zero na marca nova; o que é antigo e o cliente vê sai.

| Apagado | Por quê | Conferido antes |
|---|---|---|
| `briefing/`, `briefing-ecommerce/`, `briefing-solarium/`, `briefing-guia-viver-bem/` | Formulários na marca antiga | Só o `/admin` aponta para eles (`briefing-mapas.ts`, link de convite); nenhum import |
| `orcamento/`, `orcamento-precampanha/` | Proposta pública na marca antiga | `/admin/orcamentos` gera o link `/orcamento/?t=`, que agora dá 404 até a página voltar na marca nova |
| `marca/`, `assets/eloi-admin/auth.js`, `nav.js`, `pagenav.js`, `rascunho.js` | Ferramenta de variações e o que só as páginas apagadas carregavam | Nenhuma outra página nem o bundle do `/admin` carrega esses arquivos |
| `entregas-marca/_shared/`, `entregas-marca/georgia-andrade/` | Página estática antiga da entrega da Georgia | A entrega mora no bucket `eloi-entregas` e aparece no `/portal/`; o gerador `entregas-marca/_tools/` fica |
| `em-breve/` | Aviso que saiu do ar com o site novo | Nada aponta para ele |

Ficou: `/admin` (gestão e financeiro) e `briefing-hop/` (trabalho em andamento de outra sessão, fora do git).
