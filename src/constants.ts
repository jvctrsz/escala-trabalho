import type { Escala } from './escala'

export const ESCALA_COR: Record<Escala, string> = {
  utc: 'bg-utc text-gray-900',
  upa: 'bg-upa text-white',
  ambos: 'bg-ambos text-white',
  folga: 'bg-white text-gray-900',
}

export const ESCALA_NOME: Record<Escala, string> = {
  utc: 'UTC · 7h às 19h',
  upa: 'UPA · 19h às 7h',
  ambos: 'UTC + UPA · 24h seguidas',
  folga: 'Folga',
}
