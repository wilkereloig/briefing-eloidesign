// Campos batem com o schema real (database/migrations/*.sql) — não com admin-app/src/types/domain.ts,
// que tem nomes que nunca existiram no banco (criado_em, status, data). Ver
// docs/GLOSSARY.md e docs/historico/superpowers/specs/2026-07-30-painel-interno-design.md.

export interface ClienteRow {
  id: string
  nome: string
  cor: string | null
  contato: string | null
  marca_slug: string | null
  marca_publicada: boolean
  created_at: string
  portal_ativo: boolean
  portal_senha_prefix: string | null
  /** Login da área do cliente (junto com a senha). Escolhido pelo dono na ficha. */
  portal_login: string | null
  portal_senha_gerada_em: string | null
  portal_tentativas_falhas: number
  portal_bloqueado_ate: string | null
  /** Nulo = ativo. Arquivar tira da carteira sem apagar histórico. */
  arquivado_em: string | null
  total_servicos: number
  total_cents: number
}

// clientes.detail (edge eloi-gestao) só seleciona um subconjunto de colunas —
// não inclui total_servicos/total_cents (só clientes.list calcula) nem os
// campos de bloqueio de portal. Ver edge-functions/eloi-gestao.ts.
export type ClienteDetalhe = Omit<ClienteRow, 'total_servicos' | 'total_cents' | 'portal_tentativas_falhas' | 'portal_bloqueado_ate'>

export type StatusExecucao = 'aguardando_inicio' | 'em_execucao' | 'concluida'

/** Marca atendida por intermédio de um cliente (F2 → Vibra). Não é cliente
 *  próprio: sem portal, sem senha, sem orçamento (D-18). */
export interface SubClienteRow {
  id: string
  cliente_id: string
  nome: string
  ativo: boolean
  observacoes: string | null
  created_at: string
  updated_at: string
}

export interface ServicoRow {
  id: string
  cliente_id: string
  orcamento_id: string | null
  sub_cliente_id: string | null
  /** Espelho de sub_cliente_id, mantido por trigger. Só leitura — quem grava é o banco. */
  sub_cliente: string | null
  nota_fiscal_id: string | null
  /** Dono decidiu não faturar (cliente não pediu nota): sai do alerta "sem nota". Só leitura na tela. */
  dispensa_nf?: boolean
  descricao: string
  valor_cents: number
  status_execucao: StatusExecucao
  pago: boolean
  data_pagamento: string | null
  data_competencia: string | null
  /** Quando o cliente paga. Nulo = vence na competência. Atrasado é derivado. */
  data_vencimento: string | null
  /** Entrega combinada. Atrasado = prazo < hoje e não concluída (derivado). */
  prazo: string | null
  nf_numero: string | null
  nf_arquivo_url: string | null
  observacoes: string | null
  created_at: string
  valor_sugerido_cents: number | null
  valor_sugerido_em: string | null
  valor_sugerido_observacao: string | null
}

/** Tarefa manual do dono. Pendência automática NÃO vira tarefa (domain/decisoes.ts). */
export interface TarefaRow {
  id: string
  titulo: string
  prazo: string | null
  status: 'aberta' | 'em_andamento' | 'concluida' | 'cancelada'
  prioridade: 'baixa' | 'normal' | 'alta'
  cliente_id: string | null
  sub_cliente_id: string | null
  servico_id: string | null
  observacoes: string | null
  concluida_em: string | null
  created_at: string
  updated_at: string
}

/** Pessoa de contato do cliente (e opcionalmente de uma marca). Agenda, não CRM. */
export interface ContatoRow {
  id: string
  cliente_id: string
  sub_cliente_id: string | null
  nome: string
  funcao: string | null
  email: string | null
  telefone: string | null
  whatsapp: string | null
  observacoes: string | null
  principal: boolean
  ativo: boolean
  created_at: string
  updated_at: string
}

import type { Complexidade, Urgencia } from '../domain/orcamento'

export type OrcamentoStatus = 'rascunho' | 'enviado' | 'aprovado' | 'recusado'

