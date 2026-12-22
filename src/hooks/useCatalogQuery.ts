import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, type CategoryId } from '@/types/product'

const QUERY_COMMIT_DELAY_MS = 350

export interface CatalogQueryState {
  category: CategoryId
  query: string
  selectedId: string | null
}

function readUrlState(): CatalogQueryState {
  const params = new URLSearchParams(window.location.search)
  const categoria = params.get('categoria')
  const productId = params.get('p')
  return {
    category: CATEGORIES.find((entry) => entry.id === categoria)?.id ?? 'todos',
    query: params.get('q') ?? '',
    selectedId: productId ? productId : null,
  }
}

/** Busca normalizada da URL: categoria fora do vocabulário é ignorada. */
function toSearch(state: CatalogQueryState): string {
  const params = new URLSearchParams()
  const query = state.query.trim()
  if (state.category !== 'todos') params.set('categoria', state.category)
  if (query) params.set('q', query)
  if (state.selectedId) params.set('p', state.selectedId)
  const search = params.toString()
  return search ? `?${search}` : ''
}

/**
 * Estado do catálogo espelhado na URL (`?categoria=&q=&p=`), sem router:
 * History API + popstate. A URL é a fonte da verdade — recarregar, voltar e
 * avançar reconstruem categoria, busca e dialog aberto. Escritas de categoria
 * e dialog empurram um histórico (back fecha o dialog); a busca só grava
 * depois de 350ms sem digitar, para não criar uma entrada por tecla.
 */
export function useCatalogQuery() {
  const [state, setState] = useState<CatalogQueryState>(readUrlState)
  const stateRef = useRef(state)
  const commitTimer = useRef<number | null>(null)

  useEffect(() => {
    stateRef.current = state
  })

  useEffect(() => {
    function onPopState(): void {
      if (commitTimer.current !== null) {
        window.clearTimeout(commitTimer.current)
        commitTimer.current = null
      }
      setState(readUrlState())
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      if (commitTimer.current !== null) window.clearTimeout(commitTimer.current)
    }
  }, [])

  function writeUrl(next: CatalogQueryState, mode: 'push' | 'replace'): void {
    const url = `${window.location.pathname}${toSearch(next)}${window.location.hash}`
    if (url === `${window.location.pathname}${window.location.search}${window.location.hash}`) return
    if (mode === 'push') {
      window.history.pushState(window.history.state, '', url)
    } else {
      window.history.replaceState(window.history.state, '', url)
    }
    setState(next)
  }

  function setCategory(category: CategoryId): void {
    writeUrl({ ...state, category }, 'push')
  }

  function setQuery(query: string): void {
    setState((prev) => ({ ...prev, query }))
    if (commitTimer.current !== null) window.clearTimeout(commitTimer.current)
    commitTimer.current = window.setTimeout(() => {
      commitTimer.current = null
      writeUrl(stateRef.current, 'push')
    }, QUERY_COMMIT_DELAY_MS)
  }

  function openProduct(id: string): void {
    writeUrl({ ...state, selectedId: id }, 'push')
  }

  function closeProduct(): void {
    writeUrl({ ...state, selectedId: null }, 'push')
  }

  /** Limpa categoria e busca em UMA entrada de histórico (back volta ao filtro anterior). */
  function clearFilters(): void {
    writeUrl({ ...state, category: 'todos', query: '' }, 'push')
  }

  return {
    category: state.category,
    query: state.query,
    selectedId: state.selectedId,
    setCategory,
    setQuery,
    openProduct,
    closeProduct,
    clearFilters,
  }
}
