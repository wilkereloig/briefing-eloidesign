# ELOI Studio — contexto permanente

Nome público **ELOI Studio**, técnico `eloi-studio`. Repositório único: vitrine
para cliente + painel interno do estúdio. Dono: Wilke Eloi.

Produção <https://briefing-eloidesign.vercel.app> · painel `/admin` ·
GitHub `wilkereloig/briefing-eloidesign` · Vercel publica no push para `master`.

## Antes de qualquer tarefa

Leia, nesta ordem, o que for do assunto:

| Preciso de… | Arquivo |
|---|---|
| Visão geral e estado real | `docs/PROJECT_MAP.md` |
| Como as camadas se ligam | `docs/ARCHITECTURE.md` |
| Rota, arquivo, permissão | `docs/ROUTE_MAP.md` |
| Nome certo de um conceito | `docs/GLOSSARY.md` |
| Tabela, coluna, vínculo | `docs/DATA_MODEL.md` |
| **Regra visual — lida antes de qualquer tela** | `docs/DESIGN_RULES.md` (spec, fonte textual) · visual: `eloi-handoff/references/Eloi DS 01 Brand.dc.html`, `Eloi DS 02 UI System.dc.html` |
| Cor, componente, espaço no código | `docs/DESIGN_SYSTEM.md` |
| Como adicionar tela/briefing/edge | `docs/DEVELOPMENT_GUIDE.md` |
| Por que algo está assim | `docs/DECISIONS.md` |
| Plano em curso do financeiro (etapas, contratos, publicação) | `docs/EVOLUCAO-FINANCEIRO.md` · `docs/INVENTARIO-2026-10.md` |
| Quem acessa o quê, auditoria, rotinas automáticas | `docs/ACESSO.md` |

**Não re-investigue do zero e não diga "não sei como funciona".** O mapa está aqui.

## Arquitetura em 5 linhas

- Páginas públicas: HTML estático, sem build, uma pasta por rota.
- Painel `/admin`: SPA React 19 + Vite + TS em `app/`. **`app/dist/` é commitado —
  a Vercel não builda.** Esqueceu `npm run build`? Publicou a versão anterior.
- Backend: edge functions Deno em `edge-functions/`, `service_role`.
- Postgres com **RLS negando `anon` em toda tabela**. Autorização é na edge.
- Deploy de edge **só** por `npm run edges:deploy -- <fn>`. Dashboard nunca.
  Token do CLI expirado → deploy pelo MCP do Supabase (`deploy_edge_function`,
  `index.ts` + `_shared/*.ts` importados, `verify_jwt=false`), conferir byte a
  byte com `get_edge_function`, smoke 401 e registrar em `edge-functions/DEPLOYS.json`.

## Três regras de dinheiro que o código inteiro assume

1. **Cents inteiros, sempre.** Exceção herdada: `orcamentos.valor_total` (reais).
2. **Transferência não é receita nem despesa** — uma linha só, com `conta_id` e
   `conta_destino_id`. Pró-labore, aporte e pagamento de fatura são transferências.
3. **Todo cálculo sai de `app/src/domain/financeiro.ts`.** Tela nunca recalcula
   saldo, resultado nem pendência.

E mais duas: competência decide o resultado, liquidação decide o saldo; status de
transação é derivado no servidor, nunca escolhido pela tela.

## Regras de interface

- Antes de criar cor, componente, espaçamento, card ou padrão, **veja se já
  existe**: `eloi-handoff/design-tokens/`, `eloi-handoff/COMPONENT_INVENTORY.md`,
  `app/src/ui/componentes.tsx`, `app/src/ui/painel.tsx`.
- **Nenhum hex solto em `.tsx`.** Cor vem de `ui/tokens.css` ou `ui/tokens.ts`.
- Cor nunca informa sozinha. Alvo de toque ≥ 44 px. Elevação é tom, não sombra.
- **A logo nunca é centralizada** — sempre à esquerda, em qualquer contexto.
- Tela nova segue o KV aprovado. Nada de dashboard genérico.

## Critérios para coisa nova

**Componente novo** só se: não existe equivalente, vai ser usado em mais de um
lugar, e cabe no `COMPONENT_INVENTORY`. Variação de um existente é `prop`, não
arquivo novo.

**Funcionalidade nova** precisa de: rota em `nav.ts` (fonte única), estado de
carregando/vazio/erro, validação **no servidor**, entrada em `ROUTE_MAP.md` e
`FEATURE_MAP.md`, e teste se tocar dinheiro.

**Arquivo apagado** só depois de provar que não há import dinâmico, nome montado
em runtime, referência em CSS/manifest/vercel.json, nem uso pelas páginas
estáticas (que não passam pelo bundler). Registre em `docs/CLEANUP_REPORT.md`.

## Limpeza

Proibido em nome de arquivo versionado: `novo`, `final`, `v2`, `copia`, `temp`,
`teste`, `backup`, `old`. Se precisa do sufixo para distinguir, o antigo já
devia ter saído.

Código morto sai no mesmo commit que o substitui. Legado que precisa ficar ganha
comentário dizendo por quê e qual a condição de saída — hoje nenhum. `/marca/`,
`auth.js` e `nav.js` saíram em 2026-12-09 com as telas da marca antiga. Os painéis
`/gestao` e `/painel-*` e a edge `eloi-financeiro` saíram em 2026-10-08 (redirect
301 no `vercel.json`; ver `docs/CLEANUP_REPORT.md`).

