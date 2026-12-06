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