export interface OrcamentoRow {
  id: string
  created_at: string
  updated_at: string
  cliente: string | null
  cliente_id: string | null
  titulo: string
  status: OrcamentoStatus
  itens: unknown
  valor_total: number // REAIS, não cents — ver lib/dinheiro.ts:centsDeReais
  observacoes: string | null
  link: string | null
  share_token: string | null
  numero: number | null
  revogado_em: string | null
  /** Multiplicadores e desconto do cálculo — ver `domain/orcamento.ts`. */
  complexidade: Complexidade
  urgencia: Urgencia
  desconto_pct: number
  /** Injetado por `orcamentos.list`: id do serviço criado ao aprovar. Não é coluna. */
  servico_id?: string | null
}

export type MaterialStatus = 'rascunho' | 'publicado' | 'arquivado'
export type MaterialCategoria = 'arquivo' | 'apresentacao' | 'fonte' | 'nota_fiscal' | 'outro'

export interface MaterialRow {
  id: string
  cliente_id: string
  servico_id: string | null
  titulo: string
  descricao: string | null
  categoria: MaterialCategoria
  versao: number | null
  status: MaterialStatus
  path: string
  published_at: string | null
  created_at: string
}

export interface BriefingLinkRow {
  id: string
  token: string
  cliente: string | null
  cliente_id: string | null
  tipo: string
  status: 'pendente' | 'respondido'
  created_at: string
  revogado_em: string | null
  responded_at: string | null
  nome: string | null
  email: string | null
  whatsapp: string | null
  empresa: string | null
  /** Resposta crua do formulário. Forma varia por tipo — ver `lib/briefing-mapas.ts`. */
  raw: unknown
}

export interface BriefingLegadoRow {
  id: string
  created_at: string
  nome: string | null
  email: string | null
  whatsapp: string | null
  empresa?: string | null
  cliente_id?: string | null
  raw: unknown
}

// ── núcleo financeiro (database/migrations/2026-08-04-gestao-eloi-financeiro.sql) ────────────
// Pessoal e empresa convivem nas MESMAS tabelas, separados por `contexto`. Duas
// árvores de tabela dariam dois lugares para calcular saldo consolidado.

export type Contexto = 'pessoal' | 'empresa'
export type TipoMov = 'entrada' | 'saida' | 'transferencia'
// 'cancelado' (masculino) porque é o rótulo REAL do enum eloi_status_mov no
// banco. Escrever 'cancelada' aqui fazia estaCancelada() nunca dar true: o
// lançamento cancelado continuava somando em saldo e resultado, e o chip caía
// no fallback "Previsto".
export type StatusMov = 'previsto' | 'pendente' | 'parcial' | 'realizado' | 'vencido' | 'cancelado'
export type TipoConta = 'corrente' | 'poupanca' | 'digital' | 'dinheiro' | 'cartao_credito'
  | 'investimento' | 'reserva' | 'outro'
export type StatusNF = 'pendente' | 'pronta' | 'emitida' | 'enviada' | 'cancelada' | 'substituida'

export interface Conta {
  id: string
  nome: string
  tipo: TipoConta
  contexto: Contexto
  instituicao: string | null
  cor: string | null
  saldo_inicial_cents: number
  /** Cartão: limite de crédito. Corrente/digital: cheque especial. */
  limite_cents: number | null
  dia_fechamento: number | null
  dia_vencimento: number | null
  ativa: boolean
  created_at: string
  /** Data de referência do saldo inicial (migração 2026-10-09). Nulo = desde o primeiro lançamento. */
  saldo_inicial_em?: string | null
  /** Quando foi arquivada. Arquivada com saldo/dívida continua nos totais. */
  arquivada_em?: string | null
}

/** Um pagamento/recebimento de uma transação (eloi_liquidacoes). A soma por
 *  transação é `recebido_cents`. Negativa = reversão de outra. */
export interface Liquidacao {
  id: string
  transacao_id: string
  valor_cents: number
  data: string
  conta_id: string | null
  forma_pagamento: string | null
  origem: 'manual' | 'fatura' | 'importacao' | 'recorrencia' | 'ajuste' | 'legado' | 'espelho' | 'reversao'
  chave_idempotencia: string | null
  reverte_id: string | null
  /** Baixa de compra de cartão: o pagamento de fatura (transferência) que a quitou. */
  pagamento_id?: string | null
  /** exata | legado_acumulado (soma anterior à tabela) | espelho (gravada por caminho antigo) */
  precisao: 'exata' | 'legado_acumulado' | 'espelho'
  observacoes: string | null
  criado_em: string
}

