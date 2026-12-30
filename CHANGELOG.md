# Changelog — ELOI Studio

Só o que muda comportamento, dado ou interface do produto. Ordem: mais recente primeiro.

## 2026-12-30 — Tela de espera: Eloi à mesa

- Cena nova: ele sentado à mesa na praia, embaixo do guarda-sol, no notebook, com mouse e água de coco. A tela do notebook fica virada para ele; os quatro lugares continuam trocando atrás.
- Movimento por código (`ele.js` e `ele-corpo.js`, desenho em `img/ele-mesa.svg`): digita, usa o mouse, olha e pisca. Quem pede menos movimento no aparelho vê a cena parada.
- Imagem de compartilhamento com a cena nova (`og-espera.png`).
- Desenho aprimorado: mãos refeitas, notebook girado com o teclado à vista, coco com o corte a facão, sombra sob os objetos e mais espaço entre a logo e o título.

## 2026-12-29 — Tela de espera

- A página inicial virou tela de espera ("A maré está enchendo"): a abertura com os quatro lugares, a maré que sobe e desce, WhatsApp, Instagram e os oito serviços em uma linha cada.
- Projetos, serviços e páginas de clientes levam para ela por desvio temporário (`vercel.json`); área do cliente, briefing e manual de marca seguem no ar, sem os links para o que saiu.
- Imagem de compartilhamento nova (`og-espera.png`).
- Área do cliente, WhatsApp e Instagram numa barra fixa no pé da tela, no celular e no computador (saíram os botões da cena e o menu do topo).
- Praia refeita em camadas: mar, areia e ele em pé na areia, com a onda que vem do horizonte, corre pela areia e volta, sempre atrás dele. Corrige a caixa de areia que aparecia por cima da espuma.
- Seta de descer do computador: não some mais no meio do ciclo (a onda e a seta usavam animações de mesmo nome). A praia passou para `mare.css`.

## 2026-12-29 — Marca na abertura, placa de praia e contato em conversa

- Abertura: "Oi, eu sou o" com a logo no lugar do nome; ela sai do topo e volta para lá ao rolar. No Início do celular o topo acompanha a página.
- O nome no site é Eloi, também nas mensagens prontas do WhatsApp.
- "O que eu faço": placa de praia, uma tábua por serviço (`img/placas.svg`).
- Contato: a pessoa escolhe, a resposta aparece no balão e a mensagem já fica escrita no botão. Os finais de página usam o mesmo botão.
- Corrigido: "Os dois lados" da Cazzabela saía espremido no celular (regra `.cenas` de Serviços valia para todas as páginas).

## 2026-12-29 — Abertura: quatro lugares do RN

- O cenário desceu até a base da tela.
- O sol nasce, atravessa o céu e se põe; a cada volta o lugar troca: Morro do Careca, Forte dos Reis Magos, Ponte Newton Navarro e Pipa.
- Mar em camadas, jangada, gaivotas batendo asa e o golfinho em Pipa.

## 2026-12-29 — Site novo, do zero

- Todas as páginas refeitas com o desenho em marcador e o tema da praia; navegação guiada no computador e no celular.
- Projetos: uma seção no Início e uma página para cada (`/sweet-coffee-week.html`, `/cazzabela.html`, `/guia-viver-bem.html`). `projetos.html` e `projeto.html` redirecionam.
- Serviços: uma cena animada por serviço.
- `/marca/`: a marca do ELOI com logo, cores, letra e arquivos para baixar. O manual segue em `/manual-eloi/`.
- `/briefing/`: 8 perguntas, uma por vez; guarda no aparelho até enviar.
- `/portal/`: andamento do projeto, logo, cores, letra e arquivos em telas. `?ver=minha` abre um exemplo com a marca do ELOI.
- Saíram as páginas, os scripts e as imagens do site anterior que nenhuma página usa.

## 2026-12-10 — Site refeito: cases com telas reais

- Início, Projetos e página de case refeitos: cada case mostra o pedido do cliente, as etapas e telas reais das funções do site no ar (`img/casos/`), com aparelhos recortados (`img/aparelhos/`) e movimento ao rolar.
- Portal: login com o bloco "Aqui dentro".

## 2026-12-10 — Manual de marca público

- `manual-eloi/index.html`: manual da marca publicado em /marca (redirect em `vercel.json`), com índice, downloads (logo SVG e apresentação em PDF), cores que copiam o código, prévia de compartilhamento e contato pelo WhatsApp.
- `manual-eloi/marca.css`: `.bt-lk` com altura mínima de 44 px (toque no celular).

## 2026-12-09 — Imagem de compartilhamento

- `og.png` (1200×630, logo eloi + sol) e tags `og:`/`twitter:` em todas as páginas do site, para a prévia no WhatsApp e redes.

## 2026-12-09 — Portal: PNG com fundo e prévia do manual

- `portal/index.html`: escolha de fundo na logo e botão "PNG com fundo" (gerado no navegador); seção Manual com prévia do PDF, "Ver manual" e "Baixar PDF".

## 2026-12-09 — Favicon da marca e salvar acesso

