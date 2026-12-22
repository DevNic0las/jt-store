import { ProductImage } from '@/components/ProductImage'
import { CATEGORY_THUMBS } from '@/data/products'
import { CATEGORIES, type CategoryId } from '@/types/product'
import { EYEBROW, PAGE_CONTAINER } from '@/lib/layout'

interface CategoryGridProps {
  activeCategory: CategoryId
  counts: Record<CategoryId, number>
  onChangeCategory: (id: CategoryId) => void
}

function scrollToCatalog(): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('colecao')?.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}

export function CategoryGrid({ activeCategory, counts, onChangeCategory }: CategoryGridProps) {
  return (
    <section id="categorias" className="scroll-mt-16 py-16 md:py-24">
      <div className={PAGE_CONTAINER}>
        <p className={EYEBROW}>Categorias</p>
        <h2 className="mt-3 font-heading text-section font-medium tracking-tight">Escolha por onde começar</h2>
        <div className="mt-8 flex flex-wrap gap-4 sm:gap-5">
          {CATEGORIES.map((category) => {
            const active = category.id === activeCategory
            const count = counts[category.id]
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onChangeCategory(category.id)
                  scrollToCatalog()
                }}
                className="w-16 rounded-md text-left transition-transform duration-(--dur-fast) ease-(--ease-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:-translate-y-0.5 active:scale-[0.98] sm:w-20"
              >
                <span
                  className={`block aspect-[4/5] w-full overflow-hidden rounded-md bg-cream ring-1 transition-[box-shadow] duration-(--dur-fast) ease-(--ease-soft) ${
                    active ? 'ring-foreground' : 'ring-transparent hover:ring-border'
                  }`}
                >
                  <ProductImage
                    src={CATEGORY_THUMBS[category.id]}
                    alt={`Categoria ${category.label}`}
                    sizes="80px"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className={`mt-2 block text-sm leading-tight ${active ? 'font-medium' : ''}`}>
                  {category.label}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {count} {count === 1 ? 'peça' : 'peças'}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
