import { useState } from 'react'
import { ESCALA_COR, ESCALA_ICONE } from '../constants'
import { diasDoMes, escalaDoDia } from '../escala'
import type { Selecao, UltimosDias } from '../types'
import { cn } from '../utils/cn'

interface CalendarioProps {
  ultimosDias: UltimosDias
  hoje: string
  fim: string
  selecao: Selecao
  onSelecionar: (dia: string) => void
  melhorFolga: string[]
}

const DIAS_DA_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const nomeDoMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' })

const Calendario = ({ ultimosDias, hoje, fim, selecao, onSelecionar, melhorFolga }: CalendarioProps) => {
  const [anoInicial, mesInicial] = hoje.split('-').map(Number)
  const [anoFinal, mesFinal] = fim.split('-').map(Number)
  const totalDeMeses = (anoFinal - anoInicial) * 12 + mesFinal - mesInicial + 1
  const [indiceDoMes, setIndiceDoMes] = useState(0)

  const primeiroDia = new Date(Date.UTC(anoInicial, mesInicial - 1 + indiceDoMes, 1))
  const dias = diasDoMes(primeiroDia.getUTCFullYear(), primeiroDia.getUTCMonth())

  return (
    <section className="flex flex-col gap-3">
      <header className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Mês anterior"
          disabled={indiceDoMes === 0}
          onClick={() => setIndiceDoMes(indiceDoMes - 1)}
          className="size-12 rounded-xl border border-gray-300 text-2xl disabled:opacity-25"
        >
          ‹
        </button>
        <h2 className="text-xl font-semibold first-letter:uppercase">{nomeDoMes.format(primeiroDia)}</h2>
        <button
          type="button"
          aria-label="Próximo mês"
          disabled={indiceDoMes === totalDeMeses - 1}
          onClick={() => setIndiceDoMes(indiceDoMes + 1)}
          className="size-12 rounded-xl border border-gray-300 text-2xl disabled:opacity-25"
        >
          ›
        </button>
      </header>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DIAS_DA_SEMANA.map((diaDaSemana) => (
          <span key={diaDaSemana} className="text-xs font-semibold text-gray-500">
            {diaDaSemana}
          </span>
        ))}
        {dias.map((dia, i) => {
          const foraDoPeriodo = dia < hoje || dia > fim
          const escala = escalaDoDia(dia, ultimosDias.utc, ultimosDias.upa)
          return (
            <button
              key={dia}
              type="button"
              disabled={foraDoPeriodo}
              onClick={() => onSelecionar(dia)}
              style={i === 0 ? { gridColumnStart: primeiroDia.getUTCDay() + 1 } : undefined}
              className={cn(
                'relative flex aspect-square flex-col items-center justify-center rounded-lg border border-gray-200 text-lg leading-none',
                !foraDoPeriodo && ESCALA_COR[escala],
                foraDoPeriodo && 'text-gray-300',
                dia === hoje && 'border-2 border-gray-900 font-bold',
                dia >= selecao.inicio && dia <= selecao.fim && 'ring-4 ring-sky-500 ring-offset-1',
              )}
            >
              {Number(dia.slice(8))}
              {!foraDoPeriodo && <span className="text-xs">{ESCALA_ICONE[escala]}</span>}
              {melhorFolga.includes(dia) && <span className="absolute top-1 right-1 size-2 rounded-full bg-folga-boa" />}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Calendario
