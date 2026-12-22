import { InstagramIcon } from '@/components/InstagramIcon'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { contactUrl, store } from '@/config/store'
import { CTA, EYEBROW, PAGE_CONTAINER } from '@/lib/layout'

export function ContactSection() {
  return (
    <section id="contato" className="relative scroll-mt-16 border-t border-border">
      <div
        aria-hidden="true"
        className="jt-bloom jt-bloom--blush -left-20 top-1/2 size-72 sm:size-96"
      />
      <div className={`relative ${PAGE_CONTAINER} py-16 md:py-24`}>
        <Reveal className="max-w-xl">
          <p className={EYEBROW}>Contato</p>
          <h2 className="mt-3 font-heading text-section font-medium tracking-tight">
            Pedidos e dúvidas pelo Instagram
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A gente responde no direct: tire dúvidas de medida, combine a troca e feche seu pedido
            conversando com @{store.instagramHandle}.
          </p>
          <Button asChild className={`mt-8 ${CTA}`}>
            <a href={contactUrl()} target="_blank" rel="noopener noreferrer">
              <InstagramIcon className="size-4" />
              Abrir @{store.instagramHandle}
            </a>
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">Abre o perfil em uma nova aba.</p>
        </Reveal>
      </div>
    </section>
  )
}
