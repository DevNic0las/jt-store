import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { CategoryGrid } from '@/components/CategoryGrid'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { ProductDetails } from '@/components/ProductDetails'
import { ProductFilters } from '@/components/ProductFilters'
import { ProductGrid } from '@/components/ProductGrid'
import { Reveal } from '@/components/Reveal'
import { products } from '@/data/products'
import { useCatalogQuery } from '@/hooks/useCatalogQuery'
import { EYEBROW, PAGE_CONTAINER } from '@/lib/layout'
import { CATEGORIES, type CategoryId } from '@/types/product'

/** Contagens por categoria derivadas dos dados estáticos (uma vez por módulo). */
const CATEGORY_COUNTS: Record<CategoryId, number> = {
  todos: products.length,
  feminino: products.filter((product) => product.category === 'feminino').length,
  masculino: products.filter((product) => product.category === 'masculino').length,
  pijamas: products.filter((product) => product.category === 'pijamas').length,
  lingerie: products.filter((product) => product.category === 'lingerie').length,
}

/** Busca sem acento e sem caixa: "trico" encontra "Tricô". */
function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function Home() {
  const { category, query, selectedId, setCategory, setQuery, openProduct, closeProduct, clearFilters } =
    useCatalogQuery()

  const visible = useMemo(() => {
    const normalizedQuery = normalizeText(query)
    return products.filter((product) => {
      if (category !== 'todos' && product.category !== category) return false
      if (normalizedQuery && !normalizeText(product.name).includes(normalizedQuery)) return false
      return true
    })
  }, [category, query])

  const selectedProduct = selectedId ? (products.find((product) => product.id === selectedId) ?? null) : null

  const activeCategoryLabel = CATEGORIES.find((entry) => entry.id === category)?.label ?? category
  const trimmedQuery = query.trim()
  const emptyCopy = trimmedQuery && category !== 'todos'
    ? `Nenhum resultado para “${trimmedQuery}” em ${activeCategoryLabel}.`
    : trimmedQuery
      ? `Nenhum resultado para “${trimmedQuery}”.`
      : category !== 'todos'
        ? `Ainda não há peças na categoria ${activeCategoryLabel}.`
        : 'A coleção está vazia por enquanto.'

  const emptyState = (
    <div role="status" className="py-20 text-center">
      <h3 className="font-heading text-2xl font-medium tracking-tight">Nada por aqui ainda.</h3>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{emptyCopy}</p>
      <Button variant="outline" onClick={clearFilters} className="mt-6 h-10 rounded-md px-5 text-[13px]">
        Limpar filtros
      </Button>
    </div>
  )

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Reveal>
          <CategoryGrid activeCategory={category} counts={CATEGORY_COUNTS} onChangeCategory={setCategory} />
        </Reveal>
        <section id="colecao" className="scroll-mt-16 border-t border-border">
          <Reveal className={`${PAGE_CONTAINER} py-16 md:py-24`}>
            <p className={EYEBROW}>Catálogo</p>
            <h2 className="mt-3 font-heading text-section font-medium tracking-tight">Coleção</h2>
            <div className="mt-8">
              <ProductFilters
                category={category}
                query={query}
                resultCount={visible.length}
                onCategoryChange={setCategory}
                onQueryChange={setQuery}
                onClear={clearFilters}
              />
            </div>
            <div className="mt-10">
              <ProductGrid
                products={visible}
                isLoading={false}
                emptyState={emptyState}
                onOpen={openProduct}
                activeId={selectedId}
              />
            </div>
          </Reveal>
        </section>
        <ContactSection />
      </main>
      <Footer />
      <ProductDetails
        product={selectedProduct}
        open={selectedProduct !== null}
        onOpenChange={(next) => {
          if (!next) closeProduct()
        }}
      />
    </div>
  )
}
