import { Minus, Plus } from 'lucide-react'

interface QuantityStepperProps {
  value: number
  /** Nome do item — compõe os aria-labels. */
  label: string
  onDecrement: () => void
  onIncrement: () => void
  decrementDisabled?: boolean
}

/**
 * Controle de quantidade: botões de 44px (alvo de toque), leitura anunciada
 * via aria-live. Decrementar fica desabilitado em 1 — remover é ação do
 * botão de lixeira, com semântica própria.
 */
export function QuantityStepper({ value, label, onDecrement, onIncrement, decrementDisabled = false }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center rounded-md border border-border">
      <button
        type="button"
        aria-label={`Diminuir quantidade de ${label}`}
        disabled={decrementDisabled}
        onClick={onDecrement}
        className="grid size-11 place-items-center rounded-l-md text-foreground/70 transition-colors duration-(--dur-fast) hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <span aria-live="polite" className="w-9 text-center text-sm font-medium tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Aumentar quantidade de ${label}`}
        onClick={onIncrement}
        className="grid size-11 place-items-center rounded-r-md text-foreground/70 transition-colors duration-(--dur-fast) hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
