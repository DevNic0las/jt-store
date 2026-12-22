import type { Product } from '@/types/product'

/**
 * Item do carrinho: a combinação produto + tamanho + cor é a identidade do
 * item (a chave composta vive em `itemKey`). Preço NÃO é persistido — é
 * resolvido do produto na renderização, para o carrinho refletir o catálogo.
 */
export interface CartItem {
  productId: string
  size: string
  color: string
  qty: number
}

/** Item resolvido contra o catálogo (para exibição e totais). */
export interface CartLine extends CartItem {
  product: Product
  unitPrice: number
  lineTotal: number
}

/** Chave composta estável de uma variação. */
export function itemKey(item: Pick<CartItem, 'productId' | 'size' | 'color'>): string {
  return `${item.productId}__${item.size}__${item.color}`
}
