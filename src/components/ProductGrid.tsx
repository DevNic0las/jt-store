import type { ReactNode } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { Skeleton } from '@/components/ui/skeleton'
import type { Product } from '@/types/product'

const GRID = 'grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  emptyState: ReactNode
  onOpen: (id: string) => void
  /** Id do produto com dialog aberto — feedback visual no card. */
  activeId?: string | null
}

function LoadingCatalog() {
  return (
    <div className={GRID} aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="space-y-3">
          <Skeleton className="aspect-[3/4] w-full rounded-md" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      ))}
    </div>
  )
}

export function ProductGrid({ products, isLoading, emptyState, onOpen, activeId = null }: ProductGridProps) {
  if (isLoading) return <LoadingCatalog />
  if (products.length === 0) return emptyState
  return (
    <div className={GRID}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onOpen={onOpen}
          active={activeId === product.id}
        />
      ))}
    </div>
  )
}
