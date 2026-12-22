import { useEffect, useRef, useState } from 'react'
import { useCart } from '@/cart/CartContext'
import { ProductImage } from '@/components/ProductImage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Check, ShoppingBag, XIcon } from 'lucide-react'
import { buildInterestMessage, openInterest, store } from '@/config/store'
import { formatPrice } from '@/lib/formatPrice'
import { EYEBROW } from '@/lib/layout'
import { CATEGORIES, type Product } from '@/types/product'
import { cn } from 'cn'

interface ProductDetailsProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DETAIL_IMAGE_SIZES = '(min-width: 768px) 52vw, 92vw'

const VARIATION_CHIP =
  'grid h-11 w-12 place-items-center rounded-md border border-border text-sm transition-[color,background-color,border-color,transform] duration-(--dur-fast) ease-(--ease-soft) active:scale-[0.97] ' +
  'peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background ' +
  'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background'

const DETAIL_BODY =
  'flex flex-col gap-4 p-6 md:p-8'

interface ProductBodyProps {
  product: Product
}

/**
 * Conteúdo interativo do dialog. Monta do zero a cada abertura (o Radix
 * desmonta o conteúdo ao fechar), então tamanho, erro e confirmação reiniciam
 * naturalmente — sem efeito de reset.
 */
function ProductBody({ product }: ProductBodyProps) {
  const { add } = useCart()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0])
  const [sizeMissing, setSizeMissing] = useState(false)
  const [requested, setRequested] = useState(false)
  const [added, setAdded] = useState(false)
  const firstSizeRef = useRef<HTMLInputElement | null>(null)

  // Feedback "adicionado" some sozinho; o timer é limpo no unmount.
  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 2400)
    return () => window.clearTimeout(timer)
  }, [added])

  const categoryLabel = CATEGORIES.find((entry) => entry.id === product.category)?.label ?? product.category

  function handleAddToCart(): void {
    if (selectedSize === null) {
      setSizeMissing(true)
      firstSizeRef.current?.focus()
      return
    }
    add(product.id, selectedSize, selectedColor)
    setAdded(true)
  }

  function requestProduct(): void {
    if (selectedSize === null) {
      setSizeMissing(true)
      firstSizeRef.current?.focus()
      return
    }
    setRequested(true)
    openInterest(product, selectedSize, selectedColor)
  }

  return (
    <div className={DETAIL_BODY}>
      <div className="flex items-center justify-between gap-3">
        <p className={EYEBROW}>{categoryLabel}</p>
        {!product.available && (
          <Badge
            variant="outline"
            className="shrink-0 border-border bg-background/90 uppercase tracking-[0.14em] text-foreground"
          >
            Esgotado
          </Badge>
        )}
      </div>
      <DialogTitle asChild>
        <h3 className="font-heading text-2xl font-medium leading-tight tracking-tight">{product.name}</h3>
      </DialogTitle>
      <p className="text-lg font-medium tabular-nums">{formatPrice(product.price)}</p>
      <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
        {product.description}
      </DialogDescription>
      <fieldset
        aria-describedby={sizeMissing ? 'jt-size-error' : undefined}
        className={cn('rounded-md border p-4', sizeMissing ? 'border-destructive' : 'border-border')}
      >
        <legend className={cn('px-1', EYEBROW)}>Tamanho</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.sizes.map((size, index) => (
            <label key={size} className="cursor-pointer">
              <input
                ref={index === 0 ? firstSizeRef : undefined}
                type="radio"
                name={`size-${product.id}`}
                value={size}
                checked={selectedSize === size}
                onChange={() => {
                  setSelectedSize(size)
                  setSizeMissing(false)
                }}
                className="peer sr-only"
              />
              <span className={VARIATION_CHIP}>{size}</span>
            </label>
          ))}
        </div>
        {sizeMissing && (
          <p role="alert" aria-live="assertive" id="jt-size-error" className="mt-3 text-xs text-destructive">
            Escolha um tamanho antes de pedir.
          </p>
        )}
      </fieldset>
      {product.colors.length > 1 ? (
        <fieldset className="rounded-md border border-border p-4">
          <legend className={cn('px-1', EYEBROW)}>Cor</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <label key={color} className="cursor-pointer">
                <input
                  type="radio"
                  name={`color-${product.id}`}
                  value={color}
                  checked={selectedColor === color}
                  onChange={() => setSelectedColor(color)}
                  className="peer sr-only"
                />
                <span className={VARIATION_CHIP}>{color}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="text-xs text-muted-foreground">Cor: {selectedColor}</p>
      )}
      <div className="mt-auto flex flex-col gap-2">
        {product.available && (
          <Button
            type="button"
            onClick={handleAddToCart}
            className="h-12 rounded-md text-[13px] uppercase tracking-[0.14em] transition-[background-color,box-shadow,transform] duration-(--dur-fast) ease-(--ease-soft) hover:shadow-[0_10px_28px_-14px_oklch(0.205_0.014_60/0.3)] active:scale-[0.98]"
          >
            {added ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <ShoppingBag aria-hidden="true" className="size-4" />
            )}
            {added ? 'Adicionado ao carrinho' : 'Adicionar ao carrinho'}
          </Button>
        )}
        <Button
          type="button"
          variant={product.available ? 'outline' : 'default'}
          onClick={requestProduct}
          className="h-12 rounded-md text-[13px] uppercase tracking-[0.14em] transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-soft) active:scale-[0.98]"
        >
          Pedir pelo Instagram
        </Button>
        {added && (
          <p role="status" className="text-xs leading-relaxed text-foreground">
            {product.name} ({selectedSize}/{selectedColor}) está no carrinho.
          </p>
        )}
        {requested && selectedSize ? (
          <p role="status" className="text-xs leading-relaxed text-muted-foreground">
            Instagram aberto em nova aba. Mensagem pronta: “
            {buildInterestMessage(product, selectedSize, selectedColor)}”
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Você será direcionado ao @{store.instagramHandle} — a conversa continua lá.
          </p>
        )}
      </div>
    </div>
  )
}

