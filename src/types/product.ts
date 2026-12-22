// Contrato de dados do catálogo: tipos, categorias e vocabulário compartilhados
// por data, config e componentes. A formatação de preço mora em src/lib/formatPrice.ts.

export type ProductCategory = 'feminino' | 'masculino' | 'pijamas' | 'lingerie'

export type Gender = 'feminino' | 'masculino' | 'unissex'

export interface ProductImage {
  url: string
  alt: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  gender: Gender
  images: ProductImage[]
  sizes: string[]
  /** Variações de cor disponíveis; a primeira é a da foto principal. */
  colors: string[]
  available: boolean
}

export type CategoryId = ProductCategory | 'todos'

export const CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'feminino', label: 'Feminino' },
  { id: 'masculino', label: 'Masculino' },
  { id: 'pijamas', label: 'Pijamas' },
  { id: 'lingerie', label: 'Lingerie' },
] as const satisfies readonly { id: CategoryId; label: string }[]
