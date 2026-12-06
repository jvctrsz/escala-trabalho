import { ESCALA_COR, ESCALA_NOME } from '../constants'
import { escalaDoDia, listarDias } from '../escala'
import type { Selecao, UltimosDias } from '../types'
import { cn } from '../utils/cn'

interface ConsultaProps {
  selecao: Selecao
  ultimosDias: UltimosDias
}

const nomeDoDia = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit', timeZone: 'UTC' })

const Consulta = ({ selecao, ultimosDias }: ConsultaProps) => {
  const dias = listarDias(selecao.inicio, selecao.fim)

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">{dias.length === 1 ? 'Dia escolhido' : `${dias.length} dias escolhidos`}</h2>
      <ul className="flex flex-col gap-1">
        {dias.map((dia) => {
          const escala = escalaDoDia(dia, ultimosDias.utc, ultimosDias.upa)
          return (
            <li key={dia} className={cn('flex justify-between rounded-lg border border-gray-200 p-2 text-base', ESCALA_COR[escala])}>
              <span className="first-letter:uppercase">{nomeDoDia.format(Date.parse(dia))}</span>
              <span className="font-semibold">{ESCALA_NOME[escala]}</span>
            </li>
          )
        })}
      </ul>
      {dias.length === 1 && <p className="text-sm text-gray-500">Toque em outro dia depois deste para ver um período.</p>}
    </section>
  )
}

export default Consulta
