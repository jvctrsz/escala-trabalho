import { useState } from 'react'
import Calendario from './components/Calendario'
import Configuracao from './components/Configuracao'
import Legenda from './components/Legenda'
import { fimDoPeriodo, hoje } from './escala'
import type { UltimosDias } from './types'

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

  const salvar = (novosDias: UltimosDias) => {
    localStorage.setItem(CHAVE, JSON.stringify(novosDias))
    setUltimosDias(novosDias)
    setEditando(false)
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-4">
      <h1 className="text-2xl font-bold text-gray-900">Agenda de Escalas</h1>
      {editando || !ultimosDias ? (
        <Configuracao ultimosDias={ultimosDias} onSalvar={salvar} />
      ) : (
        <>
          <Calendario ultimosDias={ultimosDias} hoje={dataDeHoje} fim={fim} />
          <Legenda />
          <button type="button" onClick={() => setEditando(true)} className="self-start rounded-xl border border-gray-300 px-4 py-2 text-base">
            Trocar datas
          </button>
        </>
      )}
    </main>
  )
}

export default App
