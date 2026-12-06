import { ESCALA_COR, ESCALA_DETALHE, ESCALA_ICONE, ESCALA_NOME } from '../constants'
import { escalaDoDia, listarDias, somarDias } from '../escala'
import type { Selecao, UltimosDias } from '../types'
import { cn } from '../utils/cn'

interface ConsultaProps {
  selecao: Selecao
  ultimosDias: UltimosDias
  hoje: string
}

const nomeDoDia = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit', timeZone: 'UTC' })

const Consulta = ({ selecao, ultimosDias, hoje }: ConsultaProps) => {
  const dias = listarDias(selecao.inicio, selecao.fim)
  const escalaDe = (dia: string) => escalaDoDia(dia, ultimosDias.utc, ultimosDias.upa)

  if (dias.length === 1) {
    const escala = escalaDe(selecao.inicio)
    const saiDaUpa = ['upa', 'ambos'].includes(escalaDe(somarDias(selecao.inicio, -1))) && escala !== 'ambos'
    return (
      <section className={cn('flex flex-col gap-1 rounded-2xl border border-gray-200 p-4', ESCALA_COR[escala])}>
        <span className="text-base first-letter:uppercase">
          {nomeDoDia.format(Date.parse(selecao.inicio))}
          {selecao.inicio === hoje && ' · hoje'}
        </span>
        <strong className="text-2xl">
          {ESCALA_ICONE[escala] || '🎉'} {ESCALA_DETALHE[escala]}
        </strong>
        {saiDaUpa && <span className="text-base">Até as 7h ainda está no plantão da UPA da noite anterior.</span>}
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">{dias.length} dias escolhidos</h2>
      <ul className="flex flex-col gap-1">
        {dias.map((dia) => {
          const escala = escalaDe(dia)
          return (
            <li key={dia} className={cn('flex justify-between rounded-lg border border-gray-200 p-2 text-base', ESCALA_COR[escala])}>
              <span className="first-letter:uppercase">{nomeDoDia.format(Date.parse(dia))}</span>
              <span className="font-semibold">
                {ESCALA_ICONE[escala]} {ESCALA_NOME[escala]}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Consulta
