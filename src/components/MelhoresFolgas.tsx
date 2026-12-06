import type { Folga } from '../escala'

interface MelhoresFolgasProps {
  folgas: Folga[]
}

const HORA = 3_600_000
const nomeDoDia = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit', timeZone: 'UTC' })
const formatarHorario = (horas: number) => `${nomeDoDia.format(horas * HORA)} às ${new Date(horas * HORA).getUTCHours()}h`

// 36 → "1 dia e 12h"
const formatarDuracao = (horas: number) => {
  const dias = Math.floor(horas / 24)
  const resto = horas % 24
  if (dias === 0) return `${resto}h`
  const textoDias = dias === 1 ? '1 dia' : `${dias} dias`
  if (resto === 0) return textoDias
  return `${textoDias} e ${resto}h`
}

const MelhoresFolgas = ({ folgas }: MelhoresFolgasProps) => {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">Maiores tempos livres</h2>
      <ol className="flex flex-col gap-2">
        {folgas.map((folga, i) => (
          <li key={folga.inicio} className="flex flex-col rounded-2xl border border-gray-200 p-3 text-base first:border-2 first:border-folga-boa">
            <strong className="text-lg">
              {i === 0 && '⭐ '}
              {formatarDuracao(folga.fim - folga.inicio)} livre
            </strong>
            <span className="text-gray-600 first-letter:uppercase">
              De {formatarHorario(folga.inicio)} até {formatarHorario(folga.fim)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default MelhoresFolgas
