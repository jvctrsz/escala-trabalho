import type { Folga } from '../escala'

interface MelhoresFolgasProps {
  folgas: Folga[]
}

const HORA = 3_600_000
const nomeDoDia = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit', timeZone: 'UTC' })
const formatarHorario = (horas: number) => `${nomeDoDia.format(horas * HORA)} às ${new Date(horas * HORA).getUTCHours()}h`

const MelhoresFolgas = ({ folgas }: MelhoresFolgasProps) => {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">Melhores folgas</h2>
      <ol className="flex flex-col gap-1">
        {folgas.map((folga, i) => (
          <li key={folga.inicio} className="flex flex-col rounded-lg border border-gray-200 p-2 text-base">
            <span className="font-semibold">
              {i === 0 && '⭐ '}
              {folga.fim - folga.inicio} horas livres
            </span>
            <span className="text-gray-600">
              De {formatarHorario(folga.inicio)} até {formatarHorario(folga.fim)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default MelhoresFolgas
