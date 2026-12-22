import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { CartDrawer } from '@/components/CartDrawer'
import { InstagramIcon } from '@/components/InstagramIcon'
import { useCart } from '@/cart/CartContext'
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
  const [cartOpen, setCartOpen] = useState(false)
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className={BRAND_CONTAINER}>
        <Brand />
        <div className="flex items-center gap-1 sm:gap-4">
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 text-sm md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground/80 underline-offset-4 transition-colors duration-(--dur-fast) hover:text-foreground hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-label={`Abrir carrinho (${totalItems} ${totalItems === 1 ? 'peça' : 'peças'})`}
            onClick={() => setCartOpen(true)}
            className="relative -mr-1 grid size-11 place-items-center rounded-md text-foreground/80 transition-colors duration-(--dur-fast) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ShoppingBag aria-hidden="true" className="size-5" />
            {totalItems > 0 && (
              <span
                key={totalItems}
                aria-hidden="true"
                className="jt-pop absolute right-0 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-[10px] font-medium leading-none text-background"
              >
                {totalItems}
              </span>
            )}
          </button>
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
      </div>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  )
}
