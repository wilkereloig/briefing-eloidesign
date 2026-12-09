# Modelo de Dados — ELOI Studio

Projeto Supabase `hisechdcsmekbjctiijl`, schema `public`.
Vocabulário do domínio em [GLOSSARY.md](GLOSSARY.md). Migrações em
`database/migrations/`, em ordem cronológica.

Atualizado: 2026-08-05.

---

## ⚠️ Duas aplicações no mesmo projeto Supabase

O projeto hospeda **também** o app Financeiro, que é outro produto. As tabelas
abaixo **não são deste repositório** e não devem ser lidas, escritas nem alteradas:

`transactions` · `cards` · `categories` · `category_rules` · `recurrences` ·
`budgets` · `monthly_goals` · `clients` · `services` · `invites` ·
`workspaces` · `workspace_members` · `shared_expenses` · `shared_participants` ·
`shared_charges` · `push_subscriptions` · `app_secrets`

As edge functions `recurrences`, `reminders` e `categorize` também são daquele
produto. Foi decisão explícita **não reusar** nada disso — o que é do ELOI Studio
tem prefixo `eloi_` (mais as tabelas herdadas listadas em §3).

---

## 1. Núcleo financeiro

Criado em `2026-08-04-gestao-eloi-financeiro.sql`. Pessoal e empresa convivem nas
mesmas tabelas, separados pela coluna `contexto` (`pessoal` | `empresa`).

### `eloi_contas`
Onde dinheiro fica: corrente, digital, poupança, dinheiro, **cartão de crédito**,
investimento, reserva, outro.
- `saldo_inicial_cents`, `limite_cents`, `dia_fechamento`, `dia_vencimento`, `cor`, `ativa`
- Cartão sem `dia_fechamento`/`dia_vencimento` é barrado por constraint: sem ciclo não existe fatura.
- Cartão **não entra no saldo disponível** — fatura é dívida, não caixa.
- Não se exclui conta: a FK de `eloi_transacoes` é `RESTRICT`. Desative.
- *(2026-10-09, migração de liquidações — aplicar com autorização)* `saldo_inicial_em`
  (data de referência), `arquivada_em`. Conta com lançamentos **não muda de tipo nem
  de contexto** (trigger `trg_eloi_conta_guarda_estrutura`); saldo inicial só muda com
  motivo, gravado em `eloi_auditoria`. Arquivada com saldo ou dívida **continua nos
  totais** (`pesaNosTotais` no domínio; `eloi_saldos_contas` inclui todas).

### `eloi_categorias`
Árvore rasa (`pai_id` → ela mesma, `SET NULL`). 36 linhas de seed. Tem `contexto`.
*(2026-10-09)* `natureza` (`operacional` · `financeira` · `divida` · `patrimonial`) e
`natureza_definida_por` (`regra_nome_padrao` · `dono` · nulo). Só `operacional` entra no
resultado. A migração classifica só as seis categorias-padrão cujo nome declara a
natureza; o resto fica operacional e aparece em `eloi_revisao_natureza`.

### `eloi_transacoes`
**Toda** movimentação: receita, despesa, transferência, parcela e compra no cartão
são linhas desta tabela. O que muda é `tipo`/`contexto`/vínculo, nunca a estrutura.

| Coluna | Significado |
|---|---|
| `valor_cents` | o combinado |
| `recebido_cents` | o que efetivamente andou — pagamento parcial é normal |
| `data_competencia` | a que mês o valor pertence → usada no **resultado** |
| `data_vencimento` | quando é devido |
| `data_liquidacao` | quando o dinheiro andou → usada no **saldo** |
| `status` | derivado no servidor, nunca escolhido pela tela |
| `conta_id` / `conta_destino_id` | origem / destino (destino só em transferência) |
| `grupo_id` | liga parcelas irmãs |
| `recorrencia_id` | de que molde a linha nasceu |
| `origem` | `manual` · `recorrencia` · `parcelamento` · `importacao` · `ajuste` — de onde a linha veio |
| `emprestimo_id` | parcela de empréstimo (`eloi_emprestimos`, sem `ON DELETE`) — também ganha `grupo_id` = id do empréstimo |
| `importacao_chave` | `data\|valor\|descrição normalizada`; único por conta (índice parcial) → reimportar não duplica. Linha idêntica repetida no mesmo arquivo ganha sufixo `#2`, `#3` (duas compras iguais no mesmo dia são duas linhas) |

