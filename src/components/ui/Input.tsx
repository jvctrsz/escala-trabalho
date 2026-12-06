import type { ChangeEvent } from 'react'
import { cn } from '../../utils/cn'
import { Label } from './Label'

export interface InputProps {
  name: string
  label: string
  type?: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  className?: string // controla apenas o wrapper externo
}

export const Input = ({ name, label, type = 'text', value, onChange, required, className }: InputProps) => {
  return (
    <div className={cn('flex flex-col', className)}>
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-gray-300 bg-white p-2 text-lg outline-none focus:border-gray-900"
      />
    </div>
  )
}
