import { useState, type FormEvent } from 'react'
import type { UltimosDias } from '../types'
import { Input } from './ui/Input'

interface ConfiguracaoProps {
  ultimosDias: UltimosDias | null
  onSalvar: (ultimosDias: UltimosDias) => void
  onCancelar?: () => void
}

const Configuracao = ({ ultimosDias, onSalvar, onCancelar }: ConfiguracaoProps) => {
  const [utc, setUtc] = useState(ultimosDias?.utc ?? '')
  const [upa, setUpa] = useState(ultimosDias?.upa ?? '')

  const salvar = (event: FormEvent) => {
    event.preventDefault()
    onSalvar({ utc, upa })
  }

  return (
    <form onSubmit={salvar} className="flex flex-col gap-6">
      <p className="text-lg text-gray-700">Qual foi o último dia de trabalho em cada lugar? Pode ser hoje.</p>
      <Input name="utc" label="☀️ Último dia na UTC (dia, 7h às 19h)" type="date" value={utc} onChange={(event) => setUtc(event.target.value)} required />
      <Input name="upa" label="🌙 Último dia na UPA (noite, 19h às 7h)" type="date" value={upa} onChange={(event) => setUpa(event.target.value)} required />
      <button type="submit" className="rounded-xl bg-gray-900 p-4 text-lg font-semibold text-white">
        Ver agenda
      </button>
      {onCancelar && (
        <button type="button" onClick={onCancelar} className="rounded-xl border border-gray-300 p-3 text-lg">
          Cancelar
        </button>
      )}
    </form>
  )
}

export default Configuracao