**Cartão:** compra entra na conta do cartão com competência = data da compra e
vencimento = vencimento da fatura do ciclo. Pagar fatura (`transacoes.pagar_fatura`
→ RPC `eloi_pagar_fatura`, migração `2026-10-08-pagar-fatura.sql`) grava, numa
transação só, a transferência conta→cartão **e** a baixa das compras abertas
(mais antiga primeiro; estorno em aberto soma ao valor). Sem a baixa, a compra
nunca entra no resultado e a fatura não zera.

Enum `eloi_status_mov`: `previsto` · `pendente` · `parcial` · `realizado` ·
`vencido` · **`cancelado`** (masculino — escrever `cancelada` no TypeScript fez
o estorno não estornar).

**Invariante:** liquidado + em aberto sempre fecha em `valor_cents`.

*(2026-10-09)* `ocorrencia` (data prevista pela recorrência; única com
`recorrencia_id` — `eloi_transacoes_recorrencia_ocorrencia`). Reagendar mexe no
vencimento, não na ocorrência.

### `eloi_liquidacoes` *(2026-10-09)*
Cada pagamento/recebimento de uma transação: `valor_cents` (negativo = reversão,
`reverte_id`), `data`, `conta_id`, `forma_pagamento`, `origem` (`manual` · `fatura` ·
`importacao` · `recorrencia` · `ajuste` · `legado` · `espelho` · `reversao`),
`chave_idempotencia` (única), `precisao` (`exata` · `legado_acumulado` · `espelho`),
`autor`, `criado_em`, `pagamento_id` *(etapa 5)* — na baixa de compra de cartão, a
transferência (pagamento de fatura) que a quitou; é o que permite estornar um pagamento.
- **Invariante:** `soma(liquidações da transação) = eloi_transacoes.recebido_cents`.
  `recebido_cents`, `data_liquidacao` e `status` viram **projeção de compatibilidade**.
- Backfill: uma linha `legado_acumulado` por transação com recebido > 0 (o valor
  acumulado na data da última liquidação). Pagamentos intermediários que nunca foram
  guardados não são inventados.
- Trigger `trg_eloi_transacao_espelha_liquidacao`: qualquer caminho que ainda grave
  `recebido_cents` direto ganha a liquidação equivalente (`precisao=espelho`).
- Escrita só por RPC (`eloi_liquidar`, `eloi_reverter_liquidacao`, `eloi_pagar_fatura`).

### `eloi_importacoes` *(etapa 5)*
Um lote por arquivo de extrato: `conta_id`, `contexto`, `arquivo`, `formato` (`csv` ·
`ofx` · `outro`), `linhas_recebidas`, `importadas`, `ignoradas`, `criada_em`,
`revertida_em`, `revertida_motivo`, `revertidas`. `eloi_transacoes.importacao_id`
aponta o lote (`on delete set null`). Linhas importadas antes desta tabela não têm lote.
Desfazer (`eloi_reverter_importacao`) apaga as linhas do lote com cópia inteira em
`eloi_auditoria`; recusado se alguma linha tem pagamento vigente que não veio da
importação, nota fiscal, arquivo ou conferência ligada.

### `eloi_auditoria` *(2026-10-09)*
Trilha imutável: `acao`, `tabela`, `registro_id`, `antes`, `depois`, `motivo`, `autor`.
Grava liquidação, reversão, pagamento de fatura, empréstimo, conferência, remoção de
lançamento e mudança estrutural de conta.

