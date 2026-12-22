import { InstagramIcon } from '@/components/InstagramIcon'
import { contactUrl, store } from '@/config/store'
import { PAGE_CONTAINER } from '@/lib/layout'

const NAV_LINKS = [
  { href: '#colecao', label: 'Coleção' },
  { href: '#contato', label: 'Contato' },
] as const

const BRAND_CONTAINER = `flex h-16 w-full items-center justify-between ${PAGE_CONTAINER}`

function Brand() {
  return (
    <a
      href="#top"
      aria-label="JT.STORE — início"
      className="flex items-baseline gap-1.5 underline-offset-4 hover:underline"
    >
      <span className="font-heading text-lg font-semibold tracking-tight">JT</span>
      <span className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">STORE</span>
    </a>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className={BRAND_CONTAINER}>
        <Brand />
        <nav aria-label="Navegação principal" className="hidden gap-8 text-sm md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={contactUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="-mr-2 flex size-11 items-center justify-center gap-2 rounded-md text-foreground/80 transition-colors duration-(--dur-fast) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:mr-0 sm:size-auto sm:justify-start sm:underline-offset-4 sm:hover:underline"
        >
          <InstagramIcon className="size-5 shrink-0" />
          <span className="hidden text-sm sm:inline">@{store.instagramHandle}</span>
          <span className="sr-only">Perfil da JT.STORE no Instagram (abre em nova aba)</span>
        </a>
      </div>
    </header>
  )
}
