import { InstagramIcon } from '@/components/InstagramIcon'
import { contactUrl, store } from '@/config/store'
import { PAGE_CONTAINER } from '@/lib/layout'

const FOOTER_LINKS = [
  { href: '#top', label: 'Início' },
  { href: '#categorias', label: 'Categorias' },
  { href: '#colecao', label: 'Coleção' },
  { href: '#contato', label: 'Contato' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className={`${PAGE_CONTAINER} py-12`}>
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="flex items-baseline gap-1.5">
              <span className="font-heading text-lg font-semibold tracking-tight">JT</span>
              <span className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">STORE</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{store.tagline}</p>
          </div>
          <nav aria-label="Links do rodapé">
            <ul className="flex flex-col gap-1 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex h-11 items-center text-foreground/80 underline-offset-4 transition-colors duration-(--dur-fast) hover:text-foreground hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <a
              href={contactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 text-sm text-foreground/80 underline-offset-4 transition-colors duration-(--dur-fast) hover:text-foreground hover:underline"
            >
              <InstagramIcon className="size-4 shrink-0" />
              @{store.instagramHandle}
              <span className="sr-only">(abre em nova aba)</span>
            </a>
            <p className="mt-2 text-sm text-muted-foreground">Atendimento e pedidos pelo direct.</p>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© 2026 JT.STORE — Catálogo demonstrativo. Dados fictícios para demonstração.</p>
          <p className="mt-1">Fotos: Unsplash.</p>
        </div>
      </div>
    </footer>
  )
}
