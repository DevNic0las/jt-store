import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from 'cn'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Atraso da transição (ms) — compõe cadência entre seções vizinhas. */
  delayMs?: number
}

/**
 * Scroll reveal: opacity + translateY, disparado uma única vez quando o
 * bloco entra na viewport (IntersectionObserver, threshold 15%). Sem
 * IntersectionObserver o conteúdo é exibido direto — nunca escondido.
 * `prefers-reduced-motion` desliga a animação no CSS (src/index.css).
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('reveal-in')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('reveal-in')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  )
}