/** Um arquivo de extrato importado. Desfazer remove as linhas do lote. */
export interface Importacao {
  id: string
  conta_id: string
  contexto: Contexto
  arquivo: string | null
  formato: 'csv' | 'ofx' | 'outro'
  linhas_recebidas: number
  importadas: number
  ignoradas: number
  criada_em: string
  revertida_em: string | null
  revertida_motivo: string | null
  revertidas: number | null
}

/** Pagamento feito a um cartão (transferência conta → cartão) e as compras
 *  que ele quitou, líquido de estornos. `rastreado` = gravado com vínculo
 *  compra → pagamento; só esse pode ser estornado. */
export interface PagamentoCartao {
  id: string
  descricao: string
  valor_cents: number
  status: StatusMov
  conta_id: string | null
  data_liquidacao: string | null
  data_competencia: string | null
  observacoes: string | null
  created_at: string
  rastreado: boolean
  baixas: { transacao_id: string; valor_cents: number }[]
}

/** Saldo oficial por conta, calculado no banco sobre o histórico inteiro. */
export interface SaldoServidor {
  conta_id: string
  saldo_cents: number
  aberto_saida_cents: number
  aberto_entrada_cents: number
  lancamentos: number
}

/** Natureza da categoria: só `operacional` entra no resultado do negócio/da vida.
 *  Ver database/migrations/2026-10-09-natureza-e-perspectivas.sql. */
export type Natureza = 'operacional' | 'financeira' | 'divida' | 'patrimonial'

export interface LinhaCaixa {
  mes: string; contexto: Contexto; natureza: Natureza | 'ajuste' | 'entre_contextos'
  entradas_cents: number; saidas_cents: number
  /** Parte que é legado acumulado (data aproximada pela última liquidação). */
  aproximado_cents: number
}
export interface LinhaCompetencia {
  mes: string; contexto: Contexto; natureza: Natureza | 'ajuste'
  receitas_cents: number; despesas_cents: number; em_aberto_cents: number
}
export interface LinhaObrigacao {
  contexto: Contexto; tipo: 'entrada' | 'saida'
  situacao: 'atrasado' | 'ate_7_dias' | 'ate_30_dias' | 'depois' | 'sem_vencimento'
  quantidade: number; falta_cents: number
}
export interface Perspectivas { caixa: LinhaCaixa[]; competencia: LinhaCompetencia[]; obrigacoes: LinhaObrigacao[]; hoje: string }

export interface Categoria {
  id: string
  nome: string
  contexto: Contexto
  tipo: TipoMov
  pai_id: string | null
  cor: string | null
  icone: string | null
  ativa: boolean
  /** Ausente até a migração 2026-10-09 = operacional (comportamento antigo). */
  natureza?: Natureza
  /** 'dono' = confirmada na tela; 'regra_nome_padrao' = migração; null = padrão. */
  natureza_definida_por?: string | null
}

export interface Transacao {
  id: string
  tipo: TipoMov
  contexto: Contexto
  status: StatusMov
  descricao: string
  /** Combinado. Sempre cents inteiros e sempre > 0. */
  valor_cents: number
  /** Efetivamente movimentado. Pagamento parcial é primeira classe. */
  recebido_cents: number
  conta_id: string | null
  /** Só em transferência: o outro lado. */
  conta_destino_id: string | null
  categoria_id: string | null
  cliente_id: string | null
  servico_id: string | null
  fornecedor: string | null
  data_competencia: string | null
  data_vencimento: string | null
  data_liquidacao: string | null
  forma_pagamento: string | null
  /** Parcelas irmãs compartilham grupo_id. */
  grupo_id: string | null
  parcela_num: number | null
  parcela_de: number | null
  recorrencia_id: string | null
  observacoes: string | null
  /** De onde a linha nasceu. `ajuste` só sai de conferência de saldo. */
  origem: OrigemMov
  /** data|valor|descrição normalizada — única por conta; reimportar não duplica. */
  importacao_chave: string | null
  /** Parcela de empréstimo (eloi_emprestimos). */
  emprestimo_id: string | null
  /** Lote de importação (eloi_importacoes) — desfazer o lote remove a linha. */
  importacao_id?: string | null
  created_at: string
}