### RPCs do núcleo *(2026-10-09; só `service_role`)*
| Função | O que garante |
|---|---|
| `eloi_liquidar(p)` | trava a linha, valida excesso, grava liquidação + projeção, idempotente por `chave` |
| `eloi_reverter_liquidacao(id, motivo)` | grava a negativa, recalcula; não apaga |
| `eloi_pagar_fatura(transf, baixas)` *(v3)* | transferência + baixas + liquidações com `pagamento_id`; trava otimista; idempotente por `chave` |
| `eloi_estornar_pagamento_fatura(id, motivo)` | reverte as baixas daquele pagamento (compras voltam a dever), cancela a transferência; só pagamento com rastro |
| `eloi_importar(lote, linhas)` | lote + linhas + liquidações numa transação; chave repetida pulada |
| `eloi_reverter_importacao(id, motivo)` | desfaz o lote inteiro, com trilha; recusa se algo já foi pago/ligado |
| `eloi_reprojetar_transacao(id)` | recalcula recebido/data/status a partir das liquidações |
| `eloi_criar_emprestimo(e, parcelas)` | cadastro e parcelas juntos |
| `eloi_registrar_conferencia(p)` | conferência e ajuste juntos; ajuste exige justificativa |
| `eloi_gerar_recorrencias(dias, hoje)` | único por ocorrência, trava consultiva, erro em `ultimo_erro` |
| `eloi_atualizar_vencidos(hoje)` · `eloi_rotina_diaria()` | situação pela data, sem edição manual (pg_cron) |
| `eloi_saldos_contas(ate)` | saldo oficial por conta sobre o histórico inteiro |
| `eloi_caixa_realizado` · `eloi_resultado_competencia` · `eloi_obrigacoes_abertas` | as perspectivas financeiras (ver `docs/EVOLUCAO-FINANCEIRO.md`) |

### `eloi_tarefas`
Tarefa manual do dono: `titulo`, `prazo`, `status` (aberta · em_andamento ·
concluida · cancelada), `prioridade` (baixa · normal · alta), `cliente_id` /
`sub_cliente_id` / `servico_id` opcionais (`SET NULL`), `concluida_em` (servidor
marca ao concluir). Pendência automática **não** entra aqui — é derivada.

### `eloi_conferencias`
Fotografia "saldo do painel × saldo do extrato" numa data, por conta.
Histórico, não correção: `diferenca_cents` fica gravada. Se o dono pediu
ajuste, `ajuste_transacao_id` aponta a transação criada com `origem=ajuste`.
Nunca se edita lançamento para bater saldo.

### `eloi_recorrencias`
Molde que gera transações. Materializado ao abrir o painel, **idempotente por
vencimento**. Pausar ou encerrar não apaga o que já foi gerado.
*(2026-10-09)* Gerada no banco (`eloi_gerar_recorrencias`), única por
`(recorrencia_id, ocorrencia)`, pela rotina diária do pg_cron e uma vez por sessão do
painel. Exige `conta_id`. Mensal em diante respeita `dia_cobranca` (31 volta a 31
depois de fevereiro). Falha fica em `ultimo_erro`. Retomar uma pausada não cobra o
período pausado.

### `eloi_notas_fiscais` *(42 linhas após o backfill de 2026-09-03)*
**Fonte única da nota fiscal** (D-22). `chave_acesso` (2026-10-14, única): chave de 50 dígitos da NFS-e, pra conferir no portal nacional. Ligada a Cliente e Transação
(`SET NULL`). Serviços apontam pra ela por `eloi_servicos.nota_fiscal_id` —
1 nota : N serviços. `servico_id` aqui é legado 1:1, sempre nulo; sai quando
nenhuma edge ler. `numero` é único por emissor (índice parcial); mudar o
número propaga pro espelho `nf_numero` dos serviços
(`trg_eloi_nota_propaga_numero`). Status `emitida`/`enviada` **exige
número**, validado no servidor.

### `eloi_emprestimos`
Contrato de empréstimo (migração `2026-10-08-emprestimos.sql`). `nome`,
`instituicao`, `contexto`, `conta_id` (conta que debita), `categoria_id`,
`valor_recebido_cents` (0 = não informado → sem juros), `parcelas_total`,
`valor_parcela_cents`, `primeiro_vencimento` (da parcela 1, mesmo já paga),
`parcelas_pagas_antes`, `ativo`, `observacoes`.
- Cadastrar (`emprestimos.upsert` sem id) gera **só as parcelas que faltam** como
  `eloi_transacoes` (`origem=parcelamento`, `emprestimo_id`, `grupo_id`); as pagas
  antes de entrar no sistema contam só no número.
- Editar muda nome, instituição, conta, categoria, valor recebido, observações e
  `ativo`. Os campos **estruturais** (parcelas, valor, 1º vencimento, pagas antes,
  contexto) não mudam — a edge devolve 409; encerre e cadastre outro.
- Encerrar (`emprestimos.encerrar`) = `ativo=false`; não apaga nem mexe nas parcelas.
- Pago, falta (saldo devedor), juros, próxima parcela e quitação saem de
  `resumoEmprestimo` (`domain/financeiro.ts`); o saldo devedor dos ativos entra no
  `patrimonioLiquido`.

