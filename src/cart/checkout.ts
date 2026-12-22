import type { CartLine } from '@/cart/types'
import { formatPrice } from '@/lib/formatPrice'
import { store } from '@/config/store'

/**
 * Mensagem do pedido para colar no direct: saudação, item por item (nome,
 * tamanho, cor, quantidade, preço unitário e subtotal) e o valor total.
 * Não menciona pagamento nem confirmação — o pedido segue na conversa.
 */
export function buildOrderMessage(lines: CartLine[], total: number): string {
  const itemBlocks = lines.map((line) =>
    [
      `• ${line.product.name} — tamanho ${line.size} · cor ${line.color}`,
      `  ${line.qty} × ${formatPrice(line.unitPrice)} = ${formatPrice(line.lineTotal)}`,
    ].join('\n'),
  )
  return [
    `Olá! Quero fazer um pedido na ${store.name}:`,
    '',
    ...itemBlocks.join('\n\n').split('\n'),
    '',
    `Total: ${formatPrice(total)}`,
    '',
    'Poderiam confirmar disponibilidade e o frete? Obrigado(a)!',
  ].join('\n')
}

export type CopyStatus = 'copied' | 'failed'

/**
 * Copia a mensagem para a área de transferência com fallback duplo:
 * Clipboard API (exige contexto seguro) → textarea + execCommand.
 * Retorna 'failed' quando nenhum caminho funciona — a UI oferece a cópia
 * manual (textarea visível + "Copiar novamente").
 */
export async function copyOrderMessage(message: string): Promise<CopyStatus> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(message)
      return 'copied'
    }
  } catch {
    // permissão negada ou contexto inseguro — tenta o fallback
  }
  try {
    const textarea = document.createElement('textarea')
    textarea.value = message
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    textarea.setSelectionRange(0, message.length)
    const copied = document.execCommand('copy')
    textarea.remove()
    return copied ? 'copied' : 'failed'
  } catch {
    return 'failed'
  }
}
