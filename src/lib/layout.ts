/** Container do design.md §3 — única definição compartilhada por todas as seções. */
export const PAGE_CONTAINER = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

/** Eyebrow do design.md §2 — labels em caixa alta com tracking largo. */
export const EYEBROW = 'text-[11px] uppercase tracking-[0.28em] text-muted-foreground'

/**
 * CTA primária (botões "Explorar produtos", "Abrir @…"): alvo de toque 44px,
 * hover com sombra natural baixa, active com leve redução de escala.
 * Tokens de sombra/duração/easing vivem em src/index.css — nada arbitrário aqui.
 */
export const CTA =
  'h-11 rounded-md px-7 text-[13px] uppercase tracking-[0.18em] ' +
  'transition-[background-color,box-shadow,transform] duration-(--dur-fast) ease-(--ease-soft) ' +
  'hover:shadow-[0_10px_28px_-14px_oklch(0.205_0.014_60/0.3)] active:scale-[0.98]'
