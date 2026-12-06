// Datas no formato do <input type="date">: "AAAA-MM-DD".
export type Escala = 'utc' | 'upa' | 'ambos' | 'folga'

const DIA = 86_400_000
const CICLO_UTC = 3 // trabalha 1, folga 2
const CICLO_UPA = 2 // trabalha 1, folga 1

// Data local de hoje em "AAAA-MM-DD" (o locale sueco usa esse formato).
export const hoje = () => new Date().toLocaleDateString('sv-SE')

const paraData = (tempo: number) => new Date(tempo).toISOString().slice(0, 10)

// Date.parse de "AAAA-MM-DD" é meia-noite UTC: a diferença é sempre um número inteiro de dias.
const diasEntre = (de: string, ate: string) => (Date.parse(ate) - Date.parse(de)) / DIA

export const somarDias = (data: string, dias: number) => paraData(Date.parse(data) + dias * DIA)

const trabalha = (ultimoDia: string, data: string, ciclo: number) => diasEntre(ultimoDia, data) % ciclo === 0

export const escalaDoDia = (data: string, ultimoUTC: string, ultimoUPA: string): Escala => {
  const utc = trabalha(ultimoUTC, data, CICLO_UTC)
  const upa = trabalha(ultimoUPA, data, CICLO_UPA)
  if (utc && upa) return 'ambos'
  if (utc) return 'utc'
  if (upa) return 'upa'
  return 'folga'
}

// Último dia do limite de cálculo (padrão: 3 meses a partir de `inicio`).
export const fimDoPeriodo = (inicio: string, meses = 3) => {
  const fim = new Date(inicio)
  fim.setUTCMonth(fim.getUTCMonth() + meses)
  return paraData(fim.getTime())
}

// Todos os dias de `inicio` até `fim` (inclusive).
export const listarDias = (inicio: string, fim: string): string[] => {
  const dias: string[] = []
  for (let tempo = Date.parse(inicio); tempo <= Date.parse(fim); tempo += DIA) dias.push(paraData(tempo))
  return dias
}

// `mes` de 0 a 11, como no Date.
export const diasDoMes = (ano: number, mes: number) => listarDias(paraData(Date.UTC(ano, mes, 1)), paraData(Date.UTC(ano, mes + 1, 0)))

// Tempos em horas desde 01/01/1970 (UTC), para somar horários sem fuso.
export interface Folga {
  inicio: number
  fim: number
}

const HORA = 3_600_000

// Folgas (fim de um plantão → início do próximo) que tocam o período, das melhores para as piores.
export const melhoresFolgas = (inicio: string, fim: string, ultimoUTC: string, ultimoUPA: string): Folga[] => {
  // 3 dias de margem: todo trecho de 3 dias tem um plantão da UTC, então as pontas são folgas completas.
  const plantoes: Folga[] = []
  for (const dia of listarDias(somarDias(inicio, -3), somarDias(fim, 3))) {
    const meiaNoite = Date.parse(dia) / HORA
    const escala = escalaDoDia(dia, ultimoUTC, ultimoUPA)
    if (escala === 'utc' || escala === 'ambos') plantoes.push({ inicio: meiaNoite + 7, fim: meiaNoite + 19 })
    if (escala === 'upa' || escala === 'ambos') plantoes.push({ inicio: meiaNoite + 19, fim: meiaNoite + 31 })
  }

  const inicioDoPeriodo = Date.parse(inicio) / HORA
  const fimDoPeriodo = Date.parse(fim) / HORA + 24
  const folgas: Folga[] = []
  for (let i = 1; i < plantoes.length; i++) {
    const folga = { inicio: plantoes[i - 1].fim, fim: plantoes[i].inicio }
    if (folga.fim > folga.inicio && folga.fim > inicioDoPeriodo && folga.inicio < fimDoPeriodo) folgas.push(folga)
  }
  // Primeiro quem tem mais horas livres dentro do período; empate → a folga mais longa no total.
  const horasDentro = (folga: Folga) => Math.min(folga.fim, fimDoPeriodo) - Math.max(folga.inicio, inicioDoPeriodo)
  return folgas.sort((a, b) => horasDentro(b) - horasDentro(a) || b.fim - b.inicio - (a.fim - a.inicio))
}

// Dias que a folga alcança, mesmo que em parte.
export const diasDaFolga = (folga: Folga) => listarDias(paraData(folga.inicio * HORA), paraData(folga.fim * HORA - 1))
