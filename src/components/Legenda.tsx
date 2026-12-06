import { ESCALA_COR, ESCALA_NOME } from '../constants'
import type { Escala } from '../escala'
import { cn } from '../utils/cn'

const ESCALAS: Escala[] = ['utc', 'upa', 'ambos', 'folga']

const Legenda = () => {
  return (
    <ul className="grid grid-cols-2 gap-2 text-sm">
      {ESCALAS.map((escala) => (
        <li key={escala} className="flex items-center gap-2">
          <span className={cn('size-5 rounded border border-gray-300', ESCALA_COR[escala])} />
          {ESCALA_NOME[escala]}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span className="flex size-5 items-center justify-center">
          <span className="size-2 rounded-full bg-folga-boa" />
        </span>
        Melhor folga
      </li>
    </ul>
  )
}

export default Legenda
