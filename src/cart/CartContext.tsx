import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { products } from '@/data/products'
import { loadCart, saveCart } from '@/cart/storage'
import { itemKey, type CartItem, type CartLine } from '@/cart/types'

const MAX_QTY = 99

type CartAction =
  | { type: 'add'; productId: string; size: string; color: string; qty: number }
  | { type: 'setQty'; key: string; qty: number }
  | { type: 'remove'; key: string }

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const key = itemKey(action)
      const existing = items.find((item) => itemKey(item) === key)
      if (existing) {
        return items.map((item) =>
          itemKey(item) === key ? { ...item, qty: Math.min(item.qty + action.qty, MAX_QTY) } : item,
        )
      }
      return [...items, { productId: action.productId, size: action.size, color: action.color, qty: action.qty }]
    }
    case 'setQty': {
      if (action.qty < 1) return items
      return items.map((item) =>
        itemKey(item) === action.key ? { ...item, qty: Math.min(action.qty, MAX_QTY) } : item,
      )
    }
    case 'remove':
      return items.filter((item) => itemKey(item) !== action.key)
  }
}

interface CartContextValue {
  /** Itens crus (persistidos). */
  items: CartItem[]
  /** Itens resolvidos contra o catálogo — derivado, nunca armazenado. */
  lines: CartLine[]
  totalItems: number
  total: number
  add: (productId: string, size: string, color: string, qty?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
}

const CartContext = createContext<CartContextValue | null>(null)

/**
 * Dono do estado do carrinho (app-level: lido por header, drawer, dialog e
 * cards). Totais e linhas são derivados em render — a única fonte persistida
 * é a lista de itens no localStorage, validada contra o catálogo no load.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    saveCart(items)
  }, [items])

  const lines = useMemo<CartLine[]>(
    () =>
      items.flatMap((item) => {
        const product = products.find((entry) => entry.id === item.productId)
        if (!product) return []
        return [
          {
            ...item,
            product,
            unitPrice: product.price,
            lineTotal: product.price * item.qty,
          },
        ]
      }),
    [items],
  )

  const totalItems = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines])
  const total = useMemo(() => lines.reduce((sum, line) => sum + line.lineTotal, 0), [lines])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      lines,
      totalItems,
      total,
      add: (productId, size, color, qty = 1) => dispatch({ type: 'add', productId, size, color, qty }),
      setQty: (key, qty) => dispatch({ type: 'setQty', key, qty }),
      remove: (key) => dispatch({ type: 'remove', key }),
    }),
    [items, lines, totalItems, total],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart precisa estar dentro de <CartProvider>')
  return context
}