### `eloi_relatorios` *(2026-10-09)*
Relatório gerado **sob pedido** (migração `2026-10-09-relatorios-plano.sql`). Hoje só
`tipo='plano_pagamento'`. `contexto`, `titulo`, `dados` (jsonb, objeto), `gerado_em`.
- É **retrato**, não cálculo ao vivo: o plano carrega decisões (pagar só o mínimo,
  adiar uma conta, de onde sai cada pagamento) que não existem nos lançamentos.
- Quem grava é o assistente, direto no banco, quando o dono pede "gera o plano". Nada
  edita nem apaga pelo painel; plano novo é linha nova, a tela lê a mais recente
  (`planos.list`, índice `tipo, contexto, gerado_em desc`).
- Formato de `dados` (cents inteiros): `de`, `ate`, `limite_cheque_cents`,
  `taxa_cheque_mensal`, `premissas[]`, `decisoes[]` (`titulo`, `texto`, `prazo`,
  `urgente`), `dias[]` (`data`, `caixa_cents`, `cheque_cents` — fim do dia) e
  `eventos[]` (`data`, `descricao`, `nota`, `tipo` paga|recebe|decisao, `valor_cents`,
  `caixa_cents`, `cheque_cents`, `quita_cheque_cents`). Saída: conta + cheque = valor;
  entrada: conta + devolução do cheque = valor. Conferido por `lerPlano`
  (`domain/plano.ts`) — fora do formato, a tela recusa o retrato inteiro.

### `eloi_metas`
Meta e orçamento de gasto na mesma tabela, discriminados por `especie`.
Desativar preserva o histórico do planejado.

### `eloi_arquivos`
Acervo. Vínculo opcional a cliente, serviço, transação e nota — todos `CASCADE`,
porque um arquivo que documenta algo apagado não documenta mais nada.

---

## 2. Clientes, projetos e propostas

### `eloi_clientes` *(2 linhas)*
Dono de projetos, do acesso ao portal e de sub-clientes.
`portal_senha_hash` (PBKDF2), `marca_slug`, `marca_publicada`, `cor`, `projeto_link` (link da apresentação `ver.html?p=`, botão "Ver meu projeto" no portal).
`documento` / `razao_social` (2026-10-14): CNPJ/CPF e nome com que o cliente é faturado
(tomador da NFS-e); só no banco.
`arquivado_em` (2026-09-03): nulo = ativo. Arquivar tira da carteira sem
apagar nada — é o caminho para cliente com histórico, já que a FK de
`eloi_servicos` é `RESTRICT` (D-23).

### `eloi_sub_clientes` *(8 linhas após o backfill de 2026-09-03)*
Marca/operação atendida por intermédio de um cliente (VIBRA/ASUS/MRV dentro
de F2 EXPERIENCE). `cliente_id` `RESTRICT`; único por `(cliente_id,
lower(nome))`. **Não é cliente próprio** — não tem portal, senha nem
orçamento; o contratante continua sendo o cliente (D-18, D-20). Trabalho
direto pro cliente = serviço sem `sub_cliente_id`.

### `eloi_contatos` *(vazia — criada em 2026-09-03)*
Pessoas de contato do cliente, e opcionalmente de uma marca
(`sub_cliente_id`, `SET NULL`). `cliente_id` é `CASCADE`: agenda de cliente
apagado não serve pra nada. **Um principal por cliente**, garantido por índice
único parcial (`where principal`); a edge rebaixa o anterior antes de gravar.
Agenda, não CRM — sem funil, sem histórico de interação.
O campo legado `eloi_clientes.contato` continua existindo até `/gestao` sair.

