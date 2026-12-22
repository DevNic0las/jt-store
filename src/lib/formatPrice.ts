const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

/** Preço do catálogo em reais, formato pt-BR (ex.: 189,90 → "R$ 189,90"). */
export function formatPrice(value: number): string {
  return brlFormatter.format(value)
}
