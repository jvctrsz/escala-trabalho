import { useState, type FormEvent } from 'react'
import type { UltimosDias } from '../types'
import { Input } from './ui/Input'

interface ConfiguracaoProps {
  ultimosDias: UltimosDias | null
  onSalvar: (ultimosDias: UltimosDias) => void
}

const Configuracao = ({ ultimosDias, onSalvar }: ConfiguracaoProps) => {
  const [utc, setUtc] = useState(ultimosDias?.utc ?? '')
  const [upa, setUpa] = useState(ultimosDias?.upa ?? '')

  const salvar = (event: FormEvent) => {
    event.preventDefault()
    onSalvar({ utc, upa })
  }

  return (
    <form onSubmit={salvar} className="flex flex-col gap-6">
      <p className="text-lg text-gray-700">Informe o último dia em que trabalhou em cada lugar.</p>
      <Input name="utc" label="Último dia na UTC (dia)" type="date" value={utc} onChange={(event) => setUtc(event.target.value)} required />
      <Input name="upa" label="Último dia na UPA (noite)" type="date" value={upa} onChange={(event) => setUpa(event.target.value)} required />
      <button type="submit" className="rounded-xl bg-gray-900 p-4 text-lg font-semibold text-white">
        Ver agenda
      </button>
    </form>
  )
}

export default Configuracao
