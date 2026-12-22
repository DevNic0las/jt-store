import { useState } from 'react'
import { cn } from 'cn'

const WIDTH_PARAM = /([?&])w=\d+/
const VARIANT_WIDTHS = [400, 800, 1200] as const

/**
 * Deriva `srcSet` da URL canônica (que já carrega `w=`), cumprindo o orçamento
 * de imagens do design: o CDN entrega AVIF/WebP via auto=format e o navegador
 * escolhe a variante pelo espaço real do card.
 */
function srcVariants(url: string): string | undefined {
  if (!WIDTH_PARAM.test(url)) return undefined
  return VARIANT_WIDTHS.map((width) => `${url.replace(WIDTH_PARAM, `$1w=${width}`)} ${width}w`).join(', ')
}

interface ProductImageProps {
  src: string
  alt: string
  /** Dica de largura consumida junto com srcSet (ex.: "50vw", "80px"). */
  sizes?: string
  className?: string
  loading?: 'lazy' | 'eager'
}

/**
 * Imagem do catálogo com fallback local: se o CDN falhar, troca por um
 * placeholder inline (fundo cream + marca JT) sem layout shift — o wrapper
 * que usa ProductImage é quem controla aspect-ratio e clipping.
 */
export function ProductImage({ src, alt, sizes, className, loading = 'lazy' }: ProductImageProps) {
  // Guarda QUAL src falhou (e não um booleano): trocar a foto deriva
  // `failed = false` em render, sem efeito.
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = failedSrc === src

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-1 bg-cream px-2 text-center',
          className,
        )}
      >
        <span aria-hidden="true" className="font-heading text-2xl text-muted-foreground">
          JT
        </span>
        <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Imagem indisponível
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      srcSet={srcVariants(src)}
      sizes={sizes}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailedSrc(src)}
    />
  )
}
