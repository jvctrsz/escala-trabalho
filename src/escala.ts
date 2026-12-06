// Datas no formato do <input type="date">: "AAAA-MM-DD".
export type Escala = 'utc' | 'upa' | 'ambos' | 'folga'

const DIA = 86_400_000
const CICLO_UTC = 3 // trabalha 1, folga 2
const CICLO_UPA = 2 // trabalha 1, folga 1

// Data local de hoje em "AAAA-MM-DD" (o locale sueco usa esse formato).
export const hoje = () => new Date().toLocaleDateString('sv-SE')

// Date.parse de "AAAA-MM-DD" é meia-noite UTC: a diferença é sempre um número inteiro de dias.
const diasEntre = (de: string, ate: string) => (Date.parse(ate) - Date.parse(de)) / DIA

const trabalha = (ultimoDia: string, data: string, ciclo: number) => diasEntre(ultimoDia, data) % ciclo === 0

export const escalaDoDia = (data: string, ultimoUTC: string, ultimoUPA: string): Escala => {
  const utc = trabalha(ultimoUTC, data, CICLO_UTC)
  const upa = trabalha(ultimoUPA, data, CICLO_UPA)
  if (utc && upa) return 'ambos'
  if (utc) return 'utc'
  if (upa) return 'upa'
  return 'folga'
}

// Todos os dias de `inicio` até 3 meses depois (inclusive).
export const diasDoPeriodo = (inicio: string, meses = 3): string[] => {
  const fim = new Date(inicio)
  fim.setUTCMonth(fim.getUTCMonth() + meses)
  const dias: string[] = []
  for (let t = Date.parse(inicio); t <= fim.getTime(); t += DIA) dias.push(new Date(t).toISOString().slice(0, 10))
  return dias
}