### `eloi_servicos` *(59 linhas)*
Trabalho contratado. `cliente_id` é `RESTRICT` — cliente com serviço não some.
`orcamento_id` liga à proposta, **no máximo 1:1**, garantido por índice único parcial.
`sub_cliente_id` → `eloi_sub_clientes` (`RESTRICT`). A coluna texto
`sub_cliente` é **espelho** mantido por `trg_eloi_servico_espelhos` (texto
legado sem id tenta se adotar pelo nome; id que não pertence ao `cliente_id`
é rejeitado). Sai junto com `/gestao`.
`nota_fiscal_id` → `eloi_notas_fiscais` (`SET NULL`), **1 nota : N serviços**
(D-22). `nf_numero` é espelho de `numero` pelo mesmo trigger; sem nota
vinculada aceita texto legado até `FolhaServico` perder o campo.
`dispensa_nf` (bool, default false, 2026-10-28): serviço que o dono não vai faturar; fora do alerta "sem nota".
`nf_arquivo_url` está sempre nulo — PDF vive em `eloi_notas_fiscais.arquivo_path`.
`prazo` (date, nulo = sem prazo) é a entrega combinada. "Atrasado" = `prazo < hoje`
e não concluída — derivado, nunca gravado. `data_competencia` é outra coisa: a
que mês o valor pertence.
`data_vencimento` (date, 2026-10-08) é quando o cliente paga. Nulo = vence na
`data_competencia` (regra anterior). "Pagamento atrasado" = não pago e
`coalesce(data_vencimento, data_competencia) < hoje` — derivado em
`domain/decisoes.ts`. **Nunca grave data de pagamento em `data_competencia`**:
ela move a receita de mês em Projetos, Notas e Relatórios. Parcela de serviço
= uma linha por parcela, `(1/2)`/`(2/2)` na descrição, mesma nota fiscal.

`valor_sugerido_cents` / `valor_sugerido_em` / `valor_sugerido_observacao`: o
cliente propõe valor (e observação opcional) pelo portal, aba Pendências
(`portal-cliente.ts`, `servicos.sugerir_valor`) — pra serviço sem valor **ou**
pra corrigir um já definido. Nunca grava em `valor_cents` direto; só
`servicos.aprovar_valor_sugerido` (admin) copia a sugestão pro valor oficial e
limpa os três campos. `servicos.rejeitar_valor_sugerido` só limpa.

### `orcamentos`
Proposta. `share_token` dá o link view-only do cliente.
⚠️ **`valor_total` é `numeric` em reais** — o único campo monetário fora da
convenção de cents em todo o sistema. Precisa de `centsDeReais()` para exibir ou comparar.

Dois gatilhos sustentam o vínculo:
- `trg_eloi_orcamento_aprovado` — aprovar cria o serviço automaticamente, idempotente.
- `trg_eloi_orcamento_guard` — bloqueia enviar/aprovar sem `cliente_id`.

Orçamento aprovado com serviço fica travado para título/valor/cliente: edite o serviço.

### `catalogo_servicos`
Itens reutilizáveis do calculador de orçamento.

---

## 3. Briefings

| Tabela | O que guarda |
|---|---|
| `briefing_links` | Convite com token + a resposta (`raw` JSON). É o caminho atual. |
| `briefings` | Briefings de identidade visual enviados **sem** token (legado) |
| `ecommerce_briefings` | Briefings de e-commerce enviados **sem** token (legado) |

As duas legadas ganharam `cliente_id` em `2026-07-30-briefings-legado-cliente-id.sql`
para poderem ser adotadas por um cliente depois do fato.

---

## 4. Sessões e segurança

| Tabela | Para quê |
|---|---|
| `admin_sessions` | Sessão do admin, 12 h deslizante, teto absoluto 30 dias (`_shared/auth.ts`) |
| `admin_login_ip_attempts` | Throttle por IP no login admin; 5 por IP / 15 min |
| `admin_login_seguranca` | **Obsoleta (2026-08-07)** — contador global, ninguém lê mais |
| `portal_sessions` | Sessão do cliente no portal (`CASCADE` do cliente); mesma regra de validade da admin |
| `portal_login_ip_attempts` | Throttle por IP no portal; 20 por IP / 15 min |
| `briefing_submit_ip_attempts` | Throttle por IP no envio público de briefing; 10 por IP / 15 min (2026-09-03) |

IP de throttle vem sempre de `edge-functions/_shared/ip.ts` — último elemento
de `X-Forwarded-For`, o que a borda escreveu.

Faxina é oportunista, sem cron: a cada login bem-sucedido a edge apaga
sessões mortas da própria tabela e tentativas com mais de 24 h. Sessão
inválida encontrada em qualquer chamada também é apagada na hora.

**RLS está ligado em toda tabela e não há policy para `anon`.** Só a edge function,
com `service_role`, lê e escreve. Ver [ARCHITECTURE.md](ARCHITECTURE.md).

---

## 5. Legado

| Tabela | Nota |
|---|---|
| `eloi_materiais` | Metadados de entrega; lido por `/portal` e `/admin/entregas` |

