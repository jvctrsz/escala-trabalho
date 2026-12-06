import type { Escala } from './escala'

export const ESCALA_COR: Record<Escala, string> = {
  utc: 'bg-utc text-gray-900',
  upa: 'bg-upa text-white',
  ambos: 'bg-ambos text-white',
  folga: 'bg-white text-gray-900',
}

export const ESCALA_ICONE: Record<Escala, string> = {
  utc: '☀️',
  upa: '🌙',
  ambos: '☀️🌙',
  folga: '',
}

export const ESCALA_NOME: Record<Escala, string> = {
  utc: 'UTC · dia',
  upa: 'UPA · noite',
  ambos: 'UTC + UPA',
  folga: 'Folga',
}

export const ESCALA_DETALHE: Record<Escala, string> = {
  utc: 'Trabalha na UTC, das 7h às 19h',
  upa: 'Trabalha na UPA, das 19h às 7h do dia seguinte',
  ambos: 'Trabalha na UTC e emenda na UPA: 24h seguidas, das 7h às 7h do dia seguinte',
  folga: 'Folga',
}
