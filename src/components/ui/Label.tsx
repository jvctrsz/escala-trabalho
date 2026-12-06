export interface LabelProps {
  htmlFor: string
  children: string
}

export const Label = ({ htmlFor, children }: LabelProps) => (
  <label htmlFor={htmlFor} className="text-lg font-semibold text-gray-900">
    {children}:
  </label>
)
