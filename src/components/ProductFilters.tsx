import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CATEGORIES, type CategoryId } from '@/types/product'
import { cn } from 'cn'

interface ProductFiltersProps {
  category: CategoryId
  query: string
  resultCount: number
  onCategoryChange: (id: CategoryId) => void
  onQueryChange: (query: string) => void
  onClear: () => void
}

const PILL_BASE =
  'flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-[13px] ' +
  'transition-[color,background-color,border-color,transform] duration-(--dur-fast) ease-(--ease-soft) ' +
  'active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export function ProductFilters({
  category,
  query,
  resultCount,
  onCategoryChange,
  onQueryChange,
  onClear,
}: ProductFiltersProps) {
  const hasActiveFilter = category !== 'todos' || query.trim() !== ''

  return (
    <form
      role="search"
      aria-label="Filtros do catálogo"
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-5"
    >
      <div className="relative">
        <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Buscar por nome da peça…"
          aria-label="Buscar produtos"
          className="h-11 rounded-md border-border bg-card pl-10 pr-9 text-[15px] placeholder:text-muted-foreground/70"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((entry) => {
          const active = entry.id === category
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(entry.id)}
              className={cn(
                PILL_BASE,
                active
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-background text-foreground hover:border-muted-foreground/40',
              )}
            >
              {entry.label}
            </button>
          )
        })}
        <div className="ml-auto flex items-center gap-3">
          <p role="status" className="text-xs text-muted-foreground">
            {resultCount} {resultCount === 1 ? 'peça' : 'peças'}
          </p>
          {hasActiveFilter && (
            <Button
              type="button"
              variant="ghost"
              onClick={onClear}
              className="h-11 rounded-full px-4 text-[13px] active:scale-[0.97]"
            >
              Limpar
            </Button>
          )}
        </div>
      </div>
    </form>
  )
}
