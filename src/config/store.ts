import type { Product } from '@/types/product'
import { formatPrice } from '@/lib/formatPrice'

export const store = {
  name: 'JT.STORE',
  instagramHandle: 'jt.store_1',
  tagline: 'Moda masculina e feminina, curadoria pequena e atenciosa.',
} as const

export type ContactChannel = { type: 'instagram' } | { type: 'whatsapp'; number: string }

export const contactChannel: ContactChannel = { type: 'instagram' }

/** Link do canal de contato vigente. Trocar `contactChannel` troca o destino. */
export function contactUrl(): string {
  switch (contactChannel.type) {
    case 'instagram':
      return `https://instagram.com/${store.instagramHandle}`
    case 'whatsapp':
      return `https://wa.me/${contactChannel.number.replace(/\D/g, '')}`
  }
}

/** Mensagem pronta de pedido expresso (uma peça), com tamanho, cor e preço. */
export function buildInterestMessage(product: Product, size: string, color: string): string {
  return `Olá! Tenho interesse na peça ${product.name}, tamanho ${size}, cor ${color} (${formatPrice(product.price)}). Ainda está disponível?`
}

/**
 * Abre o canal de contato em nova aba. No canal Instagram o texto da DM não
 * pode ser pré-preenchido pela URL; os parâmetros ficam reservados para o
 * canal WhatsApp (wa.me aceita a mensagem pronta via query `text`).
 */
export function openInterest(_product: Product, _size: string, _color?: string): void {
  window.open(contactUrl(), '_blank', 'noopener,noreferrer')
}