/**
 * Dialog de detalhes. O Root fica montado enquanto `product` existir na
 * sessão: ao fechar, o Radix anima a saída (Presence) e devolve o foco ao
 * gatilho — desmontar o Dialog inteiro cortava as duas coisas. O último
 * produto é recordado em ref para o conteúdo persistir durante a saída.
 * Tamanho é obrigatório: sem seleção, o submit marca o fieldset
 * (aria-invalid + role=alert) e move o foco para o primeiro rádio.
 */
export function ProductDetails({ product, open, onOpenChange }: ProductDetailsProps) {
  // Padrão "ajustar estado a partir de props durante o render" (React docs):
  // guarda o último produto para o conteúdo persistir durante a animação de
  // saída do dialog, enquanto `open` já é false.
  const [lastProduct, setLastProduct] = useState<Product | null>(null)
  if (product && product !== lastProduct) setLastProduct(product)
  const display = product ?? lastProduct

  /*
   * Sem <DialogTrigger> (a abertura é controlada pela URL), o default do
   * Radix para fechar focaria um `trigger` inexistente e PREVINE o restore
   * do FocusScope — o foco cairia no <body>. Capturamos o elemento que abriu
   * o dialog (onOpenAutoFocus dispara antes do foco entrar) e devolvemos o
   * foco no fechamento (onCloseAutoFocus), conforme Radix docs.
   */
  const triggerRef = useRef<HTMLElement | null>(null)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {display && (
        <DialogContent
          showCloseButton={false}
          onOpenAutoFocus={() => {
            const active = document.activeElement
            if (active instanceof HTMLElement) triggerRef.current = active
          }}
          onCloseAutoFocus={(event) => {
            if (triggerRef.current?.isConnected) {
              triggerRef.current.focus({ preventScroll: true })
              event.preventDefault()
            }
          }}
          className="max-h-[92dvh] gap-0 overflow-hidden overflow-y-auto rounded-lg p-0 duration-300 ease-(--ease-soft) sm:max-w-4xl"
        >
          <DialogClose
            asChild
            className="absolute top-2 right-2 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <button
              type="button"
              aria-label="Fechar detalhes"
              className="grid size-11 place-items-center rounded-full bg-background/80 text-foreground shadow-soft backdrop-blur-xs transition-colors duration-(--dur-fast) hover:bg-background"
            >
              <XIcon aria-hidden="true" className="size-5" />
            </button>
          </DialogClose>
          <div className="grid md:grid-cols-[1.05fr,1fr]">
            <div className="h-[38dvh] aspect-[3/4] bg-cream md:h-auto md:aspect-auto">
              <ProductImage
                src={display.images[0].url}
                alt={display.images[0].alt}
                sizes={DETAIL_IMAGE_SIZES}
                className="h-full w-full object-cover"
              />
            </div>
            {/* key remonta o corpo ao trocar de produto — tamanho e confirmação reiniciam */}
            <ProductBody key={display.id} product={display} />
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
