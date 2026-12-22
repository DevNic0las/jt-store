import { products } from '@/data/products'
import { itemKey, type CartItem } from '@/cart/types'

const STORAGE_KEY = 'jtstore.cart.v1'
const MAX_QTY = 99

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/** Valida um item bruto do storage contra o catálogo vigente. */
function parseItem(raw: unknown): CartItem | null {
  if (!isRecord(raw)) return null
  const { productId, size, color, qty } = raw
  if (typeof productId !== 'string' || typeof size !== 'string' || typeof color !== 'string') return null
  const product = products.find((entry) => entry.id === productId)
  if (!product || !product.sizes.includes(size) || !product.colors.includes(color)) return null
  const parsedQty = typeof qty === 'number' && Number.isInteger(qty) ? qty : 0
  if (parsedQty < 1) return null
  return { productId, size, color, qty: Math.min(parsedQty, MAX_QTY) }
}

/**
 * Carrega o carrinho do localStorage, descartando o que não corresponde mais
 * ao catálogo (produto removido, tamanho/cor extinto) e mesclando duplicatas.
 * Nunca lança: storage indisponível ou JSON inválido = carrinho vazio.
 */
export function loadCart(): CartItem[] {
  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return []
  }
  if (!raw) return []
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(parsed)) return []
  const items: CartItem[] = []
  const qtyByKey = new Map<string, number>()
  for (const entry of parsed) {
    const item = parseItem(entry)
    if (!item) continue
    const key = itemKey(item)
    qtyByKey.set(key, (qtyByKey.get(key) ?? 0) + item.qty)
    if (!items.some((existing) => itemKey(existing) === key)) items.push(item)
  }
  return items.map((item) => ({ ...item, qty: Math.min(qtyByKey.get(itemKey(item)) ?? item.qty, MAX_QTY) }))
}

/** Persiste o carrinho; falha silenciosa (modo privado/quota). */
export function saveCart(items: CartItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // storage indisponível: o carrinho vive só na sessão
  }
}
