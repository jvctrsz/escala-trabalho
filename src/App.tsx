import { useState } from 'react'
import Calendario from './components/Calendario'
import Configuracao from './components/Configuracao'
import Consulta from './components/Consulta'
import Legenda from './components/Legenda'
import MelhoresFolgas from './components/MelhoresFolgas'
import { diasDaFolga, escalaDoDia, fimDoPeriodo, hoje, melhoresFolgas } from './escala'
import type { Selecao, UltimosDias } from './types'

const CHAVE = 'ultimosDias'

const lerUltimosDias = (): UltimosDias | null => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? 'null')
  } catch {
    return null // dado corrompido: pede as datas de novo
  }
}

const App = () => {
  const [ultimosDias, setUltimosDias] = useState(lerUltimosDias)
  const [editando, setEditando] = useState(!ultimosDias)
  const dataDeHoje = hoje()
  const fim = fimDoPeriodo(dataDeHoje)
  const [selecao, setSelecao] = useState<Selecao>({ inicio: dataDeHoje, fim: dataDeHoje })
  // Dia tocado que espera um 2º toque para virar período (null = próximo toque escolhe um dia novo).
  const [inicioDoPeriodo, setInicioDoPeriodo] = useState<string | null>(null)

  const selecionar = (dia: string) => {
    if (inicioDoPeriodo && dia > inicioDoPeriodo) {
      setSelecao({ inicio: inicioDoPeriodo, fim: dia })
      setInicioDoPeriodo(null)
      return
    }
    setSelecao({ inicio: dia, fim: dia })
    setInicioDoPeriodo(dia)
  }

  const salvar = (novosDias: UltimosDias) => {
    localStorage.setItem(CHAVE, JSON.stringify(novosDias))
    setUltimosDias(novosDias)
    setEditando(false)
  }

  if (editando || !ultimosDias) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-4">
        <h1 className="text-2xl font-bold text-gray-900">Agenda de Escalas</h1>
        <Configuracao ultimosDias={ultimosDias} onSalvar={salvar} onCancelar={ultimosDias ? () => setEditando(false) : undefined} />
      </main>
    )
  }

  const folgas = melhoresFolgas(selecao.inicio, selecao.fim, ultimosDias.utc, ultimosDias.upa).slice(0, 3)
  // Só os dias de folga, dentro da seleção, do melhor tempo livre (não marca dia de plantão).
  const melhorFolga = (folgas[0] ? diasDaFolga(folgas[0]) : []).filter(
    (dia) => dia >= selecao.inicio && dia <= selecao.fim && escalaDoDia(dia, ultimosDias.utc, ultimosDias.upa) === 'folga',
  )
  const ehPeriodo = selecao.inicio !== selecao.fim

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-4 md:max-w-5xl md:p-8">
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold text-gray-900">Agenda de Escalas</h1>
        <button type="button" onClick={() => setEditando(true)} className="rounded-xl border border-gray-300 px-3 py-2 text-sm">
          Alterar datas
        </button>
      </header>
      <div className="flex flex-col gap-6 md:grid md:grid-cols-2 md:items-start md:gap-10">
        <div className="flex flex-col gap-4">
          <Legenda />
          <Calendario
            ultimosDias={ultimosDias}
            hoje={dataDeHoje}
            fim={fim}
            selecao={selecao}
            onSelecionar={selecionar}
            melhorFolga={melhorFolga}
          />
          <p className="rounded-xl bg-sky-50 p-3 text-base text-sky-900">
            {inicioDoPeriodo
              ? 'Para ver vários dias, toque agora no último dia do período.'
              : 'Toque num dia para ver a escala. Para um período, toque no primeiro e depois no último dia.'}
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {/* Num período a lista de dias é longa: as folgas, que são o resumo, vêm antes. */}
          {ehPeriodo && <MelhoresFolgas folgas={folgas} />}
          <Consulta selecao={selecao} ultimosDias={ultimosDias} hoje={dataDeHoje} />
          {!ehPeriodo && <MelhoresFolgas folgas={folgas} />}
        </div>
      </div>
    </main>
  )
}

export default App
