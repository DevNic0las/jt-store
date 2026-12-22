import { useRef, useState } from 'react'
import { useCart } from '@/cart/CartContext'
import { buildOrderMessage, copyOrderMessage } from '@/cart/checkout'
import { ProductImage } from '@/components/ProductImage'
import { QuantityStepper } from '@/components/QuantityStepper'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { contactUrl } from '@/config/store'
import { formatPrice } from '@/lib/formatPrice'
import { Check, ShoppingBag, Trash2 } from 'lucide-react'
import { InstagramIcon } from '@/components/InstagramIcon'

type CheckoutState = { status: 'idle' } | { status: 'copied' } | { status: 'failed'; message: string }

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Drawer lateral do carrinho (Sheet do shadcn, base Radix). Estados: vazio
 * (próxima ação clara) e preenchido (itens, subtotal por linha, total).
 * O checkout copia a mensagem, abre o Instagram em nova aba e instrui a
 * colar — sem simular envio; os itens permanecem no carrinho.
 */
export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { lines, totalItems, total, setQty, remove } = useCart()
  const [checkout, setCheckout] = useState<CheckoutState>({ status: 'idle' })
  const [orderMessage, setOrderMessage] = useState('')
  const scrollRef = useRef<HTMLDivElement | null>(null)

  /** Fechar o drawer reinicia o fluxo de checkout (sem setState em effect). */
  function handleOpenChange(next: boolean): void {
    if (!next) setCheckout({ status: 'idle' })
    onOpenChange(next)
  }

  async function handleCheckout(): Promise<void> {
    if (lines.length === 0) return
    const message = buildOrderMessage(lines, total)
    setOrderMessage(message)
    const status = await copyOrderMessage(message)
    setCheckout(status === 'copied' ? { status: 'copied' } : { status: 'failed', message })
    window.open(contactUrl(), '_blank', 'noopener,noreferrer')
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }

  async function handleCopyAgain(): Promise<void> {
    const status = await copyOrderMessage(orderMessage)
    setCheckout(status === 'copied' ? { status: 'copied' } : { status: 'failed', message: orderMessage })
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-full flex-col gap-0 p-0 duration-300 ease-(--ease-soft) sm:max-w-sm"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border p-5">
          <div>
            <SheetTitle className="font-heading text-lg font-medium tracking-tight">Seu carrinho</SheetTitle>
            <SheetDescription className="mt-0.5 text-xs">
              {totalItems === 0 ? 'Nenhuma peça ainda' : `${totalItems} ${totalItems === 1 ? 'peça' : 'peças'}`}
            </SheetDescription>
          </div>
          <button
            type="button"
            aria-label="Fechar carrinho"
            onClick={() => onOpenChange(false)}
            className="grid size-11 place-items-center rounded-full text-foreground/70 transition-colors duration-(--dur-fast) hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden="true" className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingBag aria-hidden="true" className="size-10 text-muted-foreground/50" strokeWidth={1.5} />
            <h3 className="font-heading text-lg font-medium tracking-tight">Seu carrinho está vazio.</h3>
            <p className="max-w-56 text-sm leading-relaxed text-muted-foreground">
              Escolha uma peça, o tamanho e a cor — a gente separa tudo aqui.
            </p>
            <Button
              variant="outline"
              className="mt-2 h-11 rounded-md px-5 text-[13px]"
              onClick={() => {
                onOpenChange(false)
                document.getElementById('colecao')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              Ver a coleção
            </Button>
          </div>
        ) : (
          <>
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-5">
                {lines.map((line) => {
                  const key = `${line.productId}__${line.size}__${line.color}`
                  const variationLabel = `${line.product.name} (${line.size}/${line.color})`
                  return (
                    <li key={key} className="flex gap-3">
                      <div className="w-16 shrink-0 overflow-hidden rounded-md bg-cream">
                        <ProductImage
                          src={line.product.images[0].url}
                          alt={line.product.images[0].alt}
                          sizes="64px"
                          className="aspect-[4/5] h-20 w-full object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium leading-snug">{line.product.name}</h3>
                          <span className="shrink-0 text-sm font-medium tabular-nums">
                            {formatPrice(line.lineTotal)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Tamanho {line.size} · Cor {line.color}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <QuantityStepper
                            value={line.qty}
                            label={variationLabel}
                            decrementDisabled={line.qty <= 1}
                            onDecrement={() => setQty(key, line.qty - 1)}
                            onIncrement={() => setQty(key, line.qty + 1)}
                          />
                          <button
                            type="button"
                            aria-label={`Remover ${variationLabel} do carrinho`}
                            onClick={() => remove(key)}
                            className="grid size-11 place-items-center rounded-md text-muted-foreground transition-colors duration-(--dur-fast) hover:bg-muted hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Trash2 aria-hidden="true" className="size-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          {formatPrice(line.unitPrice)} a unidade
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="border-t border-border p-5">
              {checkout.status !== 'idle' && (
                <div className="mb-4">
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-md border border-border bg-cream p-3 text-xs leading-relaxed text-foreground"
                  >
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-foreground" />
                    {checkout.status === 'copied' ? (
                      <p>
                        Copiamos seu pedido! Agora é só colar na conversa do Instagram e enviar.
                        <span className="mt-1 block text-muted-foreground">Seu carrinho continua salvo aqui.</span>
                      </p>
                    ) : (
                      <p>
                        Não conseguimos copiar automaticamente. Copie o texto abaixo à mão e cole no direct do
                        Instagram.
                      </p>
                    )}
                  </div>
                  {checkout.status === 'failed' && (
                    <textarea
                      readOnly
                      value={orderMessage}
                      aria-label="Mensagem do pedido para copiar manualmente"
                      onFocus={(event) => event.currentTarget.select()}
                      className="mt-2 h-32 w-full resize-none rounded-md border border-border bg-card p-3 font-mono text-[11px] leading-relaxed text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  )}
                  <button
                    type="button"
                    onClick={handleCopyAgain}
                    className="mt-2 text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Copiar novamente
                  </button>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">
                  Total ({totalItems} {totalItems === 1 ? 'peça' : 'peças'})
                </span>
                <span className="font-heading text-lg font-medium tabular-nums">{formatPrice(total)}</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">Frete combinado no direct.</p>
              <Button
                type="button"
                onClick={handleCheckout}
                className="mt-4 h-12 w-full rounded-md text-[13px] uppercase tracking-[0.14em] transition-[background-color,box-shadow,transform] duration-(--dur-fast) ease-(--ease-soft) active:scale-[0.98]"
              >
                <InstagramIcon aria-hidden="true" className="size-4" />
                Finalizar pedido pelo Instagram
              </Button>
              <Separator className="my-4" />
              <Button
                variant="ghost"
                className="h-11 w-full rounded-md text-sm"
                onClick={() => onOpenChange(false)}
              >
                Continuar comprando
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