`eloi_caixas` e `eloi_movimentos_financeiros` (modelo do antigo `/gestao`, 0
linhas) e a edge `eloi-financeiro` foram **removidas em 2026-10-08** — ver
`CLEANUP_REPORT.md`.

---

## 6. Storage

| Bucket | Conteúdo | Acesso |
|---|---|---|
| `eloi-notas` | PDFs de nota fiscal e arquivos do acervo | Privado, URL assinada |
| `eloi-entregas` | Entregas de marca, `<cliente_id>/marca/...` | Privado, URL assinada |

---

## 7. Matriz de relacionamentos

Vínculos reais, como estão no banco hoje:

```
Cliente (eloi_clientes)
├── Sub-clientes ....... eloi_sub_clientes.cliente_id      RESTRICT
├── Contatos ........... eloi_contatos.cliente_id          CASCADE
├── Orçamentos ......... orcamentos.cliente_id
├── Serviços ........... eloi_servicos.cliente_id          RESTRICT
│     ├── Sub-cliente .. eloi_servicos.sub_cliente_id      RESTRICT (mesmo cliente, checado por trigger)
│     └── Nota fiscal .. eloi_servicos.nota_fiscal_id      SET NULL (1 nota : N serviços)
├── Transações ......... eloi_transacoes.cliente_id        SET NULL
├── Notas fiscais ...... eloi_notas_fiscais.cliente_id     SET NULL
├── Arquivos ........... eloi_arquivos.cliente_id          CASCADE
├── Materiais .......... eloi_materiais.cliente_id
├── Briefings .......... briefing_links / briefings / ecommerce_briefings
└── Sessão do portal ... portal_sessions.cliente_id        CASCADE

Projeto  =  1 orcamentos  +  0..1 eloi_servicos  (por orcamento_id, único)
├── Cliente ............ obrigatório dos dois lados
├── Transações ......... eloi_transacoes.servico_id        SET NULL
├── Nota fiscal ........ eloi_notas_fiscais.servico_id     SET NULL
├── Arquivos ........... eloi_arquivos.servico_id          CASCADE
└── Materiais .......... eloi_materiais.servico_id

Conta (eloi_contas)
├── Transações ......... conta_id / conta_destino_id       RESTRICT
├── Recorrências ....... eloi_recorrencias.conta_id        SET NULL
├── Empréstimos ........ eloi_emprestimos.conta_id
└── Metas .............. eloi_metas.conta_id               CASCADE

Transação (eloi_transacoes)
├── Categoria .......... categoria_id                      SET NULL
├── Recorrência ........ recorrencia_id                    SET NULL
├── Empréstimo ......... emprestimo_id
├── Parcelas irmãs ..... grupo_id (sem FK — é agrupamento)
├── Nota fiscal ........ eloi_notas_fiscais.transacao_id   SET NULL
└── Arquivos ........... eloi_arquivos.transacao_id        CASCADE
```

**Vínculos que não existem** (e a decisão sobre cada um):
- Cliente → cliente-filho (`parent_id`): descartado. Sub-cliente é entidade própria (`eloi_sub_clientes`), não um cliente com pai — não tem portal nem orçamento (D-18).
- Projeto → etapas com pagamento por etapa: precisaria de tabela nova. Não planejado.
- `grupo_id` sem FK: proposital — parcelas se referenciam entre si, não a um pai.

---

## 8. Regras que o código inteiro assume

1. Dinheiro é sempre inteiro em cents. Exceção única: `orcamentos.valor_total`.
2. Transferência é **uma linha só**, neutra no resultado.
3. Status de transação é derivado no servidor.
4. Todo cálculo sai de `app/src/domain/financeiro.ts`.
5. RLS nega `anon`; autorização acontece na edge function.

## 9. Riscos e cuidados

- **Não exclua tabela ou coluna só porque não aparece no front.** `eloi_materiais`
  é lida pelo portal do cliente; `catalogo_servicos` é lida pelo painel de orçamentos.
- Alterar `orcamentos.valor_total` para cents seria correto, mas exige migração
  de dado + mudança em `orcamentos.ts`, `/painel-orcamentos`, `/orcamento` e
  `centsDeReais()`. Não fazer pela metade.
- As tabelas do núcleo financeiro estão **vazias**: qualquer constraint nova ainda
  é barata de aplicar. Depois do primeiro lançamento, não é mais.
