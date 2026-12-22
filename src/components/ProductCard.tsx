import { Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ProductImage } from '@/components/ProductImage'
import { formatPrice } from '@/lib/formatPrice'
import { CATEGORIES, type Product } from '@/types/product'

const CARD_IMAGE_SIZES = '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw'

function categoryLabel(category: Product['category']): string {
  return CATEGORIES.find((entry) => entry.id === category)?.label ?? category
}

/** Hint de tamanhos do design.md §4: letras em lista, números em intervalo. */
function sizesHint(sizes: readonly string[]): string {
  if (sizes.length === 0) return ''
  const numeric = sizes.every((size) => /^\d{2}$/.test(size))
  return numeric ? `${sizes[0]}–${sizes[sizes.length - 1]}` : sizes.join(' · ')
}

interface ProductCardProps {
  product: Product
  onOpen: (id: string) => void
  /** Dialog aberto para este produto — feedback visual no card. */
  active?: boolean
}

/**
 * Card do catálogo. O botão "esticado" cobre o card inteiro (clique e foco em
 * qualquer ponto), enquanto o nome fica fora do botão como heading real —
 * `<button>` só aceita phrasing content, então o h3 precisa ser irmão.
 * Hover: imagem escala até 1.02 (250–300ms) + sombra natural; nada depende
 * exclusivamente de hover para funcionar.
 */
export function ProductCard({ product, onOpen, active = false }: ProductCardProps) {
  const image = product.images[0]
  return (
    <article className="group relative">
      <div
        className={`relative aspect-[3/4] overflow-hidden rounded-md bg-cream shadow-soft transition-[box-shadow] duration-(--dur-base) ease-(--ease-soft) group-hover:shadow-lift ${
          active ? 'ring-2 ring-foreground ring-offset-2 ring-offset-background' : ''
        }`}
      >
        <ProductImage
          src={image.url}
          alt={image.alt}
          sizes={CARD_IMAGE_SIZES}
          className={`h-full w-full object-cover transition-transform duration-(--dur-base) ease-(--ease-soft) motion-safe:group-hover:scale-[1.02] ${
            product.available ? '' : 'opacity-60'
          }`}
        />
        {!product.available && (
          <Badge
            variant="outline"
            className="absolute left-3 top-3 border-border bg-background/90 uppercase tracking-[0.14em] text-foreground"
          >
            Esgotado
          </Badge>
        )}
        {/* Quick add: tamanho é pessoal, então o botão abre o dialog para
            escolher tamanho/cor antes de entrar no carrinho. Peças esgotadas
            não entram no carrinho — o caminho é perguntar reposição. */}
        {product.available && (
          <button
            type="button"
            aria-label={`Adicionar ${product.name} ao carrinho — escolha o tamanho`}
            onClick={() => onOpen(product.id)}
            className="absolute bottom-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-background/90 text-foreground shadow-soft backdrop-blur-xs transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-soft) hover:bg-background active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus aria-hidden="true" className="size-5" />
          </button>
        )}
      </div>
      <div className="pt-3">
        <h3 className="font-heading text-[17px] leading-snug">
          <span className="underline-offset-4 decoration-1 group-hover:underline">{product.name}</span>
        </h3>
        <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          {categoryLabel(product.category)}
        </p>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-medium tabular-nums">{formatPrice(product.price)}</span>
          <span className="text-xs text-muted-foreground">{sizesHint(product.sizes)}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={() => onOpen(product.id)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="absolute inset-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      />
    </article>
  )
}