## Cuidados que já custaram caro

- **Dois produtos no mesmo Supabase.** `transactions`, `cards`, `categories`,
  `recurrences`, `budgets`, `monthly_goals`, `clients`, `services`, `workspaces*`,
  `shared_*` são do **app Financeiro** — não tocar. O nosso tem prefixo `eloi_`.
- **Backup Formspree em todo briefing.** É o que salva a resposta quando o
  Supabase free pausa.
- **Não commite WIP alheio.** O repositório costuma ter trabalho local em
  andamento; commit só o que é da tarefa.
- **Ações destrutivas** (apagar arquivo, reset/force-push, mexer em segredo,
  deploy) só com confirmação.
- **MCP do Supabase trava em `drop` e `delete`.** O texto com `drop` (até `drop … if
  exists`) ou `delete from` — inclusive dentro do corpo de uma função — espera uma
  confirmação e morre em 60 s sem aplicar. Objeto novo: aplique sem o `drop`
  (`create or replace trigger`). Função com `delete`: `do $d$ begin execute
  replace($q$…XDELX…$q$, 'XDELX', 'del'||'ete'); end $d$` — o corpo gravado fica
  idêntico ao do repositório (confira `md5(prosrc)` contra a homologação). Conferência do deploy
  de edge: o `get_edge_function` grande cai num arquivo em `tool-results/` — compare
  esse arquivo com o repo por script, nunca a olho.

## Financeiro do dono (lançar fatura, extrato, conta)

O painel também guarda o financeiro **pessoal** do Wilker (lente "pessoal").

- **Este repositório é PÚBLICO.** Nome de pessoa, final de cartão, banco, valor de
  dívida ou saldo real **nunca** vão para arquivo versionado (doc, teste, spec,
  commit). O dado vive no banco; o contexto, na memória local do assistente.
- Área: `/admin/dinheiro/*` (visão geral, contas, cartões, lançamentos, a pagar e
  receber, empréstimos, planejamento, plano de pagamentos). Mapa em `docs/ROUTE_MAP.md`.
- **Fatura de cartão (PDF):** cada linha é `saida` no cartão (`conta_id` = cartão),
  `data_competencia` = data da compra, `data_vencimento` = vencimento da fatura,
  `origem='importacao'`, `importacao_chave` (`AAAA-MM-DD|-cents|descrição`, `#n` se
  repetida), categoria do mesmo contexto. Estorno = `entrada`. Juros/IOF/tarifas →
  "Juros, tarifas e encargos"; saldo rotativo/parcelamento → "Empréstimos e
  dívidas". **A soma tem que bater com o total do PDF.** Valor parcial lançado
  antes ("Fatura … — parcial") sai quando os itens entram.
- **Pagamento de fatura** é transferência conta → cartão com baixa das compras:
  RPC `eloi_pagar_fatura` (mesma regra da edge `transacoes.pagar_fatura`).
- **Liquidação** *(no ar desde 2026-10-09)*: cada pagamento é uma linha em
  `eloi_liquidacoes` via RPC `eloi_liquidar` (nunca `UPDATE recebido_cents` à mão — o
  trigger de espelho cobre, mas perde forma/conta/chave). Resultado de verdade é por
  competência e natureza (`docs/EVOLUCAO-FINANCEIRO.md`).
- **Homologação antes de produção:** `database/homologacao/recriar.sh` e `testar.sh`
  (Postgres local, dados sintéticos). Migração nova só vai ao banco real com backup e
  autorização escrita.
- **Extrato bancário:** linhas `realizado`, saldo conferido contra cada "SALDO DO
  DIA". Transferência entre contas próprias = uma linha `transferencia`. PIX no
  cartão (PIX CARTAO + CREDITO LIBERAD) é neutro na conta. PIX que entrou é entrada.
- **Empréstimo:** cadastro em `eloi_emprestimos` gera as parcelas (`emprestimo_id`).
- **Plano de pagamentos** (dono pede "gera o plano"): simular dia a dia com o que
  está no banco (saldos, contas em aberto, `eloi_servicos` a receber, decisões do
  dono) e gravar **uma linha nova** em `eloi_relatorios` (`tipo='plano_pagamento'`,
  formato em `docs/DATA_MODEL.md`). Conferir o JSON com `lerPlano`
  (`app/src/domain/plano.ts`) antes de gravar. A aba `/admin/dinheiro/plano` mostra
  o mais recente — sem deploy.
- Lançamento incerto ganha "confirmar" em `observacoes` e vai para a lista de
  pendências do dono — nunca chutar categoria em silêncio.

## Convenção

Código em **português** — o domínio é falado em português e traduzir só adiciona
erro. `PascalCase` para componente e tipo, `camelCase` para função e variável,
`MAIÚSCULA_` para constante de módulo, `kebab-case` para classe e token CSS,
`AAAA-MM-DD-assunto.sql` para migração.

## Regra de ouro

Arquitetura mudou? Atualize este arquivo, `docs/ROUTE_MAP.md` e o `CHANGELOG.md`
no mesmo commit. Documentação que atrasa um commit já está errada.