export type OrigemMov = 'manual' | 'recorrencia' | 'parcelamento' | 'importacao' | 'ajuste'

/** Conferência: saldo do sistema vs saldo do extrato numa data. Histórico,
 *  não correção — o ajuste, se houver, é transação separada com origem=ajuste. */
export interface Conferencia {
  id: string
  conta_id: string
  data: string
  saldo_informado_cents: number
  saldo_sistema_cents: number
  /** informado − sistema. Positivo = dinheiro que o painel não conhece. */
  diferenca_cents: number
  observacoes: string | null
  ajuste_transacao_id: string | null
  created_at: string
}

export type Periodicidade = 'semanal' | 'quinzenal' | 'mensal' | 'bimestral'
  | 'trimestral' | 'semestral' | 'anual'

export interface Recorrencia {
  id: string
  nome: string
  tipo: TipoMov
  contexto: Contexto
  valor_cents: number
  periodicidade: Periodicidade
  dia_cobranca: number | null
  conta_id: string | null
  categoria_id: string | null
  fornecedor: string | null
  inicio: string
  fim: string | null
  proxima_cobranca: string | null
  ativa: boolean
  pausada_em: string | null
  encerrada_em: string | null
  observacoes: string | null
}

/** Serviço coberto por uma nota, como `nf.list` devolve (subconjunto de ServicoRow). */
export interface ServicoDaNota {
  id: string
  descricao: string
  valor_cents: number
  cliente_id: string
  sub_cliente: string | null
  data_competencia: string | null
}

export interface NotaFiscal {
  id: string
  cliente_id: string | null
  /** LEGADO 1:1, sempre nulo. O vínculo real é `servicos` (1 nota : N serviços, D-22). */
  servico_id: string | null
  transacao_id: string | null
  numero: string | null
  status: StatusNF
  valor_cents: number
  imposto_cents: number
  competencia: string | null
  emitida_em: string | null
  enviada_em: string | null
  arquivo_path: string | null
  observacoes: string | null
  /** Chave de 50 dígitos da NFS-e, pra conferir no portal nacional. Só leitura na tela. */
  chave_acesso?: string | null
  /** Preenchido por `nf.list`. Vazio quando a nota ainda não cobre serviço nenhum. */
  servicos?: ServicoDaNota[]
}

export interface Meta {
  id: string
  /** 'orcamento' limita gasto no período; 'meta' acumula rumo a um alvo. */
  especie: 'meta' | 'orcamento'
  nome: string
  contexto: Contexto
  categoria_id: string | null
  conta_id: string | null
  alvo_cents: number
  inicio: string
  fim: string | null
  ativa: boolean
}

/** Empréstimo. As parcelas que faltam são eloi_transacoes com emprestimo_id;
 *  as pagas antes de entrar no sistema só contam em `parcelas_pagas_antes`.
 *  Campos estruturais (parcelas, valor, 1º vencimento, pagas antes, contexto)
 *  não mudam depois do cadastro — ver emprestimos.upsert na edge. */
export interface Emprestimo {
  id: string
  nome: string
  instituicao: string | null
  contexto: Contexto
  /** Conta que debita as parcelas. */
  conta_id: string | null
  categoria_id: string | null
  /** 0 = não informado (sem ele não dá para calcular juros). */
  valor_recebido_cents: number
  parcelas_total: number
  valor_parcela_cents: number
  primeiro_vencimento: string
  parcelas_pagas_antes: number
  ativo: boolean
  observacoes: string | null
  created_at: string
}

export interface Arquivo {
  id: string
  titulo: string
  path: string
  mime: string | null
  tamanho_bytes: number | null
  categoria: 'contrato' | 'proposta' | 'nota_fiscal' | 'comprovante' | 'boleto'
    | 'documento' | 'relatorio' | 'outro'
  cliente_id: string | null
  servico_id: string | null
  transacao_id: string | null
  nota_fiscal_id: string | null
  created_at: string
}
