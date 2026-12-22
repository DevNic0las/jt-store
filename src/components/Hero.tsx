import { ProductImage } from '@/components/ProductImage'
import { Button } from '@/components/ui/button'
import { HERO } from '@/data/products'
import { store } from '@/config/store'
import { CTA, PAGE_CONTAINER } from '@/lib/layout'

/**
 * Hero: entrada em cascata (jt-rise com atrasos), imagem com settle sutil e
 * dois blooms ambientais discretos (blush à direita, areia à esquerda).
 * Tudo desligado com prefers-reduced-motion (src/index.css).
 */
export function Hero() {
  return (
    <section id="top" className="relative scroll-mt-16 overflow-hidden pb-12 pt-10 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="jt-bloom jt-bloom--sand -left-24 -top-16 size-72 sm:size-96"
      />
      <div
        aria-hidden="true"
        className="jt-bloom jt-bloom--blush -right-28 top-24 size-80 sm:size-[26rem] md:top-16"
      />
      <div className={`relative grid w-full items-center gap-10 ${PAGE_CONTAINER} md:grid-cols-12`}>
        <div className="md:col-span-7">
          <p className="hero-rise text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            Coleção nova
          </p>
          <h1 className="hero-rise mt-4 font-heading text-display font-medium tracking-tight [animation-delay:80ms]">
            Peças com intenção, vestidas todos os dias.
          </h1>
          <p className="hero-rise mt-5 max-w-md text-sm leading-relaxed text-muted-foreground [animation-delay:160ms] md:text-base">
            {store.tagline} Escolha a peça, o tamanho e faça seu pedido pelo Instagram.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-4 [animation-delay:240ms]">
            <Button asChild className={CTA}>
              <a href="#colecao">Explorar produtos</a>
            </Button>
            <a
              href="#categorias"
              className="text-sm text-foreground/80 underline-offset-4 transition-colors duration-(--dur-fast) hover:text-foreground hover:underline"
            >
              Conhecer categorias
            </a>
          </div>
          <p className="hero-rise mt-6 text-xs text-muted-foreground [animation-delay:320ms]">
            Atendimento e pedidos pelo Instagram.
          </p>
        </div>
        <div className="hero-settle relative md:col-span-5 [animation-delay:120ms]">
          <div
            aria-hidden="true"
            className="jt-bloom jt-bloom--blush -inset-8 rounded-md opacity-80"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-cream shadow-halo md:aspect-[4/5]">
            <ProductImage
              src={HERO.url}
              alt={HERO.alt}
              loading="eager"
              sizes="(min-width: 768px) 40vw, 92vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
