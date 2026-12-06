import { ESCALA_COR, ESCALA_ICONE, ESCALA_NOME } from '../constants'
import type { Escala } from '../escala'
import { cn } from '../utils/cn'

const ESCALAS: Escala[] = ['utc', 'upa', 'ambos', 'folga']

const Legenda = () => {
  return (
    <ul className="flex flex-wrap gap-2 text-sm">
      {ESCALAS.map((escala) => (
        <li key={escala} className={cn('flex items-center gap-1 rounded-full border border-gray-300 px-3 py-1', ESCALA_COR[escala])}>
          {ESCALA_ICONE[escala]} {ESCALA_NOME[escala]}
        </li>
      ))}
      <li className="flex items-center gap-1 rounded-full border-2 border-gray-900 px-3 py-1 font-bold">Hoje</li>
      <li className="flex items-center gap-2 rounded-full border border-gray-300 px-3 py-1">
        <span className="size-2 rounded-full bg-folga-boa" />
        Melhor folga
      </li>
    </ul>
  )
}

export default Legenda