- Favicon novo: sol laranja sobre ultramar (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`), ligado em todas as páginas.
- `/portal/`: campos de login e senha com `name` e `autocomplete` para o navegador oferecer salvar o acesso.

## 2026-12-09 — Gestão separada do site

- O painel `/admin`, as edge functions, o banco (`database/`) e os documentos do
  financeiro saíram deste repositório para o repositório **privado** da gestão
  (`eloi/gestao/`, endereço gestao.eloidesign.com.br). Aqui fica só o site público.
- `vercel.json`: `/admin*` e os redirects antigos (`/painel*`, `/gestao`,
  `/orcamento-inteligente`) apontam para gestao.eloidesign.com.br.

## 2026-12-09 — Página de marca do cliente mais curta

- `portal/index.html`: logo num quadro só (escolhe versão e cor; baixa PNG transparente e SVG), botão copiar em cada cor, fontes enxutas.
- `me` e `marca.manifest` em paralelo depois do login (~1,5 s a menos).

## 2026-12-09 — Área do cliente com login e senha

- Portal pede **login e senha**; o login acha o cliente e o prefixo da senha tem que bater (`portal-cliente`, action `login`).
- Coluna `eloi_clientes.portal_login` (única, sem diferenciar maiúsculas) — `database/migrations/2026-12-09-portal-login.sql`.
- Painel: campo Login na ficha do cliente (edge `eloi-gestao`, action `clientes.definir_login_portal`).
- Sai a entrada pela marca via link (`/portal/?m=`, `portal/marcas/`).

## 2026-12-09 — Página de marca na marca do cliente

- `/portal/`: cliente com marca publicada vê a página vestida com a marca dele (cores e fontes do manifest), em vez do visual ELOI.
- Login na marca do cliente por `/portal/?m=<slug>` (tema público em `portal/marcas/<slug>.json` + `.svg`); o aparelho lembra a marca depois do primeiro login.
- Fontes Adobe das marcas de cliente: `FONTES_MARCA` em `projetos-cliente.js`.
- Contato com cliente no portal: WhatsApp, não e-mail.

## 2026-12-09 — Área do cliente refeita na marca nova

- `/portal/` refeito do zero com o kit `manual-eloi/`. Depois da senha: "Olá, <cliente>" e,
  conforme o cliente, a marca para baixar (zip, apresentação em PDF, cada versão da logo em
  cada cor, paleta e fontes) ou o projeto em andamento (o que foi feito e links dos
  protótipos). Notas fiscais, orçamentos e briefings saíram do portal.
- Dados dos projetos em andamento em `projetos-cliente.js`, usado pelo portal e por `ver.html`.
- Edge `portal-cliente`: `marca.manifest` também assina a apresentação em PDF.
- Telas da marca antiga apagadas: briefings, orçamentos, `/marca/`, página estática da
  entrega da Georgia e `/em-breve/` (lista em `docs/CLEANUP_REPORT.md`).

## 2026-12-09 — Área do cliente no site e "Ver meu projeto"

- Menu do site ganha "Área do cliente" (no celular, "Cliente"), que abre `/portal/`.
- `eloi_clientes.projeto_link` (migração `cliente-projeto-link.sql`): o portal mostra
  "Ver meu projeto" quando o link é do eloidesign.com.br. Cazzabela, Santa Beatriz e HOP
  cadastrados com senha de portal.
- Bucket privado `eloi-entregas` recriado no projeto novo e a entrega da Georgia Andrade
  subida de novo (107 arquivos).

## 2026-12-09 — Links de projeto para o cliente

- `ver.html?p=<id>` abre com a abertura da ELOI e mostra o projeto: o que foi feito e links
  para manual e site, todos navegáveis. Dados em `ver.js` (cazzabela, santa-beatriz, hop).
  Manual do Cazzabela hospedado em `ver/cazzabela/`. Fora do Google (noindex + robots).

## 2026-12-09 — Site novo no ar

- `/` deixa de redirecionar para `/em-breve/` e abre o site novo (home, `projetos.html`,
  `projeto.html?c=<cliente>`), com o kit da marca em `manual-eloi/`. Fonte e protótipo:
  `eloi/identidade-2026/site/`. A página antiga de briefing (`index.html` anterior) saiu da
  raiz (histórico no git). `/em-breve/` continua existindo. Para voltar ao aviso: recolocar
  o redirect `/` → `/em-breve/` no `vercel.json`.

## 2026-12-09 — Banco migrado para outro projeto Supabase

- O banco do painel saiu do projeto `nlamznxoocmygfvnqcns` (pausado; org com a cota grátis
  estourada) para `hisechdcsmekbjctiijl` (org eloi-studio). Restauradas as 31 tabelas do
  ELOI a partir do backup de 14/11, com RLS e permissões iguais; dados depois disso e
  Storage não vieram. As 9 edge functions foram republicadas pelo repo. Endereço trocado
  em painel, portal, briefings, orçamento e marca. Falta definir o secret `ADMIN_PASSWORD`
  no projeto novo (Edge Functions → Secrets) para o login do `/admin` voltar.

## 2026-11-19 — Site em breve

- Nova página `/em-breve/` ("Novo site em breve", briefing, WhatsApp e e-mail). O `/`
  redireciona para ela (307, temporário) pelo `vercel.json`. Painel, briefings, portal e
  orçamentos não mudam. Para voltar: apagar o redirect `/` do `vercel.json`.

## 2026-10-28 — Serviço dispensado de nota

- `eloi_servicos.dispensa_nf` (boolean, default false): serviço que o dono decidiu não
  faturar sai do alerta "concluído sem nota" (Hoje e Notas). Gravado pelo assistente.

## 2026-10-28 — Teto do MEI

- Novo card **"Teto do MEI {ano}"** em `/admin` (Hoje) e em `/admin/notas`: soma as notas
  `emitida`/`enviada` do ano e mostra quanto falta para o teto de R$ 81.000 e quanto passou
  (coral). Passando de 20% do teto o desenquadramento é retroativo — a nota avisa.
  Cálculo em `domain/mei.ts` (puro, com teste); não grava nada no banco.

## 2026-10-14 — Documento do cliente e chave da nota

- `eloi_clientes` ganha `documento` (CNPJ/CPF que fatura) e `razao_social`;
  `eloi_notas_fiscais` ganha `chave_acesso` (única) pra conferir a NFS-e no portal
  nacional. O dado entra pelo assistente.
- **Notas fiscais** (`/admin/dinheiro` › Fiscal): painel de conferência com "Emitidas sem PDF" e
  "Sem recebimento ligado"; cada nota mostra se tem PDF, recebimento e a chave de acesso.

## 2026-10-09 — Plano de pagamentos

- Nova aba **Plano de pagamentos** em Dinheiro (`/admin/dinheiro/plano`): dia a dia,
  quanto sai, quanto entra e de onde vem o dinheiro de cada conta (dinheiro em conta
  ou cheque especial), com o gráfico do saldo, o pico do cheque especial, os juros
  estimados e as decisões pendentes.
- O plano é gerado sob pedido (o dono pede, o assistente calcula com os dados do
  painel) e gravado na tabela nova `eloi_relatorios`; a tela mostra o mais recente.

## 2026-10-09 — Etapa 9: site e briefing pela edge

- **Home** (`/`): diz o que o estúdio faz — serviços do catálogo (identidade visual,
  sites, social, motion, campanha), como o trabalho anda (briefing, orçamento,
  produção, entrega) e contato. Sem portfólio, depoimento ou número inventado; o
  acesso ao portal fica no rodapé. URLs e sitemap iguais.
- **Briefing sem link** (`/briefing/`, `/briefing-ecommerce/`, `/briefing-solarium/`)
  agora envia pela edge `briefing-submit`, com o mesmo limite por IP do briefing por
  link. O banco deixou de aceitar gravação direta com a chave pública. Backup
  Formspree continua em todos.

## 2026-10-09 — Etapa 8: acesso, auditoria e automação documentados

- `docs/ACESSO.md`: quem entra e como, matriz de acesso para identidades individuais
  (proprietário, administrador, operador, contador, visualizador — pessoal só do
  proprietário), plano de MFA/recuperação/revogação, o que a auditoria registra, o
  que roda sozinho e o que acontece quando falha.
- Conferido em produção: todas as funções sem login respondem 401 (ou 410, as
  desligadas); crons do app Financeiro antigo continuam desligados.

## 2026-10-09 — Etapa 7: tema claro, navegação por tarefa, ocultar valores

- **Tema claro, escuro ou do sistema** (Configurações › Aparência). Sem piscar no
  tema errado ao abrir; a barra do navegador acompanha. Contraste conferido nos
  pares de texto do claro (texto fraco ~5,2:1, erro ~5,3:1, acento ~7:1).
- **Navegação agrupada por tarefa:** Hoje · Financeiro (Dinheiro, Relatórios) ·
  Trabalho e clientes (Projetos, Clientes, Orçamentos, Briefings, Entregas,
  Calendário) · Documentos (Notas fiscais, Arquivos) · Configurações. No computador,
  as páginas de Dinheiro aparecem dentro do trilho (sem fileira de abas); no celular,
  barra inferior com os principais e menu **Mais** com os mesmos grupos. Rotas iguais.
- **Ocultar valores:** botão **R$** na barra do topo (ou em Configurações) desfoca os
  números de dinheiro.
- Chips de estado e marca legíveis no claro; cores soltas do CSS viraram token.

## 2026-10-09 — Etapa 6: um "resultado" só, previsão e revisão na Visão geral

- **Dinheiro › Visão geral:** "Resultado do mês" agora é pelo mês da compra e pela
  natureza da categoria (só o dia a dia entra). Painel do resultado mostra à parte
  parcelas de dívida, juros e tarifas, empréstimos recebidos/aportes/retiradas, ajustes
  e o dinheiro que passou entre empresa e pessoal. Novo **Caixa previsto** (7/30/90 dias,
  com faixa) e **Precisa de revisão** (marcados "confirmar", sem categoria, natureza a
  confirmar), cada um levando à lista que explica.
- **Categorias:** campo **Natureza** (dia a dia, juros e tarifas, dívida, patrimonial);
  salvar confirma a escolha e tira da fila de revisão.
- Hoje, Lançamentos e Relatórios: o número recebido − pago passa a se chamar **Sobra**.
- Valor de indicador não quebra mais linha; card de destaque sem cor semântica sobre o roxo.

## 2026-10-09 — Etapa 5: estorno de pagamento de fatura e importação que se desfaz

- **Página do cartão › Pagamentos ao cartão:** cada pagamento mostra de quais faturas
  tirou dinheiro ("quitou outubro R$ 250, novembro R$ 20"). **Estornar** (com motivo)
  reabre as compras que ele quitou e devolve o valor ao saldo da conta; o pagamento fica
  no histórico como estornado. Pagamentos anteriores a esta versão não têm o rastro e
  não são estornados às cegas.
- **Importações:** cada arquivo importado vira um lote, listado na página da conta e do
  cartão. **Desfazer** (com motivo) tira as linhas do lote — cada uma guardada na trilha
  — e libera reimportar o arquivo certo. Recusado se algo do lote já foi pago, tem nota,
  arquivo ou conferência ligada.
- Importar agora grava lote, linhas e pagamentos numa transação só.
- **No ar:** migração `estorno_fatura_e_lotes_importacao`, edge `eloi-financas` v15, painel pela `master`.

## 2026-10-09 — Publicação do financeiro integrado (etapas 1–3, gastos, empréstimos, OFX)

- **No ar:** migrações `liquidacoes_e_operacoes_atomicas`, `natureza_e_perspectivas` e
  `rotina_diaria_cron` no banco; edge `eloi-financas` v14; painel pela `master`.
- Cada pagamento agora é um registro próprio (data, conta, forma, chave contra clique
  duplo). O histórico entrou como 214 liquidações "legado acumulado"; nenhum lançamento
  antigo mudou de valor, data ou status.
- Rotina diária às 06:05 (Brasília) gera as contas fixas e marca o que venceu, sem
  depender de alguém abrir o painel.
- Backup interno antes da publicação no schema `eloi_backup_20261009`.

## 2026-10-09 — Empréstimos com custo real; importação OFX

- **Empréstimos:** cada cartão mostra a taxa efetiva ao mês (quando o valor recebido
  foi informado) e quanto custa quitar hoje, com a economia de juros futuros. "Falta"
  passa a se chamar "Parcelas em aberto" — soma de parcelas não é saldo devedor. Lista
  ordenada do juro mais caro para o mais barato.
- **Importar extrato aceita OFX:** cada lançamento usa o código do banco (FITID) como
  chave — dois lançamentos iguais no mesmo dia nunca colidem e reimportar não duplica.

## 2026-10-09 — Dinheiro › Análise de gastos

- **Nova tela Análise de gastos** (`/admin/dinheiro/gastos`, item na barra de Dinheiro):
  períodos de 3, 6 ou 12 meses; o que saiu pelo valor original (pago ou não, pelo mês da
  compra); renda real; quanto é pagamento do passado; saídas × renda; gráfico renda ×
  saídas por mês; para onde vai (dia a dia, dívidas, juros, cartão sem detalhe); quanto
  já está comprometido todo mês (contas fixas + parcelas de empréstimo); categorias mês a
  mês; onde mais se gasta; CSV. Relatórios ganha um link para ela.
- Legenda "Gasto/Saídas" dos gráficos agora usa o mesmo estilo da barra (dizia coral; a
  barra é contorno).
- **Correção visual:** tabelas em cartões no celular ficavam com a altura de uma linha
  e o conteúdo vazava sobre o cartão seguinte (especificidade de `.tabela tbody tr`).
- Dados: duas categorias novas no pessoal ("Dinheiro de outras contas", "Estornos e
  devoluções") e 24 lançamentos de "Outros"/"Outras entradas" recategorizados.

## 2026-10-09 — Evolução do financeiro, etapas 1–3

- **Inventário real** (`docs/INVENTARIO-2026-10.md`): matriz de propriedade dos dados
  (só o Studio tem lançamentos; app Financeiro vazio), schema de produção × migrações
  reconciliado, diagnóstico priorizado, procedimento de backup.
- **Homologação local** (`database/homologacao/`): recria o schema idêntico ao de
  produção, testes de banco com dados sintéticos (53 afirmações + concorrência) e
  reversão testada.
- **Migrações novas (publicadas em 2026-10-09):** liquidações por pagamento
  (`eloi_liquidacoes`), auditoria, RPCs atômicas (liquidar, reverter, pagar fatura v2,
  empréstimo, conferência, recorrências, vencidos), saldo oficial no banco, natureza
  das categorias e perspectivas (caixa, competência, obrigações), rotina diária no pg_cron.
- **Edge `eloi-financas`:** usa as RPCs; `transacoes.list` diz se veio tudo
  (`total`/`completo`) e devolve a situação do dia sem gravar; `bootstrap` traz
  `saldos`; novas `transacoes.liquidacoes`, `transacoes.reverter_liquidacao`,
  `relatorios.perspectivas`. Validações novas: tipo/contexto, categoria do mesmo
  contexto e tipo, recorrência exige conta, saldo inicial de conta com histórico exige
  motivo, pagamento de fatura não se apaga nem se cancela, conferência recalcula o saldo
  no servidor e exige justificativa para ajuste. Precisa das migrações antes do deploy.
- **Painel:** aviso de lançamentos incompletos vem do servidor (o antigo disparava à
  toa); recorrências geradas uma vez por sessão, com erro visível; aviso se o saldo da
  tela divergir do servidor; conta/cartão arquivado com saldo ou dívida continua nos
  totais; baixa e pagamento de fatura idempotentes; cartão não aparece como conta de
  origem de uma baixa; `localhost`/preview não gravam em produção; logout limpa as
  buscas recentes. `resultado()` ganhou o nome preciso `resultadoLiquidadoPorCompetencia`
  e o domínio ganhou `resultadoPorCompetencia` (telas ainda no critério antigo).

## 2026-10-08 — Planejamento completo no Dinheiro (fase 4 de 4)

- **Planejamento** (`/admin/dinheiro/planejamento`) ganha abas na URL:
  Recorrências (padrão), **Metas e orçamentos** e **Categorias**.
- **Metas e orçamentos** saem de Relatórios (que perde a aba e ganha um link
  para cá); o resto de Relatórios, CSV incluso, fica igual.
- **Categorias** saem de Configurações (que fica com um link): lista por
  contexto × tipo, criar, editar nome e cor, desativar e reativar. Inativas
  ficam recolhidas, saem dos seletores e continuam nomeando o histórico.
  Contexto e tipo não mudam depois de criada — a edge recusa.
- **Edge `eloi-financas`:** `bootstrap` devolve categorias inativas também;
  `categorias.upsert` valida a cor (`#rrggbb`) e recusa troca de contexto/tipo.
  Precisa de `npm run edges:deploy -- eloi-financas`.
- **Revisão final:** editar lançamento, recorrência ou meta com categoria
  desativada não apaga mais a categoria calado (a atual entra no seletor);
  compra no cartão salva sem vencimento vence com a fatura do ciclo (edge);
  linha de cartão sem data cai no ciclo do dia do cadastro; empréstimo exige
  conta que debita (existente, não cartão, mesmo contexto — edge recusa com
  400); links do onboarding (categorias) e da busca (lançamento) corrigidos;
  página do cartão avisa quando o pagamento sugerido abate estornos de outras
  faturas.

## 2026-10-08 — Empréstimos no Dinheiro (fase 3 de 4)

- **Empréstimos** (`/admin/dinheiro/emprestimos`) deixa de ser "em breve": total
  em aberto e um card por empréstimo com progresso das parcelas, pago, falta,
  juros (quando o valor recebido é informado), próxima parcela e data de quitação.
- **Novo empréstimo** lança só as parcelas que faltam (as pagas antes contam no
  número) e mostra antes quantas parcelas vai gerar e entre quais datas.
  Editar muda nome, instituição, conta e valor recebido; valor, parcelas e datas
  ficam só leitura — para mudar, encerre e cadastre outro. Encerrar não apaga nada.
- **Visão geral:** patrimônio líquido passa a descontar o saldo devedor dos
  empréstimos ativos, e entra o indicador "Empréstimos em aberto".

## 2026-10-08 — Dinheiro vira área com sub-páginas (fase 1 de 4)

- `/admin/dinheiro` agora é uma área: **Visão geral**, **Contas**, **Cartões**,
  Lançamentos, Agenda, Empréstimos (em breve) e Planejamento, com barra própria.
  Links antigos `?aba=…` redirecionam.
- **Visão geral:** patrimônio líquido, disponível, faturas a pagar, resultado do
  mês e "Próximos 7 dias" com aviso de quanto falta para cobrir.
- **Página da conta:** extrato do mês com saldo após cada linha, cheque
  especial, conferência de saldo, agendado (inclui transferências que chegam) e
  arquivar/reativar.
- **Página do cartão:** fatura por mês (← →), compras por categoria, limite,
  parcelado, pagar fatura e arquivar/reativar.
- **Fase 2:** Lançamentos, Agenda e Planejamento viram páginas próprias e a tela
  antiga (`telas/Dinheiro.tsx`) sai. Lançamentos filtra por conta, categoria,
  status e tipo, com o filtro no endereço (a página da conta ganhou "Ver todos
  os lançamentos"). Agenda abre em A receber com `?aba=receber` — "Ver
  cobrança", "Conferir" e "Ver contas a receber" na busca levam direto para lá.
  Planejamento traz, por ora, só as recorrências e o custo recorrente.
- Alertas e atalhos (Precisa de você, busca, calendário, onboarding) apontam
  para a sub-página certa.
- Correções: `faturaAberta` pega a primeira fatura que de fato deve (estorno que
  zera uma fatura não esconde a seguinte); limite vazio no cadastro de conta
  grava "sem limite" (antes gravava 0); "Próximos 7 dias" lista só o que a
  cobertura soma; `?aba=constructor` não redireciona mais para endereço inválido.

## 2026-10-08 — Avisos de contas a pagar e fatura de cartão

- "Precisa de você" avisa conta a pagar/receber **3 dias antes** de vencer
  (`AVISO_DIAS`), não só depois de atrasada: "Vence hoje", "Vence amanhã",
  "Vence em N dias".
- Compras de cartão entram na fila como **uma linha por fatura** (cartão +
  vencimento), não uma por compra.
- `faturaAberta` = só o próximo vencimento. Parcela futura não entra no valor
  sugerido de "Pagar fatura"; continua ocupando limite (`dividaDoCartao`).
- `recorrencias.gerar` cria a cobrança até 10 dias antes do vencimento, para a
  conta fixa aparecer em "Próximos vencimentos" e no aviso.
- Dados: primeiras contas fixas pessoais (energia, financiamento Caixa,
  condomínio, internet), dois cartões de crédito, fatura de
  out/2026 itemizada (95 linhas) e categorias "Juros, tarifas e encargos" e
  "Dívidas (parcelamentos e rotativo)".

## 2026-10-08 — Auditoria geral: segurança, financeiro e telas

**Segurança (edges):**
- Limite de tentativas usava o IP do proxy da Supabase (todos no mesmo balde →
  qualquer um travava login admin/portal/briefing de todo mundo). Agora
  `cf-connecting-ip` → `x-real-ip` → XFF.
- `transacoes.upsert` com lista de campos permitidos; `status` sempre derivado
  no servidor; `liquidar` recusa valor negativo. Mesmas listas em contas,
  categorias, recorrências, metas e arquivos (path preso ao prefixo do upload).
- Centavos inteiros validados em todas as edges; CHECK `>= 0` em
  `eloi_servicos.valor_cents` e `orcamentos.valor_total`.
- Serviço não aceita marca/nota de outro cliente; portal só baixa NF do próprio
  cliente e só material publicado; login do portal falha fechado.
- Trava de orçamento aprovado depende de existir serviço, não do status.

**Financeiro:**
- Pagar fatura (`transacoes.pagar_fatura`) baixa as compras do cartão na mesma
  transação. Antes a fatura nunca zerava e a compra nunca virava despesa.
- Fatura em tela desconta estorno em aberto.
- Saldo usa o histórico inteiro (antes, só ~2 anos de competência).
- "Hoje" no fuso de Brasília (antes UTC: depois das 21h já era amanhã).
- Compra importada no cartão vence no vencimento da fatura; linhas idênticas
  no mesmo arquivo viram `#2`, `#3`.
- Recorrência que falha ao gerar não pula o mês em silêncio.
- Editar lançamento não move a competência; trocar tipo/contexto limpa conta e
  categoria inválidas; um só leitor de valor BRL ("1.500" = R$ 1.500,00).

**Telas:** valor do item da proposta ("10,5" virava 105), foco pulando de campo
na Folha, "Precisa de você" com contagem real e "Ver todas", Calendário sem
receita em "A pagar", indicadores do Dinheiro fora da busca, critério único de
"sem nota" (`nota_fiscal_id`), metas com `fim`, erros visíveis em Briefings.

## 2026-10-08 — Painéis estáticos e financeiro antigo saem do ar

- `/gestao/`, `/painel/`, `/painel-briefings/`, `/painel-ecommerce/`,
  `/painel-orcamentos/` e `/orcamento-inteligente/` apagados. `vercel.json`
  redireciona (301) `/gestao*` → `/admin` e `/painel*`, `/painel-ecommerce*` →
  `/admin/briefings`; os redirects antigos continuam.
- `manifest.json`: atalho "Gestão" removido, "Briefings" aponta para
  `/admin/briefings`. `robots.txt` sem as rotas aposentadas.
- `nav.js` (só `/marca/` usa): links de Gestão/Clientes passam para
  `/admin/projetos` e `/admin/clientes`.
- Edge `eloi-financeiro` e tabelas `eloi_caixas`/`eloi_movimentos_financeiros`
  removidas. Planos executados movidos para `docs/historico/`. Prova de cada
  remoção em `docs/CLEANUP_REPORT.md`.

## 2026-10-08 — Hoje funciona sem financeiro; vencimento de serviço

- **Hoje** mostrava só o passo a passo do financeiro enquanto não houvesse
  conta nem lançamento, escondendo pendências que dependem só de serviço.
  Agora "Precisa de você", Tarefas e uma linha de indicadores (a receber de
  serviços, atrasados, concluído sem nota, em execução) aparecem sempre.
- **`eloi_servicos.data_vencimento`**: quando o cliente paga, separado da
  competência (mês do trabalho). Campo "Vencimento do pagamento" no formulário
  de serviço; a fila mostra "vence dd/mm". Migração
  `2026-10-08-vencimento-de-servico.sql`.
- Dados: Cartoon SCW (NF 54) dividido em 2 × R$ 2.750 (vence 09/10 e 15/11),
  competência devolvida a 28/09; NF 44, 52 e 55 com vencimentos da agenda F2.

## 2026-09-17 — Entrada do portal do cliente no KV novo

A tela de senha do `/portal/` era a última com o visual antigo: card mole no
meio da tela e o `wordmark.svg` de degradê — que o sistema proíbe e que ainda
letra “ELOI Design Studio”.

- Mesma composição da tela de acesso do `/admin`: identidade à esquerda com o
  grafismo de blocos do KV, formulário à direita; no toque vira uma coluna com
  o formulário perto do topo, porque o teclado virtual come a metade de baixo.
- Assinatura textual (`.marca`) em vez do wordmark desenhado — resolve o
  degradê e o nome errado de uma vez, sem esperar re-letramento.
- Campo de senha ganha **Mostrar/Ocultar** (a senha do portal é colada de um
  e-mail e longa demais pra conferir no escuro) e “Verificando…” passa pro
  botão: a caixa de erro é Coral, pintar espera de vermelho dizia a coisa errada.
- Sem senha? A tela diz onde pedir (WhatsApp e e-mail do estúdio), em vez de
  deixar o cliente sem saída.

`.marca` sobe pro `assets/eloi-admin/admin.css` (espelho de `app/src/app.css`),
compartilhada: é o caminho de saída do wordmark para `/gestao`, `/marca` e os
`/painel-*`, que ainda o puxam.

**Dentro do portal**, no mesmo dia:

- Saem os dois círculos de fundo (`.aurora`): o sistema novo já é escuro e não
  finge profundidade — as manchas só sujavam o conteúdo.
- A barra do topo sangra de ponta a ponta (ela é o topo da página, não um bloco
  dentro da coluna) e o conteúdo ganha coluna de 1040 px.
- Linha de item: hover de borda, dinheiro em Archivo tabular e, no toque, ação
  de largura cheia — alvo de 44 px encostado no canto direito era o que mais
  irritava no celular.
- Aba vazia virou cartão com título e o que esperar ali, em vez de uma frase
  solta no fundo (parecia tela quebrada, não aba sem conteúdo).
- Abas com `role=tablist`/`aria-selected`, que o leitor de tela não tinha.

## 2026-09-11 — Home vira página de obra com as duas portas de entrada

A vitrine (capa, clientes, serviços, processo, projetos, número) prometia um
site que ainda não existe. A home agora diz o que é: obra em andamento, com o
que já funciona à vista.

- **Capa**: etiqueta "Site em construção", uma frase sobre o que vem, as duas
  ações de contato e o grafismo do KV — barras desiguais como andaime, não
  barra de progresso: ninguém mediu porcentagem nenhuma.
- **Acessos**: dois cartões, `/portal/` e `/admin/`, cada um dizendo em texto
  de quem é e o que pede na entrada (a cor não informa sozinha).
- **Contato**: e-mail, WhatsApp e atendimento remoto, com o briefing como ação
  primária — agora em Roxo nos dois lugares, que antes eram Roxo na capa e
  Lima no rodapé pra mesma ação.

Sai o CSS das seções que deixaram de existir (`.servicos`, `.projetos`,
`.etapas`, `.clientes`, `.numero`, `.tags`, `.link-secao`). Ninguém no
repositório linkava `/#projetos` ou `/#servicos` — conferido antes de cortar.
O menu de âncoras sumiu junto: com três seções, rolar resolve.

Também: `.topo .btn{gap:0}` — o `gap` do botão somava com o espaço do rótulo
e abria um vão no meio de "Portal do cliente".

## 2026-09-11 — Painel usável no celular: a linha da lista vira cartão

Wilke abriu o painel no celular: "tudo quebrado". Três defeitos, todos nos
primitivos — nenhum era de tela.

- **`.lista-item` não tinha faixa de toque.** A lista é a tabela deste painel
  (as telas usam `.lista`, não `<table>`), e `DESIGN_RULES` §6 já mandava
  "<768 cada linha vira cartão". A regra existia na spec e nunca tinha sido
  escrita no CSS: em 375 a linha de Projetos punha oito filhos lado a lado,
  a página inteira ganhava 55px de rolagem horizontal e os botões de editar
  e excluir ficavam fora da tela. Agora `flex-wrap` abaixo de 768: nome em
  largura cheia no topo, valor / estado / ações na segunda linha, à direita.
- **`.btn-icone` sem `flex:none`.** `width:44px` é base de flex, não largura:
  numa linha apertada o botão encolhia para 18px — metade do alvo mínimo.
- **`.btn-compacto` com 36px no toque**, contra os 44 da §14. Passa a ser
  mobile-first: 44 no celular, 36 a partir de 768 (desktop inalterado).
- **`.abas` rolava sem dizer.** Em Relatórios só 2 das 7 abas cabiam em 375 e
  nada indicava as outras cinco. Máscara esmaece a última aba visível.
- **Home, botão "Começar".** `.menu a` vencia `.btn-acento` por
  especificidade e pintava o texto de rosa a 68% sobre Lima — ilegível, em
  qualquer largura. `.menu a:not(.btn)` devolve Tinta sobre Lima.

Medido em 375: das sete telas com defeito sobrou zero estouro de página e
zero alvo abaixo de 44. Fora do escopo, fica anotado que `.btn-icone` mede
40×44 no desktop em vez dos 40×40 da spec, porque o `min-height` do `.btn`
vence o `height`.

## 2026-09-05 — Spec do design system entra no repositório

A spec que guiou a migração (as "IMPLEMENTATION RULES" do handoff) só
existia na conversa. Agora é `docs/DESIGN_RULES.md`, fonte textual da direção
visual; `CLAUDE.md` aponta pra ela antes de `DESIGN_SYSTEM.md`. Do handoff
de 2026-09-04 entram `eloi-handoff/CONTEXTO_COMPLETO.md`, `sistema/`
(`eloi.css`, `tokens.json`, `icones.md`) e as duas fontes visuais em
`references/`: `Eloi DS 01 Brand` e `Eloi DS 02 UI System`. Não entram:
`design-tokens/` (o repo já espelha `tokens.css`, com teste) e o sprite do
zip (traz de volta os dois preenchimentos Lilás removidos na fase 6).

## 2026-09-04 — Páginas estáticas no KV novo (portal do cliente, home, gestão, briefings, painéis)

As seis fases da migração cobriram só o painel React (`app/`). Portal do
cliente, home, `/gestao`, os quatro briefings, `/marca`, `/orcamento*` e os
painéis legados carregam `assets/eloi-admin/admin.css`, que tinha cópia
própria dos tokens com valores da rodada anterior (texto secundário a .72,
borda a .12, folha 22px, chip Roxo cheio…). Wilke apontou pelo portal.

- **`admin.css`**: o `:root` agora repete o subconjunto de `tokens.css`
  com os mesmos nomes semânticos (`--cor-fundo-primario`, `--cor-borda-padrao`,
  `--cor-feedback-aviso`…). Os 70 nomes antigos que as 14 páginas usam em
  `<style>`/`style=""` (`--brand`, `--ink`, `--texto-2`, `--raio-chip`…)
  viram alias — nenhum some, nenhuma página quebra.
- **Componentes compartilhados** nas decisões das fases 2 e 4: botão com
  raio de controle (10px) e hover só por tom (o `translateY` saiu); aba
  ativa é superfície selecionada + borda, não bloco Roxo; chip neutro a 14%;
  aviso é âmbar, não Coral; foco pelo token de borda de foco.
- **Login**: campo em tom de fundo (destaca do card por tom, não só borda) e
  regra de `:-webkit-autofill` — o Chrome pintava o campo de azul-claro sobre
  o card escuro (o "input branco" do print do portal).
- **Portal**: badges na regra de chip (14% + texto na cor; sucesso cheio com
  Tinta; recusado/aberto com fundo Coral 14% e texto Rosa — Coral como texto
  só a partir de 24px).
- **Home** (`:root` próprio, não carrega `admin.css`): texto secundário .68,
  fraco .45, borda .16, `--roxo-press`; o degradê radial do quadro do hero
  vira duas manchas sólidas com parada dura (sistema proíbe degradê).
- **Miúdos nas páginas**: `#fff` de botão/toast → `--cor-texto-sobre-acento`;
  outline de erro `#e05260` (3 briefings) → `--cor-feedback-erro`;
  `#f0c46a` (a receber, no gestão e painel-orçamentos) → `--cor-feedback-aviso`;
  degradê do cabeçalho de grupo sticky do gestão → fundo sólido; fontes
  .67/.68rem → 11px (piso §14).

Não mexido, de propósito: paletas de cor em JS (`PALETA_MARCA`, nomes de cor
do briefing, cor do cliente) são dado, não interface; `entregas-marca/` é
entrega do cliente com a marca dele. Portal logado não foi conferido
visualmente — exige senha de cliente; login, home e gestão foram.

## 2026-09-04 — Fix: conteúdo sumindo em todas as telas (grid do shell)

Achado na conferência visual pós-fase-6, logado, em 1440/1024/768/375.

Da fase 5 em diante a barra do topo passou a ficar visível em toda
largura (antes só existia no toque). `.app-shell` continuou com grid de
2 colunas x 2 linhas sem áreas nomeadas — 4 células pra 3 itens (trilho,
barra do topo, conteúdo). O navegador preenche células por ordem: trilho
na 1ª, barra do topo na 2ª, conteúdo sobrava pra 3ª célula — embaixo do
trilho, com a largura dele (72px). Todo texto e card ficavam ali,
espremidos numa coluna de 72px, invisíveis na tela.

Corrigido com `grid-template-areas` nomeadas (`lado`/`topo`/`main`) nos
três breakpoints do shell. Testado mobile/tablet/desktop depois do fix.

## 2026-09-04 — Migração para a spec ELOI Design System, fase 6: ícones e acessibilidade fina

Última fase. Com ela, as seis do plano estão no código.

- **Sprite**: dois ícones (`cronograma`, `comunicacao`) tinham um segundo
  ponto preenchido em Lilás — §13 diz que preenchimento é só o ponto de
  sinal. O segundo ponto vira traço. Nenhum ícone novo foi desenhado: tudo
  que o código usa já existe no sprite, e ícone só entra quando alguém
  precisar dele (§13, "entra no sprite antes de ser usado").
- **Pisos de fonte** (§14): etiqueta-mini 10→11, rótulo da barra inferior
  10→11, "+N" do calendário 9→11. Nada abaixo de 11px no painel.
- **Coral como texto só ≥24px** (§14): o prazo vencido na lista de projetos
  deixa a legenda em Coral e vira ponto de 7px de erro + texto em rosa.
  Exceção mantida de propósito: o botão `destrutivo` tem texto em Coral
  porque a própria tabela de botões da spec (§9) define assim.
- **`--raio-chip` aposentado**: cada um dos 7 consumidores ganhou o raio do
  seu papel — quadrado de ícone e checkbox de tarefa em raio de controle,
  célula do calendário e kbd em raio mínimo, chip de categoria em pílula.
- **Landmark**: a área de conteúdo é `<main>`; trilho já era `<aside>`,
  barra do topo `<header>`, navegações `<nav>`.
- Botão Criar da barra inferior usava `--roxo` e `#FFF` direto: agora
  acento primário + texto sobre acento, como o resto.
- Fica de fora, com motivo: navegação por teclado com setas em tabela (§14)
  — a única `<table>` de dados do painel é o ranking de Relatórios, que não
  tem ação por linha. Entra quando uma tabela com ação por linha existir.

## 2026-09-04 — Migração para a spec ELOI Design System, fase 5: shell, navegação e responsivo

- **Barra do topo de 64px em toda largura** (§9 Topbar): alternador do menu
  (só no toque), trilha "Painel / Seção" (o nome vem do `nav.ts`), campo de
  busca que abre o Ctrl K, e Sair. Buscar e Sair saem do trilho — ali fica só
  navegação e Criar. O cabeçalho de toque de 54px deixa de existir.
- **Trilho** (§6/§9): compacto de 72px entre 768 e 1279 e aberto em **248px só
  a partir de 1280** — abria em 1024 com 236. Item de 40px com ícone de 20;
  ativo = barra de 2px em Lima na altura toda + fundo Lima a 6%; hover é
  superfície, não elevação. No modo compacto o rótulo vira tooltip à direita.
- **Formulário longo é página, não modal** (§9): `Folha` ganha
  `modo="pagina"` — ocupa a área de conteúdo em coluna de 720 (§6), com
  Voltar. Serviço e Proposta usam. O que abria dentro deles (nova marca,
  catálogo) continua modal, mas agora sobre uma página — os dois modais
  aninhados que a spec proíbe deixam de existir. Decisão do Wilke: página
  completa, não drawer.
- **Modal**: até 560px, entra com opacidade + `scale(.98→1)` em
  `--movimento-lento`/`--curva-entrada` (§8). Abaixo de 768 vira folha de
  **altura total** (§6) — era 86dvh. Os tokens legado `--t-folha`/
  `--curva-folha` foram embora.
- Formulário de duas colunas só a partir de **1024** (§6) — era 768.
- Impressão usa a superfície inversa da spec (rosa papel + tinta) em vez de
  `#fff/#000/#ccc` literais. Seletores mortos do `@media print` removidos.

## 2026-09-04 — Migração para a spec ELOI Design System, fase 4: telas de gestão

O que muda nas ~12 telas `standard` vem de três componentes e da escala
tipográfica — nenhuma tela reescrita.

- **Escala tipográfica lê os tokens** `--tipo-*` (§4): h1 de página 28→44px
  (era 27→32 e nunca chegava no tamanho), h2 22→28, h3 19→22, KPI de card 28
  e o KPI dominante 44 no desktop (`data.xl`, §10). Corpo 15→16, legenda 13.
- **Estado vazio** (§12): arco da marca em 96px com o ícone dentro, título em
  `<h3>`; em tela densa o arco some e fica o ícone de 40px. Vazio por busca
  diz o termo ("Nada encontrado para “x”") e vazio por filtro oferece limpar
  o filtro, não cadastrar — Clientes e Arquivos corrigidos.
- **Erro** vira alert de verdade (§9 Feedback): ícone + texto, fundo a 10% do
  Coral, borda esquerda 2px. Entregas, Briefings e Arquivos paravam de
  recriar o bloco à mão e usam `<Erro>`.
- **Dinheiro por natureza** (§4 Números): valor negativo sai em Coral com o
  sinal sozinho — a tela não escolhe mais a cor de uma despesa. Props
  `recebido` (sucesso) e `previsto` (fraco + tracejado) pra quem precisar.
- **Margens da grade** (§6): 20 no mobile, 32 no tablet, 48 no desktop —
  eram 16/24/32/36 em quatro faixas. Card ganha 24px de recuo a partir de
  768px (§5). Achei mais um `var()` órfão nessa media query (`--padding-card`).

## 2026-09-04 — Migração para a spec ELOI Design System, fase 3: densidade e tabela

Dinheiro, Notas, Relatórios e a prévia de importação de extrato declaram
`data-density="dense"` (§1): linha de 32px, célula 8px 14px, 24px entre
blocos. A lista financeira deixa de ser um card por linha e vira grade de
1px — é a diferença entre 60 lançamentos caberem numa tela ou em três.

- **Tabela** (`.tabela`): cabeçalho fixo no scroll, padding e altura de linha
  lidos da densidade, texto à esquerda / valor e data à direita / status no
  centro, `tabular-nums` em toda célula, linha selecionada em Roxo. Abaixo
  de 768px cada linha vira cartão com pares rótulo/valor (`.tabela-cartoes`
  + `data-rotulo`) — aplicado no ranking de clientes de Relatórios.
- **Paginação** (`usePaginacao` + `<Paginacao>`): "1–25 de 184", 25/50/100
  por página com escolha persistida por lista, controles à direita. Aplicada
  em Movimentações e em Notas; some quando a lista cabe numa página.
- Fica de fora, de propósito: checkbox de seleção e ações em lote (§9) — não
  existe hoje nenhuma ação que opere em lote; entra quando a primeira
  existir. Edição em linha já existe no valor do serviço em Projetos.

## 2026-09-04 — Migração para a spec ELOI Design System, fase 2: componentes

Os primitivos passam a usar os tokens da Fase 1 e ganham os estados que a
spec exige. Mudança visível em todo o painel — nenhuma tela precisou ser
tocada, o ganho vem dos componentes compartilhados.

### Corrigido (bug, não estética)

- **Seleção sólida em Lima** no seletor Tudo/Empresa/Pessoal: a spec proíbe
  Lima como fundo de item ativo (§3). Agora é Roxo translúcido com borda
  Roxa — Lima fica reservado pra barra de 2px, ponto de sinal e foco.
- **Quatro `var()` apontando pra token que não existe**: `--superficie-2` e
  `--superficie-3` (a paleta da busca global ficava sem fundo e sem estado
  ativo visível), `--raio-2` e `--padding-card`. Os três primeiros já estavam
  quebrados antes da migração; o quarto veio da Fase 1.
- **Chips de status com fundo 100% e texto branco** sobre azul/coral —
  branco puro só é permitido sobre Roxo. Agora fundo a 14% da cor + texto na
  cor cheia, exceto sucesso/sinal (fundo cheio, texto Tinta, porque Lima a
  14% não se lê) e atraso (texto em Rosa, porque Coral como texto só a partir
  de 24px — quem carrega a cor ali é o ícone).

### Componentes

- **Botão**: 7 variantes de verdade. O que se chamava `terciario` era
  `fantasma` (sem fundo nem borda) e foi renomeado; `terciario` agora é o
  degrau opaco com borda que faltava. Todas as variantes ganharam `hover`,
  `active` e `pressionado scale(.97)`; `destaque` ganhou hover/pressed que
  simplesmente não existiam. Botão-ícone vira transparente por padrão (era
  um chip elevado) e 40×40 no desktop, não 36.
- **Chip**: pílula de 12px com **ícone**, derivado do próprio estado — cor +
  ícone + texto, os três sempre. Nenhuma das ~20 chamadas precisou mudar.
- **Status Parcial e Aguardando** ganham o âmbar (`--cor-feedback-aviso`) que
  a spec reserva pra eles; antes eram azul de "em execução".
- **Campo**: `hover` com borda ativa, estado `readonly`, prop `sucesso`,
  `disabled` tokenizado, e mensagem de erro **sempre com ícone**.
- **Card**: superfície padrão + borda 1px + raio de card (era superfície
  elevada, sem borda, raio de painel). Card clicável sobe 4px no hover.
- **Esqueleto**: pulso .5→.8 em 1,2s sobre superfície elevada, raio mínimo.
- **Toast**: canto inferior direito e 5s (era centralizado, 2,6s).
- **Sombra**: o `box-shadow` inset da busca virou `border-left` de 2px —
  mesma forma, mas sombra é proibida pela regra 4.

Nota: o `:focus-visible` com contorno Lima **já existia** na raiz de
`tokens.css` e sempre valeu pro app inteiro — a auditoria errou ao dizer que
não havia foco visível em componente nenhum. O que existia de verdade era um
`outline:none` na busca, esse sim removido.

`npm run verify` limpo. Verificação visual do painel logado ficou pendente:
a sessão do preview expirou e a senha de administração não passa por aqui.

## 2026-09-04 — Migração para a spec ELOI Design System, fase 1: tokens

Handoff novo (`ELOI DESIGN SYSTEM — Implementation Rules`) formaliza densidade
de tela, escala de espaço de 12 passos, tipografia completa e vocabulário de
token por categoria-grupo-função — refinamento do KV aprovado em 04/08/2026,
não substituição: a paleta de cor não mudou, mesmo hex de sempre.

Auditoria em 12 agentes (Workflow) comparou a spec com todo o painel `/admin`
e achou 148 gaps. Plano em 6 fases; esta entrega é a Fase 1.

### Tokens (`app/src/ui/tokens.css`/`.ts`, espelhados em `eloi-handoff/design-tokens/`)

- **Nomenclatura**: `--cor-fundo-primario`, `--espaco-05`, `--raio-cartao`,
  `--movimento-lento`... — português, categoria-grupo-função. Cor de marca
  crua (`--roxo`, `--lima`...) vira paleta interna; token semântico aponta
  pra ela. 358 usos renomeados em 22 arquivos.
- **Escala de espaço**: 12 passos (4/8/12/16/24/32/40/48/64/80/96/120px),
  antes 4/6/8/10/12/14/16/20/26/32/40/56. Cada uso antigo foi remapeado pro
  degrau novo mais próximo (não por índice) — evita inchar espaçamento em até
  150% num rename mecânico; telas que devem crescer pra valer (padding de
  card, por exemplo) sobem na Fase 2.
- **13 tokens que não existiam**: `--cor-feedback-aviso` (âmbar, status
  Aguardando/Parcial), `--cor-borda-ativa`/`--cor-borda-foco`,
  `--cor-superficie-selecionada`/`--cor-superficie-desabilitada`,
  `--raio-minimo`/`--raio-arco`, `--movimento-lento`/`--movimento-apresentacao`/
  `--curva-entrada`/`--curva-saida`/`--deslocamento-pequeno`/`--deslocamento-medio`/
  `--atraso-escalonado`.
- **Camada tipográfica inteira**, ausente até agora: 15 tokens `--tipo-*`
  (capa-xl → etiqueta, mais `--tipo-dado-*` pra número tabular). Só o token
  existe por enquanto — vira classe `.t-*` quando um componente precisar
  (Fase 2+), não antes.
- **Densidade** (`data-density="standard"|"dense"|"expressive"`): mecanismo
  ligado, `standard` no root. `dense` entra de verdade nas telas financeiras
  na Fase 3.
- Três correções de valor sem mudar nome: `--cor-texto-secundario` .72→.68,
  `--cor-borda-sutil` .07→.08, `--grade-largura-maxima` 1240→1440px.
- Dois tokens bespoke (fora de qualquer escala aprovada) corrigidos por
  fusão: `--raio-folha` 22px agora é `var(--raio-painel)` (16px);
  `--faixa-grupo`/`--linha-hover` (cores de tabela fora da paleta) viram
  `--cor-fundo-secundario`/`--cor-superficie-hover`.
- **Ficam como estão, de propósito** (legado, papel ainda não separado por
  consumidor): `--raio-chip` (Fase 2 — chip/avatar/botão-ícone/skeleton/busca
  hoje dividem um valor que deveria ser 4 coisas diferentes) e
  `--t-folha`/`--curva-folha` (Fase 5 — junto da reconstrução do drawer).

### Decisões registradas (não reabrir sem fato novo)

Nomenclatura em português com 4 segmentos · densidade só no financeiro por
ora · os 2 modais aninhados em `folhas.tsx` viram página completa na Fase 5 ·
grafismo da tela de acesso mantém os 4 blocos (não vira o arco de marca).

`npm run verify` limpo (typecheck, lint, 174 testes, build). Conferido
visualmente em Hoje e Dinheiro — sem regressão de layout.

## 2026-09-04 — Relatórios com recorte, recebíveis, projetos, fiscal e exportação

Relatórios não tinham filtro além da lente pessoal/empresa, nem saída: o
número ficava preso na tela.

### Adicionado

- **Recorte** único para todas as abas: período (por competência), cliente
  e marca. `domain/relatorios.ts` (`aplicarFiltro`). O gráfico de 12 meses
  respeita cliente/marca e ignora o período — ele é o período.
- **Clientes**: recebido · a receber · projetos · ticket médio, por cliente
  ou por marca (`porCliente`). Tabela, não ranking.
- **Projetos**: valor em execução, entregues, atrasados (prazo passou),
  em proposta; quantidade e valor por etapa (`resumoProjetos`).
- **Recebíveis**: vencido por faixa (1–30 · 31–60 · 61–90 · 90+) e a
  vencer em 30/60/90 dias (`aging`).
- **Fiscal**: emitido, imposto estimado, pendentes, serviços concluídos
  sem nota (`resumoFiscal`).
- **CSV** em toda aba (`;`, vírgula decimal, BOM — Excel pt-BR abre
  direto): a tabela da aba, ou os lançamentos do recorte.
  `lib/exportar.ts` + `montarCsv` testado.
- **Imprimir**: `@media print` esconde navegação e botões.

## 2026-09-04 — Salvar folha não pisca a tela

Toda folha salva chamava `recarregar()` e o painel inteiro voltava ao
esqueleto, perdendo a rolagem. Agora o esqueleto só aparece na primeira
carga; depois, os dados velhos ficam na tela até os novos chegarem. Na folha
do serviço, a seção Nota fiscal virou ação: "Anexar nota (PDF)" abre a
folha de nota já vinculada ao serviço; com nota, mostra "NF n · ver em Notas".

## 2026-09-04 — Anexar nota direto da lista de projetos

Serviço entregue ou pago sem nota mostrava só o ícone coral; anexar exigia
ir a Notas e procurar o serviço. O ícone agora é botão "Anexar nota" e abre
a mesma folha de Notas, já com cliente, serviço e valor, com campo de PDF.

## 2026-09-04 — Dev: painel não quebra mais depois de hot-reload

Em desenvolvimento, depois de editar arquivo, recarregar a página dava
"Unexpected Application Error — removeChild". Causa: `main.tsx` tinha
componentes, o plugin React do Vite o embrulhava para hot-reload com um
auto-import e, após uma invalidação, o módulo rodava duas vezes —
`createRoot` duplicado. Rotas e componentes foram para `router.tsx`;
`main.tsx` só monta. Produção nunca foi afetada (não há HMR no build).

## 2026-09-04 — Notas fiscais: "anexar", não "emitir"

O painel nunca emitiu nota — ela nasce na prefeitura e entra aqui como número
e PDF. Os textos diziam "Emitir", "Nova nota", "Aguardando emissão" e davam a
entender o contrário. Agora: "Anexar nota", "Sem PDF anexado", "Nota anexada".
Os status (`emitida`, `enviada`…) continuam: descrevem a nota, não o painel.

## 2026-09-04 — Projetos agrupados por mês

Sessenta projetos numa lista só, sem mês e sem data, não se lê. A tela agora
funciona como Dinheiro: seletor de mês no cabeçalho, abre no mês atual, mostra
só aquele mês. O que não tem mês (orçamento em aberto, serviço sem data) fica
numa seção "Sem mês" sempre visível. Cada linha mostra a data de competência
ou de pagamento. Regra do mês em `domain/projeto.ts` (`mesDoProjeto`, testado):
competência, senão pagamento, senão prazo.

## 2026-09-04 — Calendário integrado

O calendário só mostrava vencimentos de transação. Tarefa, prazo de
projeto e recorrência que ainda não virou lançamento ficavam de fora.

### Adicionado

- **Agenda com cinco fontes**: recebimento, pagamento, tarefa, entrega de
  projeto (`eloi_servicos.prazo`) e recorrência prevista (`proxima_cobranca`
  ainda não materializada — some quando a edge gera a transação).
  `domain/agenda.ts` (`itensAgenda`, `porDia`, `FORMA_AGENDA`).
- **Forma por tipo**, não só cor: círculo (dinheiro), quadrado (tarefa),
  losango (entrega), traço (previsto). Contorno = liquidado/concluído. Dia
  com pendência vencida ganha marca.
- **Filtro por tipo** na própria legenda; lente pessoal/empresa filtra
  dinheiro e não tarefa nem prazo.
- **Ação no item**: Receber/Pagar abre a baixa; Concluir/Reabrir tarefa
  num clique; entrega leva a Projetos; recorrência leva a Dinheiro.

## 2026-09-04 — Tarefas leves e prazo de entrega do serviço

Não havia onde anotar "ligar para a Vibra na quinta", e o serviço não tinha
data de entrega combinada — "atrasado" era impossível de detectar.

### Adicionado

- **Tarefas** (`eloi_tarefas`): título, prazo, prioridade (baixa/normal/
  alta), situação (aberta/em andamento/concluída/cancelada), cliente, marca
  e serviço opcionais. Sem subtarefa, responsável ou comentário — quem opera
  é uma pessoa. Painel em **Hoje** (6 mais urgentes, `?novo=1` abre o
  formulário) e na **ficha do cliente**; concluir/reabrir num clique.
  `domain/tarefas.ts` (`tarefasAbertas`: atrasadas → prazo → sem prazo,
  prioridade desempata). `eloi-gestao`: `tarefas.list/upsert/delete`.
- **Criar** (botão central) e **Ctrl+K** ganham "Tarefa".
- **Prazo de entrega** em serviço (`eloi_servicos.prazo`, campo "Entrega
  combinada" na folha). Projetos mostra "entrega dd/mm" ou "entrega venceu".
- **Precisa de você**: "serviço com prazo vencido e não concluído" vira
  decisão atrasada com ação "Ver projeto". Serviço sem prazo nunca fica
  atrasado por chute. `prazos()` passa a usar `prazo` (antes usava
  competência, que é "a que mês pertence", não "quando entrega").

### Regra

Pendência automática (sem NF, conta vencida, prazo vencido) **não vira
tarefa no banco** — é derivada em `domain/decisoes.ts`. Tarefa é o que o
dono decidiu fazer; a fila é o que o sistema detectou.

## 2026-09-04 — Conferência de saldo e importação de extrato CSV

Não havia como saber se o saldo do painel batia com o do banco, nem como
trazer um mês de extrato sem digitar linha a linha.

### Adicionado

- **Origem da transação** (`eloi_transacoes.origem`: manual · recorrencia ·
  parcelamento · importacao · ajuste) com backfill do que já se deduzia por
  `recorrencia_id`/`grupo_id`. Movimentações mostram "importado" e "ajuste
  de conferência" na linha.
- **Conferir saldo** no card da conta: data do extrato, saldo informado,
  saldo do painel naquela data (`saldoContaEm`), diferença explicada. Grava
  em `eloi_conferencias` (histórico, não correção). Opcional: criar
  lançamento de ajuste, sempre identificado (`origem=ajuste`). Nunca se
  altera lançamento para bater saldo.
- **Importar extrato** (CSV): escolher arquivo → colunas detectadas
  (data/descrição/valor, ajustáveis) → prévia linha a linha com situação
  (Nova · Já importada · Talvez já lançada · Inválida) → conta e contexto →
  importar só o marcado. `domain/importacao.ts`: `lerCsv`, `lerValor`
  (1.234,56 / 1234.56 / (12,00) / 12,00 D), `lerData`, `detectarColunas`,
  `classificar`. Chave `data|valor|descrição` única por conta
  (`importacao_chave`) torna reimportar idempotente também no banco.
  Extrato de cartão entra pendente (vai para a fatura); de conta, realizado.
- `eloi-financas`: `transacoes.importar` (≤500 linhas, revalida e pula
  chave repetida), `conferencias.registrar`; `bootstrap` devolve as últimas
  conferências.

### Fora de propósito

XLSX: exigiria biblioteca nova. Todo banco exporta CSV.

## 2026-09-04 — Onboarding financeiro; ciclo de fatura; recorrências legíveis

Instalação com zero contas mostrava um dashboard de zeros — e zero parece
resultado, não configuração faltando. O cartão mostrava fatura sem dizer
quando fecha; a recorrência não dizia categoria, conta nem desde quando.

### Adicionado

- **Configure seu financeiro** em Hoje e em Dinheiro: cinco passos com
  estado (contas → saldos iniciais → cartões (opcional) → categorias →
  lançamentos). Some sozinho quando o essencial existe.
  `domain/onboarding.ts` (`passosOnboarding`, `precisaOnboarding`),
  `routes/admin/Onboarding.tsx`.
- **Cartão**: fecha em / vence em / parcelado em aberto (quantas parcelas e
  quanto falta), e "limite não informado" em vez de "R$ 0,00 disponível".
  `domain/financeiro.ts`: `cicloFatura`, `parceladoAberto`.
- **Recorrência** mostra categoria · conta · contexto · desde · até, além
  da próxima geração. Editar continua mudando só o molde (D-21).

## 2026-09-04 — Fila de cobrança por prazo; baixa com conta e observação; reagendar

"A receber" e "A pagar" eram uma lista plana ordenada por vencimento: para
saber o que urgia, lia-se tudo. E a baixa não dizia em que conta o dinheiro
caiu nem por que veio pela metade.

### Adicionado

- **Faixas de prazo** nas abas A receber / A pagar: Vencidos · Hoje ·
  Próximos 7 dias · Ainda este mês · Depois · Sem vencimento. Faixa vazia
  não aparece; cada uma mostra quantidade e quanto falta.
  `domain/financeiro.ts`: `faixaDePrazo`, `agruparPorPrazo`, `ROTULO_FAIXA`.
- **Recortes** da fila: Vencidos, Sem NF (receber), Recorrentes (pagar),
  Parciais. "Sem NF" olha `eloi_servicos.nota_fiscal_id` do serviço ligado
  ao lançamento — não há coluna de NF na transação, de propósito (D-22).
- **Linha de cobrança** mostra cliente · marca · serviço · NF ok/sem NF ·
  conta, e "R$ X de R$ Y já recebido" quando parcial.
- **Registrar recebimento/pagamento** ganhou "caiu na conta" (quando difere
  da prevista) e observação datada, que se acumula no rodapé do lançamento.
  `transacoes.liquidar` aceita `conta_id` e `observacoes`.
- **Reagendar**: só o vencimento muda; o status volta a ser derivado no
  servidor (`transacoes.reagendar`). Vencida que ganha data futura deixa de
  ser vencida sem ninguém escolher.
- Linha nascida de recorrência tem atalho para a aba Recorrências.

## 2026-09-03 — Briefings completos no /admin; dois painéis estáticos aposentados

`/admin/briefings` só listava e vinculava: gerar convite e ler a resposta
ainda eram no `/painel-briefings`. Junto com orçamentos, era o último
bloqueador para desligar o painel antigo.

### Adicionado

- **Novo convite** na própria tela: nome, tipo de briefing, cliente
  cadastrado (opcional — muita conversa começa antes de existir cliente).
  Gera o link e mostra copiar, WhatsApp e abrir.
- **Ver resposta**: a resposta inteira, traduzida pelos dicionários portados
  para `lib/briefing-mapas.ts` (46 rótulos e 53 opções de e-commerce, 21
  rótulos e 19 opções de identidade, seções na mesma ordem). "Copiar tudo"
  gera o texto corrido para colar em conversa.
- **Resposta antiga** (tabelas legadas, sem token) usa a mesma folha — antes
  só o `/painel/` e o `/painel-ecommerce/` sabiam desenhar aquilo.
- **Reabrir** convite respondido: única forma de aceitar novo envio, já que
  `briefing-submit` recusa sobrescrita com 409. Limpa a resposta anterior.
- **Revogar / reativar** link: mata o token sem apagar a resposta.
  `revogado_em` já era respeitado pelo backend e pelo formulário — não havia
  como produzir o estado a não ser por SQL na mão.
- **Excluir** convite, com a consequência escrita (respondido leva a resposta
  junto; para só matar o link, revogar).
- `briefing-links`: actions `reabrir` e `revogar`.

### Nota sobre o briefing "Guia Viver Bem"

Aquele formulário grava a pergunta inteira em português como chave, e por
isso **nenhum painel conseguia exibir a resposta** — tudo virava travessão.
Tipo sem dicionário agora cai num bloco genérico com as chaves do próprio
JSON: feio, mas legível.

### Legado desligado

`vercel.json` redireciona permanentemente para o `/admin`:
`/painel-orcamentos`, `/orcamento-inteligente` e `/painel-briefings`.
`assets/eloi-admin/nav.js` aponta direto para as telas novas.

**`/painel/` e `/painel-ecommerce/` continuam no ar de propósito.** A camada
analítica deles não foi portada: 36 cores nomeadas, as 10 regras de
`pendencias()`, o `gerarBrief()` e as 10 regras de `recomendar()`. Redirecionar
agora perderia isso sem substituto. Decidir portar ou descartar é assunto
próprio.

## 2026-09-03 — Propostas dentro do /admin

Criar e editar proposta só existia em `/painel-orcamentos`, estático, fora do
painel — o bloqueador registrado desde 2026-08-05.

### Adicionado

- **`/admin/orcamentos`**: lista com indicadores (aguardando, aprovadas,
  vencidas, rascunhos), filtro por situação e cliente, busca.
- Criar, editar, **duplicar** (a cópia nasce rascunho), excluir. Marcar
  enviada, aprovar, recusar, copiar o link do cliente, criar o projeto quando
  o trigger não criou.
- Editor com itens em linha, catálogo com quantidade, complexidade, urgência e
  desconto — total recalculado a cada tecla por `domain/orcamento.ts`, com
  espelho de "como o cliente vê". O catálogo distingue "falhou ao carregar"
  (botão desabilitado, com explicação) de "vazio", como o painel antigo já
  fazia.
- **Vencida** é derivada de `updated_at`; "Renovar validade" regrava o status,
  o que empurra a data.
- `api.ts`: `criar`, `remover`, `catalogo`, `salvarCatalogo`,
  `removerCatalogo`, `gerarServico`.

### Alterado

- Nav: Orçamentos entra na primária; Calendário desce para ferramentas — o
  inventário limita a primária a 7 destinos.

## 2026-09-03 — Excluir, cancelar ou arquivar: uma regra só

Não havia critério. Transação tinha cancelar e excluir; serviço não tinha
nada (removê-lo pedia SQL na mão); cliente com histórico não podia ser
apagado **nem** tirado da carteira; marca não tinha como ser editada ou
encerrada. A regra passa a ser: **excluir é para engano recente; o que tem
histórico se arquiva, encerra ou cancela.**

### Alterado

- **Cliente**: botão Arquivar/Reativar na ficha (`arquivado_em`, migração
  `2026-09-03-cliente-arquivado.sql`). Sai da carteira e o histórico fica
  inteiro. A lista esconde arquivados, com "Ver arquivados · N" quando
  existem. `clientes.delete` continua só para cliente sem serviço, agora
  dizendo quantos serviços impedem e que o caminho é arquivar.
- **Marca**: editar pela ficha, incluindo "marca encerrada" (some da escolha
  em serviço novo; serviços existentes não mudam). Excluir só aparece para
  marca sem serviço nenhum — o servidor recusa o resto com 409.
- **Contato**: excluir na ficha. Contato não tem histórico financeiro
  pendurado, então some de verdade.
- **Serviço**: excluir na linha de Projetos, com o servidor recusando serviço
  com nota fiscal ou já pago (commit anterior).

### Ordem de publicação

Migração antes de `npm run edges:deploy -- eloi-gestao`.

## 2026-09-03 — Contatos do cliente

`eloi_clientes.contato` é um texto livre para "e-mail, WhatsApp ou nome de
quem responde" — um campo para três coisas, e um só por cliente. A F2 tem
uma pessoa por marca.

### Adicionado

- **`eloi_contatos`** (migração `2026-09-03-contatos.sql`): nome, função,
  e-mail, telefone, WhatsApp, observação, marca opcional, principal, ativo.
  Índice único parcial garante **um principal por cliente**; `contatos.upsert`
  rebaixa o anterior em vez de deixar o banco recusar. Marca de outro cliente
  é recusada. Excluir apaga de verdade — contato não tem histórico financeiro.
- **Ficha do cliente**: painel "Contatos" com copiar e-mail, copiar telefone e
  abrir WhatsApp (prefixo 55 quando o número vem sem código do país).
- `eloi-gestao`: `contatos.list/upsert/delete`.

Deliberadamente pequeno: é agenda, não CRM. Sem funil, sem histórico de
interação, sem dono do relacionamento — quem opera é uma pessoa só.
`eloi_clientes.contato` **não sai** agora: `/gestao` e a folha do cliente
ainda leem. Sai junto com `/gestao`.

### Ordem de publicação

Migração antes de `npm run edges:deploy -- eloi-gestao`.

## 2026-09-03 — Nota fiscal passa a ser a fonte única, cobrindo vários serviços

Existiam duas verdades sobre nota: `eloi_servicos.nf_numero` (43 serviços, o
que Projetos e a fila "Precisa de você" liam) e `eloi_notas_fiscais` (a tela
Notas, vazia). Anexar um PDF numa não fazia o "Sem nota fiscal" sumir na
outra. A migração de hoje uniu as duas; este commit faz as telas usarem a
fonte única.

### Alterado

- **`nf.upsert`** aceita `servico_ids`: a nota grava quais serviços cobre.
  `servico_ids` é retirado do objeto antes do upsert (não é coluna — passar
  junto fazia o Postgres recusar a linha inteira). Serviço de outro cliente é
  recusado. Desvincula quem saiu da lista e vincula quem entrou; o espelho
  `nf_numero` é do trigger nos dois casos.
- **`nf.upsert`** traduz a violação do índice único de número para "já existe
  uma nota com o número N" (409), em vez de erro cru do Postgres.
- **`nf.list`** devolve os serviços de cada nota — uma consulta para a página
  inteira, não uma por nota.
- **`nf.remover`** limpa `nota_fiscal_id`/`nf_numero` dos serviços antes de
  apagar. A FK é `SET NULL`: sem isso o serviço ficava espelhando o número de
  uma nota que não existe mais.
- **Tela Notas**: "Serviços concluídos sem nota" passa a olhar
  `nota_fiscal_id`, não o espelho nem o vínculo 1:1 antigo. Filtro de mês
  vira opcional (desligado) — as 42 notas do backfill são de fevereiro a
  julho e a tela abria vazia. Cada linha mostra os serviços cobertos.
- **Folha da nota**: seleção múltipla de serviços do cliente, com "só os que
  ainda não têm nota" ligado por padrão, soma dos escolhidos e atalho para
  usar a soma como valor da nota.
- **`NotaFiscal.servico_id`** marcado como legado no tipo: sempre nulo.

### Ordem de publicação

`npm run edges:deploy -- eloi-financas` antes do push.

## 2026-09-03 — Projetos passa a mostrar o trabalho inteiro; marca vira escolha, não texto

A tela Projetos cortava a lista pelo mês do painel. Como 43 dos 59 serviços
têm competência de fevereiro a julho, ela mostrava só o mês corrente — era a
causa principal da sensação de que o sistema estava desorganizado. E marca
("Vibra", "ASUS") era texto livre digitado a cada serviço.

### Alterado

- **Projetos**: o mês deixa de cortar por padrão. Caixa "Mostrar só o mês
  selecionado", desligada, com o seletor de mês ao lado. O `mes` do store
  não muda — Dinheiro, Notas, Calendário e Relatórios continuam lendo ele.
- **Projetos**: cliente, marca e etapa viram `<select>` (eram 6 pílulas de
  etapa; o inventário manda virar menu acima de 4). Sobram três pílulas de
  pendência: sem valor, sem nota, entregue e não pago. Contador de
  "N de M projetos" abaixo dos filtros.
- **Projetos**: agrupamento em dois níveis, cliente → marca, com total e
  contagem por marca. Cabeçalho de marca só aparece quando há mais de uma.
- **Projetos**: valor editável na própria linha para serviço não pago —
  sair do campo grava. É como os 11 serviços sem valor saem do caminho sem
  abrir folha um por um. Excluir serviço direto na linha, com `FolhaExcluir`.
- **Folha do serviço**: "Marca ou sub-cliente" (texto livre) vira `<select>`
  das marcas do cliente, com "+ Nova marca" abrindo `FolhaSubCliente`. Trocar
  de cliente limpa a marca — marca de outro cliente é recusada pelo banco.
- **Folha do serviço**: campo "Número da NF" sai. Quem define o número é a
  nota fiscal (D-22); o campo do serviço é espelho por trigger. A folha mostra
  a NF vinculada e aponta para a tela Notas fiscais.
- **Ficha do cliente**: painel "Marcas atendidas" com total, quantidade e
  pendências por marca, e botão de cadastrar.

### Adicionado

- `eloi-gestao`: `subclientes.list/upsert/delete` (delete recusa marca com
  serviço — desative), `servicos.valores_lote` (até 100 por vez, ignora
  serviço pago no servidor).
- `servicos.upsert` aceita `sub_cliente_id`/`nota_fiscal_id` e **para** de
  gravar `sub_cliente` e `nf_numero`: espelho tem um dono só, o trigger.
  Gravar valor à mão limpa a sugestão pendente do portal — sem isso o serviço
  ficava marcado como "cliente sugeriu" para sempre.
- `servicos.delete` recusa serviço com nota fiscal (409) ou já pago (409).
  Excluir é para engano recente; o resto tem histórico.

### Ordem de publicação

`npm run edges:deploy -- eloi-gestao` **antes** do push. Se o painel subir
primeiro, a lista de marcas volta vazia (tem `catch`) mas nenhuma marca pode
ser escolhida ou criada.

## 2026-09-03 — Sub-cliente vira entidade; nota fiscal vira fonte única (migração)

Só banco, nenhuma tela muda — o painel atual continua funcionando igual
depois de aplicar. Detalhe e motivo em `docs/DECISIONS.md` D-18 a D-22.

### Adicionado

- **`eloi_sub_clientes`** + `eloi_servicos.sub_cliente_id`. Backfill cria uma
  linha por texto distinto de `sub_cliente` (8 na F2); "F2 EXPERIENCE" dentro
  da F2 é trabalho direto → sem vínculo, texto limpo.
- **`eloi_servicos.nota_fiscal_id`** (1 nota : N serviços). Backfill cria 42
  notas `emitida` em `eloi_notas_fiscais` a partir dos 43 `nf_numero` (valor =
  soma dos serviços, competência = a menor) e vincula cada serviço.
- **Triggers de espelho**: `sub_cliente` e `nf_numero` continuam preenchidos
  (por trigger, não pela edge) porque `/gestao`, `domain/decisoes.ts`,
  `dashboard.stats` e o portal ainda leem. Id de sub-cliente de outro cliente
  é rejeitado no banco. Mudar `numero` da nota propaga pros serviços.
- Índice único parcial em `eloi_notas_fiscais.numero`.
- A migração confere a si mesma e aborta a transação se sobrar serviço com
  texto sem id ou `nf_numero` sem nota.
- Migração: `2026-09-03-sub-clientes-e-nota-1n.sql`. **Aplicar antes** de
  qualquer código da FASE 2 (subclientes na UI, nota cobrindo N serviços).

## 2026-09-03 — Sessão ganha teto de 30 dias; sessões e tentativas mortas passam a ser apagadas

Sessão de admin e de portal só deslizava: cada chamada empurrava
`expires_at` 12 h pra frente, sem teto. Token usado toda semana nunca morria
— vazou, valia pra sempre. E nada apagava linha de `admin_sessions`,
`portal_sessions` nem `portal_login_ip_attempts` (40 linhas acumuladas sem
nenhuma decidir mais nada).

### Alterado

- **`_shared/auth.ts`**: `sessaoValida` (inatividade 12 h **e** teto de 30
  dias desde `created_at`) e `proximaExpiracao` (desliza, mas nunca além do
  teto) — regra pura, com teste. `requireAdmin`/`requireCliente` usam as
  duas; sessão inválida encontrada é apagada na hora. O `verifyAdminToken`
  do `admin_preview` (portal-cliente) passa a aplicar a mesma regra — antes
  ignorava qualquer teto.
- **Faxina oportunista** (`faxinarSessoes`): no login bem-sucedido, cada
  edge apaga da própria tabela o que expirou ou passou do teto;
  portal-cliente também apaga `portal_login_ip_attempts` com mais de 24 h
  (o admin já fazia a dele). Sem cron.
- **Precisa de deploy** (`admin-auth`, `portal-cliente` e toda edge que
  importa `_shared/auth.ts`: `eloi-gestao`, `eloi-financas`, `orcamentos`,
  `briefing-links`, `get-briefings`, `get-ecommerce-briefings`). Sem
  migração: `created_at` já existe nas duas tabelas.

## 2026-09-03 — Briefing respondido não se sobrescreve; IP de throttle vem de um lugar só

`briefing-submit` (público) aceitava um segundo POST no mesmo token e trocava
`raw` sem perguntar — link vazado ou reenvio acidental apagava o que o
cliente já tinha mandado. Também não tinha limite nenhum por IP. E
`portal-cliente` ainda lia o **primeiro** elemento de `X-Forwarded-For` (o que
o cliente escreve), mesmo furo já corrigido no `admin-auth` em 08-07.

### Corrigido

- **`briefing-submit`**: token com `status = 'respondido'` responde 409 e não
  grava. Guarda de corrida no `update` (`.neq status respondido`). Reabrir
  vira ação de admin (entra com a tela de briefings no `/admin`, FASE 3).
- **`briefing-submit`**: throttle por IP, 10 envios / 15 min, falha fechada
  igual ao admin (contador indisponível → 503, não "zero"). Tabela própria
  `briefing_submit_ip_attempts` (migração `2026-09-03-briefing-submit-ip-throttle.sql`)
  — não divide contador com o login do portal. Faxina de >24h no sucesso.
- **`_shared/ip.ts`** (`ipDaRequisicao`): último elemento de `X-Forwarded-For`,
  com teste. `admin-auth` e `portal-cliente` passam a chamar daqui — uma
  implementação, não duas divergindo.
- Formulários de briefing continuam mostrando "enviado" quando o Formspree
  aceita mesmo que o banco responda 409 — o backup por e-mail chega ao dono,
  então o dado não se perde. Mensagem específica de "já respondido" no
  formulário fica pra quando a tela de briefings for refeita.
- **Precisa de migração + deploy** (`briefing-submit`, `portal-cliente`,
  `admin-auth`).

## 2026-09-03 — `release:check` e Configurações → Sistema: saber se produção é o repo

Em 2026-08-28 o repositório ficou 9 commits à frente das edges em produção
sem nenhum sinal — a Vercel publicou o `/admin` novo falando com edge velha.
Já tinha acontecido o inverso em 2026-07-27. Nada no fluxo detectava.

### Adicionado

- **`npm run release:check`** (`scripts/release-check.mjs`): roda `verify` e
  falha se há alteração não commitada em arquivo que publica, se `app/dist`
  não é o build de `app/src` (build é determinístico; compara por `git
  status` após buildar), ou se alguma edge mudou desde o último deploy
  registrado. Avisa sobre migrações novas, commits não enviados e arquivos
  soltos.
- **`edge-functions/DEPLOYS.json`**: commit + data do último deploy de cada
  edge. `deploy-edges.mjs` passa a gravar ali a cada deploy (commite junto).
  Estado inicial reconstruído cruzando `updated_at` do Supabase com o git log.
- **Configurações → Sistema**: domínio ativo, hash da fonte do painel, última
  migração no repositório e o registro de deploy das edges. Tudo injetado em
  build via `define` do Vite — **sem** commit hash nem data de build, de
  propósito: mudariam o `dist` a cada commit e o `release:check` falharia com
  árvore limpa. Versão do painel = hash do conteúdo de `app/src`.

## 2026-08-28 — Wordmark corrigido; portal deixa cliente corrigir valor com observação

Wordmark (`assets/eloi-admin/wordmark.svg`) ainda desenhava "ELOI DESIGN
STUDIO" em 3 linhas — débito registrado no `CLAUDE.md` desde 2026-08-05
(nome renomeado, arte nunca foi re-letrada). Aba Pendências do portal também
só deixava o cliente digitar valor pra serviço **sem** valor — um já
definido (`valor_cents > 0`) aparecia travado, sem como a F2 corrigir nem
deixar contexto.

### Alterado

- **Wordmark**: removida a linha "DESIGN" (6 paths vetoriais) e a linha
  "STUDIO" subiu no lugar — cirurgia geométrica no SVG existente (deletar +
  deslocar coordenadas), não redesenho de letra à mão. Resultado: "ELOI /
  STUDIO" em 2 linhas, mesma arte original, `viewBox` ajustado. Fecha o
  débito do `CLAUDE.md`.
- **Portal · Pendências**: toda linha (com ou sem valor) ganha campo de
  valor editável + campo de observação opcional. Corrigir um valor já
  definido não sobrescreve `valor_cents` direto — vira `valor_sugerido_cents`
  como qualquer sugestão, o dono confere e aprova (mesmo fluxo do commit
  `d8f9499`, só habilitado em mais linhas).
- **`eloi_servicos.valor_sugerido_observacao`** (nova coluna, migração
  `2026-08-28-servico-valor-sugerido-observacao.sql`): observação do cliente
  junto da sugestão. Coluna dedicada — não reaproveita `observacoes` (nota
  interna do estúdio, item 0.5 do Horizonte 0), pra não colidir escrita do
  cliente com anotação do dono. Limpa junto ao aprovar/rejeitar, igual
  `valor_sugerido_em`. `Projetos.tsx` mostra a observação junto do valor
  sugerido, antes do dono decidir.
- **Precisa de migração + deploy** (`eloi-gestao`, `portal-cliente`) pra
  valer em produção.

## 2026-08-28 — Orçamento em rascunho para de vazar pro cliente

`portal-cliente.ts` (`orcamentos.list`) não filtrava `status` — o portal
desenhava "Ver proposta completa" pra toda linha, inclusive rascunho.
`orcamentos.ts` (`public_get`, usado pelo link da proposta) também aceitava
qualquer status. Preço provisório e itens ainda em construção chegavam ao
cliente antes do estúdio decidir enviar — com a F2, que é quem define o
valor de cada serviço, isso entrega posição de negociação.

### Corrigido

- `portal-cliente.ts` · `orcamentos.list` exclui `status = 'rascunho'`.
- `orcamentos.ts` · `public_get` devolve "não encontrado" (mesmo caminho de
  token revogado, D-7) quando o orçamento do token ainda é rascunho.

Fecha o Horizonte 0 (docs/historico/ROTEIRO-SISTEMA-2026-08-28.md) — 8 itens, 8 commits.

## 2026-08-28 — Ações de um clique param de falhar em silêncio

Cinco pontos chamavam a edge sem `try/catch`: cancelar/reabrir lançamento e
pausar/encerrar recorrência (`Dinheiro.tsx`), ativar/desativar conta
(`Config.tsx`), encerrar meta (`Relatorios.tsx`) e excluir — usado por
`Entregas`, `Arquivos`, `Notas` e `Dinheiro` via `FolhaExcluir`. Sessão
expirada ou rede caída: a promessa rejeita, a tela não muda, nenhuma
mensagem — a pessoa clica de novo achando que não pegou.

### Corrigido

- `FolhaExcluir` (`folhas.tsx`) ganha `catch` + mensagem inline — conserta as
  quatro telas que a usam de uma vez só, sem tocar em cada uma.
- `Dinheiro.tsx`, `Config.tsx`, `Relatorios.tsx`: `try/catch` nos handlers
  restantes, toast de erro (`Aviso` já tinha `tipo:'erro'`, sem uso — mesmo
  padrão do item 0.4).
- **Fora do escopo, deliberado:** o ROTEIRO sugere um utilitário
  `executar(acao, aoErrar)` compartilhado pelos cinco pontos. Cada handler já
  segue o padrão try/catch usado no resto do `admin/` (inclusive o que acabou
  de entrar no item 0.4); um wrapper novo só pra encurtar três linhas em cinco
  lugares diferentes é abstração sem necessidade.

## 2026-08-28 — Editar lançamento cancelado não ressuscita mais ele

`FolhaTransacao.tsx` nunca manda `status` no payload de edição (correto — quem
deriva status é o servidor), mas `eloi-financas.ts` (`transacoes.upsert`) usava
`t.status || statusPorValor(...)`, e sem `t.status` **sempre** recalculava do
zero. Cancelar uma despesa de R$ 2.000 e depois só corrigir a descrição fazia
ela voltar como "Vencido" e os R$ 2.000 reentrarem no resultado, sem aviso.

### Corrigido

- `transacoes.upsert` já buscava a linha anterior pra preservar
  `recebido_cents`; passa a usar esse mesmo `anterior` pra preservar
  `status = 'cancelado'` também, a menos que o request explicite outro
  status. Reabrir continua sendo só via `transacoes.cancelar` (`reabrir:
  true`), que já existia e não muda.
- Sem teste de handler: mesma lacuna dos itens 0.4/0.8 — a camada de handler
  das edges não tem harness de teste hoje (registrado como item próprio no
  Horizonte 4 do ROTEIRO). `deno check` + os 16 testes de `_shared/` passam.

## 2026-08-28 — Editar serviço não apaga mais as observações

`eloi-gestao.ts` (`servicos.upsert`) gravava `observacoes: s.observacoes || null`
sempre, inclusive no UPDATE — e `FolhaServico` não tinha esse campo, então
nunca enviava. Abrir "Editar", não mudar nada e salvar zerava a coluna, nos
59 serviços vindos do painel legado.

### Corrigido

- `servicos.upsert` só grava `observacoes` quando o corpo manda a chave
  (mesmo padrão já usado por `nf_arquivo_url`) — campo ausente preserva o
  valor atual.
- `FolhaServico` ganha o campo (textarea, `CampoTexto`), então agora tem
  como editar observações pelo painel novo.

## 2026-08-28 — Aprovar orçamento não falha mais em silêncio (e não zera dado)

`Projetos.tsx` mandava `{id, status:'aprovado'}` pro `orcamentos.ts` update.
`exigeCliente` lia `cliente_id` **do corpo enviado**, que não veio, e barrava
com 400 — o único caminho orçamento→projeto do painel nunca funcionava, e a
chamada não tinha `catch`, então nada aparecia na tela. Explica o dado real:
nenhum dos 59 serviços tem `orcamento_id`.

`update` também fazia substituição total (`?? null`, `?? []`, `?? 0`) usada
como patch — corrigir só o `exigeCliente` teria trocado o bug silencioso por
perda de dado de verdade: `{id, status}` sozinho já apagaria itens, valor e
cliente do orçamento.

### Corrigido

- `orcamentos.ts` · `update` vira patch de verdade: busca o orçamento atual e
  usa o valor existente pra todo campo ausente no corpo. `exigeCliente` passa
  a validar o resultado já mesclado, não o corpo cru.
- `Projetos.tsx` · `aprovar`, `aprovarSugestao` e `rejeitarSugestao` ganham
  `try/catch` com toast de erro (`Aviso` já suportava `tipo:'erro'`, não
  usado em lugar nenhum até agora).
- **Precisa de deploy** (`npm run edges:deploy -- orcamentos`) pra valer em
  produção — feito ao final, junto dos outros itens deste horizonte.

## 2026-08-28 — Digitar `1234.56` não vira mais R$ 123.456,00

`centsDeBRL` (`app/src/lib/dinheiro.ts`) apagava tudo que não fosse dígito ou
vírgula — o ponto sumia (`"1234.56"` virava `123456` → R$ 123.456,00) e o
sinal de menos também (`"-500,00"` virava R$ 500,00, positivo — conta em
cheque especial nascia errada). É a função usada por todo campo de dinheiro
do painel.

### Corrigido

- `centsDeBRL` passa a tratar ponto como decimal quando não há vírgula, e
  preserva o sinal de menos.
- **Fora do escopo, deliberado:** o ROTEIRO também sugere ecoar o valor
  formatado embaixo do campo enquanto se digita — mexe nos 6 pontos que usam
  a função (`folhas.tsx`, `FolhaTransacao.tsx`, `Notas.tsx`, `Relatorios.tsx`,
  `Dinheiro.tsx`), sem componente de input de dinheiro compartilhado hoje.
  Fica pra quando esse componente existir, pra não duplicar o eco em seis
  lugares.

## 2026-08-28 — Portal não entrega mais rascunho

`portal-cliente.ts` tinha a action `entregas.list`, que fazia `storage.list()`
cru na pasta do cliente e devolvia **todo** arquivo que encontrasse — sem
checar `status`. `materiais.list`, que filtra `status = 'publicado'`, existia
e nunca era chamada. Resultado: "Publicar"/"Despublicar"/"Excluir" em
`/admin/entregas` só escreviam em `eloi_materiais`, sem efeito nenhum no que
o cliente conseguia baixar — rascunho já era baixável, despublicar não tirava
nada.

### Corrigido

- `portal/index.html` (`renderArquivos`) passa a chamar `materiais.list`.
- Action `entregas.list` **removida** de `portal-cliente.ts` — não só o front
  parou de chamá-la: a rota em si saía do ar, porque continuar existindo era
  furo de acesso direto à API. **Precisa de `npm run edges:deploy --
  portal-cliente` pra valer em produção.**

## 2026-08-28 — Painel parava de abrir em 1º de setembro

`app/src/lib/financas-store.tsx:89` colava `-31` no fim de todo mês pra montar
o fim da janela de transações (`deslocarMes(mes, 12) + '-31'`). Em fevereiro,
abril, junho, setembro e novembro isso gera uma data que não existe
(`2027-09-31`). A edge só valida formato, não calendário
(`eloi-financas.ts:39`), então o literal passava e o Postgres recusava a
consulta — `transacoes.list` caía com 500, o store pegava no `catch` e
**todas** as telas do `/admin` mostravam o painel de erro. Ia estourar em
2026-09-01.

### Corrigido

- Novo `ultimoDiaDoMes()` em `financas-store.tsx` calcula o último dia real do
  mês em vez de assumir 31. `de`/`ate` da janela de transações passam a usar
  data sempre válida. Sem mudança de edge, sem deploy — o filtro continua
  `lte` do lado do servidor.
- Teste novo (`financas-store.test.ts`) cobre os cinco meses que quebravam e
  varre os 12 meses do ano pra garantir que a janela de 12 meses à frente
  nunca gera data inválida.

## 2026-08-28 — KV atualizado chega nas páginas estáticas

`assets/eloi-admin/admin.css` ainda definia o sistema visual antigo (roxo
`#5A189A`, fundo claro, fonte carbona-variable, sombras decorativas) — 14
páginas estáticas dependiam dele: portal do cliente, os 4 briefings, os 3
orçamentos, `/marca` e os painéis legados `/gestao` e `/painel-*`. `/admin`
(SPA React) e a home já estavam no KV atual; o resto do site não.

### Alterado

- **`assets/eloi-admin/admin.css` reescrito** com os tokens do KV aprovado
  (mesma fonte de `app/src/ui/tokens.css`): fundo `--pagina`/`--chao`, roxo
  `#7D2AE8`, lima, coral, azul, Archivo + Manrope, sem sombra decorativa
  (elevação por tom), foco em Lima. Nomes de variável antigos (`--brand`,
  `--bg`, `--ink`, `--good`/`--warn`/`--bad` etc.) viraram alias pros tokens
  novos, pra não quebrar página que ainda não foi tocada.
- **14 páginas migradas**: portal, briefing, briefing-ecommerce,
  briefing-guia-viver-bem, briefing-solarium, orcamento,
  orcamento-precampanha (+ versão cliente), marca, gestao, painel,
  painel-briefings, painel-ecommerce, painel-orcamentos. Cor/tipografia/
  espaço/sombra/raio revisados; `<script>` de cada página não foi tocado.
- **`gestao` e `painel-orcamentos`** — únicas implementações reais de "gerar
  senha do portal" e "criar/editar proposta" — passaram por revisão adversarial
  dedicada confirmando que a função não foi afetada, só a aparência.

### Fora do escopo (decisão consciente)

- Easings de animação "bounce" pré-existentes, texto/copy dos formulários,
  iconografia por-página — nada disso é cor/tipografia/espaço/sombra/raio.
- `orcamento-precampanha/*` ainda usa os nomes de variável antigos (via alias)
  em vez dos novos diretamente — visual correto, nome pendente de padronização.
- Wordmark (`assets/eloi-admin/wordmark.svg`) continua letrando "ELOI Design
  Studio" — débito de design já registrado, não é CSS.

## 2026-08-07 — O site institucional existe

Até aqui a home era um card com um botão "Preencher Briefing" e nada mais: sem
projetos, sem serviços, sem processo, sem contato além de um e-mail — e sem
`description`, Open Graph, `robots.txt` ou `sitemap.xml` em página nenhuma. Quem
buscava pelo estúdio não achava, e quem recebia o link via um retângulo cinza.

### Adicionado

- **`/` virou o site do estúdio**, implementando o comp aprovado
  `eloi-handoff/references/Site Eloi 2026.dc.html`: topo com proposta, marcas
  atendidas, serviços, processo em quatro etapas, projetos, contato e rodapé.
  KV escuro, Archivo + Manrope, tokens do handoff — **sem carregar o CSS do
  painel**, que era o que a home antiga fazia.
- **`robots.txt`** — vitrine liberada; painéis, portal, entregas nominais e
  briefings feitos sob medida bloqueados. Material de cliente não é resultado de busca.
- **`sitemap.xml`** com as três páginas de vitrine.
- **`assets/og-eloi.png`** (1200×630) montada com o wordmark vetorial da marca.
- **`description` + Open Graph** em `/`, `/briefing/` e `/briefing-ecommerce/`;
  **`noindex`** nas páginas internas.
- **JSON-LD `ProfessionalService`** na home, com e-mail, telefone e ano de fundação.

### Decisões de conteúdo

- **Só um número na vitrine** ("7 anos de estúdio"). O comp trazia mais três
  (40 peças/mês, 12 clientes ativos, 3 entregas/semana) que não foram confirmados —
  número de vitrine é o tipo de coisa que cliente confere.
- **Marcas atendidas: F2 Experience e Sweet & Coffee Week.** As outras do comp
  saíram por falta de confirmação.
- **Os espaços de imagem são grafismo do KV, não moldura vazia** — proposital até
  as fotos dos projetos existirem.
- ⚠️ **A copy dos dois cards de projeto veio do comp e não foi conferida** com o
  escopo real de cada trabalho. Revisar antes de divulgar o link.

### Acessibilidade

- Alvos de toque ≥ 44 px (a marca do topo e o link de seção precisaram de ajuste),
  skip link, foco visível, `prefers-reduced-motion`, hierarquia de headings sem
  saltos. Único alvo abaixo de 44 px é o link "portal" dentro de uma frase —
  exceção prevista para link em bloco de texto.

## 2026-08-07 — A área do cliente passa a ser operável pelo painel novo

Três ações que só existiam no painel estático `/gestao` agora estão no `/admin`.
Até aqui, atender um cliente do começo ao fim exigia dois painéis.

### Adicionado

- **Gerar a senha do portal na ficha do cliente.** Painel "Área do cliente", com o
  estado do acesso e o botão. A senha aparece uma vez, com botão de copiar — o
  banco guarda só o hash PBKDF2, então não há onde consultá-la depois.
- **Enviar material para o cliente pelo painel** (`Entregas` → "Nova entrega", ou
  direto da ficha do cliente). Arquivo, categoria, título, versão e a decisão de
  publicar. **Rascunho é o padrão:** subir não é a mesma decisão que liberar.
- **Publicar e despublicar da própria lista de entregas**, sem abrir a folha — é a
  ação mais repetida no dia de entrega.
- **Anexar o PDF da nota fiscal** na folha de NF, com substituição e link para ver
  o arquivo atual. O painel continua **não emitindo** nota: guarda a que já foi
  emitida fora dele.
- **`entregas.view_url` na edge `eloi-gestao`** — leitura assinada do bucket
  `eloi-entregas` pelo lado admin, que não existia. (O portal já tinha a dele, com
  checagem de dono.)

### Corrigido no mesmo dia (revisão adversarial do que acabou de ser escrito)

- **Publicar uma entrega apagava a descrição do material e o vínculo com o
  serviço.** `materiais.upsert` montava o UPDATE com o objeto inteiro, então
  campo ausente no corpo virava campo zerado no banco — e o botão "Publicar" da
  lista manda só `{id, status}`. A descrição apagada é a que o cliente lê no
  portal. O UPDATE agora é patch parcial: só entra a chave que veio.
- **"Substituir arquivo" não substituía nada.** O binário novo subia, a tela
  dizia "salvo", `path` não estava no UPDATE e o cliente seguia baixando o
  arquivo antigo — sem erro em lugar nenhum, que é o pior tipo de falha.
- **Despublicar não limpava `published_at`**, e a linha ficava "Rascunho ·
  publicado em 07/08".
- **Botão "Ver" na lista de entregas.** `entregas.view_url` tinha sido criada
  sem nenhum consumidor: dava para publicar um arquivo para o cliente e não ter
  como conferir o que foi publicado, a não ser entrando no portal dele.
- **Descrição vazia grava `NULL`**, não string vazia.

### Nota

- `/gestao` deixou de ter função exclusiva e está pronto para sair. **`/painel-orcamentos`,
  `/painel-briefings`, `/painel` e `/painel-ecommerce` continuam necessários**: criar
  proposta, gerar convite de briefing e ler o que o cliente respondeu ainda não
  existem no `/admin`.

## 2026-08-07 — Login do painel deixa de ser derrubável de fora

### Corrigido

- **Qualquer pessoa na internet conseguia trancar o painel por 15 minutos.** O
  throttle do login admin contava as falhas numa linha única (`admin_login_seguranca`)
  e a 5ª bloqueava o login inteiro — não o autor das tentativas. Como a edge
  `admin-auth` responde a qualquer requisição e o CORS era `*`, bastavam cinco
  POSTs com senha errada, de qualquer lugar, para o dono ficar de fora. E de novo
  a cada cinco POSTs.
  Agora a contagem é **por IP** (`admin_login_ip_attempts`, mesmo desenho de
  `portal_login_ip_attempts`): 5 tentativas por IP em 15 minutos. Um limite global
  de 300 por janela ficou só como rede de segurança contra abuso distribuído —
  folgado o bastante para nunca pegar uso normal.
- **Login bem-sucedido zera as tentativas daquele IP.** Sem isso, um dia de
  trabalho normal (outro navegador, sessão expirada, celular) empurraria o dono
  para o próprio limite.
- **Senha do admin comparada em tempo constante.** A comparação com `!==` saía no
  primeiro byte diferente.

### Mudado

- **CORS da `admin-auth` deixou de ser `*`.** Só produção e o dev local
  (`localhost:5207`) recebem `Access-Control-Allow-Origin`. Não protege contra
  `curl` — nada em CORS protege — mas tira do ar o cenário de uma página qualquer
  usar o navegador de terceiros para martelar o login. Sem curinga para preview da
  Vercel de propósito: `.vercel.app` é espaço compartilhado.

### Corrigido no mesmo dia (revisão adversarial)

- **O throttle falhava aberto.** `count` nulo — tabela inexistente porque a
  migration não foi aplicada, banco fora do ar, RLS alterada — era lido como
  "zero tentativas" e o login passava. Ou seja: fazer o deploy da function sem
  rodar o SQL deixaria o painel sem proteção alguma, funcionando normalmente,
  sem sinal para ninguém. Agora responde **503** e não deixa tentar.
- **O IP vinha do lado errado do `X-Forwarded-For`.** O primeiro elemento é o
  que o cliente mandou — texto livre que um atacante rotaciona para nunca somar
  cinco tentativas no mesmo "IP". Passou a usar o último, escrito pela borda.
  (`portal-cliente.ts` tem o mesmo problema; fica para outro commit.)

### Obsoleto

- **`admin_login_seguranca`** não é mais lida nem escrita por nenhuma function.
  Tabela mantida com `comment` explicando a condição de saída (drop depois de
  2026-09).

## 2026-08-05 — Auditoria, limpeza e renomeação para ELOI Studio

### Renomeado

- **O projeto passou a se chamar ELOI Studio** (técnico `eloi-studio`). Título das
  páginas, `manifest.json`, PWA do painel, `package.json`, assinatura `<Marca />`,
  `alt`/`aria-label` de logo, rodapés e documentação.
- **Não** renomeados, de propósito: tabelas `eloi_*`, edge functions, buckets,
  domínio, repositório GitHub e variáveis de ambiente — identificadores externos.
- ⚠️ O wordmark **desenhado** ainda letra "ELOI Design Studio". São curvas de SVG;
  re-letrar é trabalho de design.

### Removido

- **`/admin-app/`** — SPA React 18 substituída pelo painel atual. Nenhum consumidor
  além dos próprios rewrites. `vercel.json` agora redireciona `/admin-app*` →
  `/admin` com 301, então link antigo continua funcionando.
- `assets/eloi-admin/periodo.js` — perdeu o único consumidor quando o hub estático
  `/admin` saiu do repositório.
- `assets/fonts/Juturu-VariableVF.woff` — sem `@font-face`, `<link>` ou qualquer
  referência. As fontes em uso são Archivo e Manrope.

### Corrigido

- **`deno check` estava quebrado** e o CI roda esse comando: `jsr:@supabase/supabase-js@2`
  passou a puxar uma dependência npm de tipos. Resolvido com `deno.json`, **sem
  tocar em nenhuma edge function** — o repositório precisa continuar idêntico ao
  que está deployado.
- **Lint com 1091 avisos** que vinham do `dist/` commitado e escondiam qualquer
  aviso real. `dist/` ignorado; e a regra de Fast Refresh desligada nos 3 arquivos
  que sempre a disparam. A saída do lint agora é vazia.
- **Hex solto em `.tsx`** (`'#7D2AE8'`, duas vezes em `folhas.tsx`), contra a regra
  do próprio sistema visual. Passou a usar `corCliente[0]` dos tokens.
- **`<Marca>` tinha um parâmetro `complemento` que nenhum chamador usava** — era o
  caminho mais curto para a marca sair escrita de dois jeitos. Removido.
- **Os dois arquivos de token se declaravam "fonte única"** e já tinham divergido:
  `--margem`, `--gap-grade` e `--padding-card` existiam só no lado do app.
  Sincronizados, cabeçalhos corrigidos, e um teste novo falha se divergirem de novo.
- `ROUTE_MAP` descrevia o wordmark com `viewBox` e classe de cor errados.
- `.gitignore` não ignorava `node_modules/` nem `.env`.

### Reorganizado

- `db/` → `database/migrations/` · `SITEMAP.md` → `docs/ROUTE_MAP.md` ·
  `CONTEXT.md` → `docs/GLOSSARY.md`.
- Planos, specs e diagnósticos já executados foram para `docs/historico/`.
- `package.json` na raiz padroniza os comandos: `dev`, `build`, `lint`, `typecheck`,
  `test`, `edges:check`, `edges:test`, `edges:deploy` e `verify`.

### Documentação

Criados `README.md`, `CLAUDE.md`, `.env.example` e os mapas em `docs/`:
`PROJECT_MAP`, `ARCHITECTURE`, `FEATURE_MAP`, `DATA_MODEL`, `DESIGN_SYSTEM`,
`FILE_INVENTORY`, `DECISIONS`, `DEVELOPMENT_GUIDE` e `CLEANUP_REPORT`.

## 2026-08-05 — Revisão geral, correções e refinamento

### Corrigido (dinheiro)

- **Estorno não estornava.** O enum do banco (`eloi_status_mov`) tem o rótulo
  `cancelado`; o tipo TypeScript dizia `cancelada`. `estaCancelada()` nunca dava
  `true`, então um lançamento cancelado continuava somando em saldo, resultado, a
  receber e a pagar, e o chip caía no fallback "Previsto".
- **Mesmo dinheiro contado duas vezes.** Um lançamento `realizado` sem
  `recebido_cents` informado entrava inteiro em "recebido" (via `valorLiquidado`)
  **e** inteiro em "a receber" (via `saldoAberto`). Agora `saldoAberto` desconta o
  que `valorLiquidado` enxerga: liquidado + em aberto sempre fecha no combinado.
- **Parcelamento estava quebrado em produção.** O molde da parcela zerava o `id`
  com `id: undefined`; em insert de várias linhas o postgrest-js normaliza as
  chaves e preenche o que falta com `null`, então o banco recusava com
  `null value in column "id" violates not-null`. Nenhuma compra parcelada era
  gravada. Agora o `id` sai por destructuring. Verificado em produção: 3× de
  R$ 100,01 = 33,35 + 33,33 + 33,33, com vencimento 31/08 → 30/09 → 31/10.
- **Editar lançamento duplicava a linha.** O formulário não mandava o `id`, então
  cada salvamento gravava um registro novo.
- **Editar apagava pagamento parcial.** O `upsert` zerava `recebido_cents` quando o
  campo não vinha no payload. Agora o servidor preserva o valor atual.
- **Lançamento sem competência sumia do painel.** A janela do `transacoes.list`
  comparava só `data_competencia`, e `NULL` nunca satisfaz `gte`/`lte`. A janela
  passou a cair em competência **com fallback para vencimento**, igual à cascata do
  front (`competenciaDe`).
- Transferência agora tem `categoria_id` forçado a `null` no servidor, e receita/
  despesa exigem conta. `transacoes.parcelar` ganhou as mesmas validações do
  `upsert` — não era porta dos fundos para gravar linha inválida em lote.
- Liquidar um lançamento cancelado passa a ser recusado.

### Corrigido (integração e interface)

- A fila "Precisa de você" recebia `orcamentos: []` fixo: a decisão "proposta
  enviada há N dias sem resposta" nunca aparecia.
- "Nova" nos painéis de contas pessoais abria o formulário com contexto Empresa.
- Rota desconhecida em `/admin/*` mostrava tela em branco; agora tem estado de
  página não encontrada dentro do shell, e fora de `/admin` redireciona.
- O `Suspense` das telas saiu do `main.tsx` para dentro do `Shell`: navegar não
  troca mais o trilho e o cabeçalho por uma linha de texto.
- Toast (`Aviso`) podia reiniciar o próprio relógio a cada re-render do pai.
- Folha/modal ganhou armadilha de foco, foco inicial e devolução do foco para
  quem a abriu.
- **Trilho de 72 px (tablet)**: a assinatura e o botão "Sair" vazavam a largura
  (76–80 px num trilho de 72) e apareciam cortados. Rótulos só a partir de 1024,
  quando o trilho abre para 236.
- **Cabeçalho de tela no tablet**: com filtros e seletor de mês na mesma linha,
  "agosto de 2026" virava três linhas de uma palavra. O cabeçalho passa a quebrar.
- **Rolagem horizontal no celular** em Visão geral, Financeiro e Calendário. Duas
  causas: a barra inferior usava `repeat(5,1fr)` (mínimo automático — o rótulo
  "Visão geral" empurrava a coluna para 107 px e a barra ia a 537 num aparelho de
  375) e `.cabecalho-acoes` era `flex:none`, travado no max-content de 644 px.
  Verificado sem rolagem em 320, 375, 768 e 1440.
- Alvos de toque abaixo de 44 px na tela de acesso ("Manter conectado" e
  "Esqueci a senha").

### Adicionado (vínculos e fluxos que faltavam)

- **Cliente**: cadastro e edição no painel (`/admin/clientes` e na ficha).
- **Projeto**: criar/editar serviço e **aprovar proposta** — a aprovação dispara o
  trigger que converte orçamento em serviço.
- **Estorno**: cancelar e reabrir lançamento, preservando o histórico.
- **Cartão**: pagar fatura como transferência conta→cartão (nunca despesa nova, que
  duplicaria as compras já lançadas).
- **Recorrência**: pausar, retomar e encerrar sem apagar o que já foi gerado.
- **Meta/orçamento**: encerrar (desativa, preserva o planejado).
- **Nota fiscal**: vínculo com o recebimento correspondente, e exclusão.
- **Arquivo**: vínculo opcional a serviço, lançamento e nota, além do cliente.
- **Lançamento**: campo de fornecedor e vínculo a projeto/serviço.
- Ficha do cliente passou a mostrar propostas e arquivos.

### Telas de acesso

- Redesenho completo com o KV: composição dividida no desktop (identidade +
  formulário) e versão compacta no toque, com o formulário perto do topo por causa
  do teclado virtual.
- Mostrar/ocultar senha, aviso de Caps Lock, trava de envio duplo, foco automático
  só no desktop, `autocomplete` de gerenciador de senha.
- Estados próprios para **sessão expirada** e **bloqueio por tentativas** (429) —
  antes qualquer falha virava "senha inválida".
- **Manter conectado**: desligado, o token vai para `sessionStorage` e morre ao
  fechar a aba.
- "Esqueci a senha" explica a recuperação real (variável `ADMIN_PASSWORD` +
  redeploy da `admin-auth`) em vez de simular um fluxo que não existe.

### Segurança

- `conta_id` e as datas da janela passam por validação antes de entrar no filtro
  `or` do PostgREST, que é montado por concatenação de string.

### Limpeza

- Saiu o wrapper `financeiro.*` (edge `eloi-financeiro`) do client do app: é do
  painel estático legado `/gestao`, não deste produto. `eloi-financeiro` saiu da
  allowlist de functions, e os tipos `CaixaRow`/`FinanceiroStats` foram removidos.
- `decisoesDoDia` deixou `movimentos` opcional (conceito só do legado).
