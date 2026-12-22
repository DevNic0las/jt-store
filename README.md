# JT.STORE — Catálogo virtual

Catálogo virtual da loja **JT.STORE**: navegação por categorias, busca, detalhes
do produto com seleção de tamanho obrigatória e contato via Instagram
(@jt.store_1). Sem checkout, sem backend e sem autenticação — o pedido acontece
na conversa do Instagram.

> **Demonstração.** Todos os produtos, preços e descrições são dados fictícios.

## Stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) + [TypeScript 7](https://www.typescriptlang.org/) (`tsc -b`)
- [Tailwind CSS v4](https://tailwindcss.com/) com tokens do shadcn (estilo `radix-nova`)
- [lucide-react](https://lucide.dev) para ícones (tree-shake por ícone nomeado)
- Fontes auto-hospedadas via fontsource: Fraunces (display) e Geist (texto)

## Rodar local

```bash
npm install
npm run dev       # http://localhost:5173
```

Build de produção e verificação:

```bash
npm run build     # tsc -b && vite build → dist/
npm run lint      # oxlint
npm run preview   # serve o build de dist/
```

Se o cache do npm do seu usuário for somente leitura, rode os comandos npm com
`export npm_config_cache=/tmp/jt-cache/npm` (ou outro diretório gravável).

## Estrutura

```
src/
  types/product.ts     # tipos do catálogo + CATEGORIES (produto tem sizes + colors)
  data/products.ts     # DADOS DEMONSTRATIVOS: 10 peças + hero + thumbs de categoria
  config/store.ts      # marca, canal de contato e mensagens de pedido
  cart/
    types.ts           # CartItem (produto+tamanho+cor) e chave composta
    storage.ts         # persistência/validação no localStorage
    CartContext.tsx    # provider + reducer do carrinho (estado app-level)
    checkout.ts        # mensagem do pedido + cópia com fallback
  hooks/useCatalogQuery.ts  # estado do catálogo espelhado na URL (?categoria=&q=&p=)
  lib/formatPrice.ts   # preço em BRL (Intl, pt-BR)
  lib/layout.ts        # classes compartilhadas (container, eyebrow, CTA)
  components/          # Header, Hero, CategoryGrid, ProductFilters, ProductCard,
                       # ProductGrid, ProductDetails, ContactSection, Footer,
                       # ProductImage, InstagramIcon, CartDrawer, QuantityStepper, Reveal
  pages/Home.tsx       # composição da página única
  components/ui/       # primitivos gerenciados pelo shadcn — não editar à mão
```

### Estado e URL

Filtros, busca e dialog de detalhes vivem na URL — compartilhar um link ou usar
voltar/avançar reconstrói o estado:

- `?categoria=feminino` — categoria selecionada (`feminino`, `masculino`,
  `pijamas`, `lingerie`; sem o parâmetro = `Todos`)
- `?q=linho` — busca por nome (sem acento e sem caixa)
- `?p=vestido-emily-midi` — dialog de detalhes aberto; fechar remove o `p`

Trocas de categoria e dialog usam `pushState`; a busca grava após 350ms sem
digitar, para não criar uma entrada de histórico por tecla.

## Como adicionar / editar produtos

1. Edite `src/data/products.ts` — o array `products` é a única fonte de dados
   (os componentes derivam tudo dele). O arquivo inteiro é **dado de
   demonstração**: substitua pelas peças reais.
2. Campos por produto: `id` (estável, usado na URL `?p=`), `name`,
   `description` (1–2 frases; não repita o nome), `price` (número em reais,
   formatado como BRL na UI), `category` (`feminino` | `masculino` | `pijamas`
   | `lingerie`), `gender`, `images` (`{ url, alt }`), `sizes` e `available`.
3. Imagens: o projeto usa URLs do [Unsplash](https://unsplash.com) no formato
   `https://images.unsplash.com/<photo-id>?q=80&w=1200&auto=format&fit=crop`
   (a canônica é `w=1200`; o componente `ProductImage` deriva variantes
   `w=400/800/1200` via `srcSet`). Para usar suas próprias fotos, hospede-as e
   aponte `url` para o arquivo; se a URL quebrar, o `ProductImage` mostra um
   placeholder local sem quebrar o layout.
4. `alt` deve descrever a foto. Os alts atuais derivam dos `alt_description`
   oficiais do Unsplash, traduzidos para pt-BR.
5. Trocar para WhatsApp depois: mude `contactChannel` em `src/config/store.ts`
   para `{ type: 'whatsapp', number: '5511…' }` — `contactUrl()` e
   `openInterest()` se adaptam; nenhum componente muda. Para trocar o perfil do
   Instagram, altere `store.instagramHandle` no mesmo arquivo (o link, o botão
   e os textos se atualizam sozinhos).

## Carrinho e checkout via Instagram

- O carrinho vive em `src/cart/` (Context + reducer), independente do catálogo,
  e persiste em `localStorage` na chave `jtstore.cart.v1` — ao carregar, itens
  inválidos (produto fora do catálogo, tamanho/cor extinto) são descartados.
- A identidade do item é a **combinação produto + tamanho + cor**; quantidades
  variam de 1 a 99 e a remoção é individual.
- Preço não é persistido: cada linha resolve o preço do catálogo na renderização.
- O drawer lateral (ícone no header) mostra imagem, variação, preço unitário,
  quantidade e subtotal por item, com total do pedido e estado vazio.
- "Finalizar pedido pelo Instagram": valida os itens, **copia a mensagem**
  (saudação, item por item com tamanho/cor/quantidade/subtotal e total) para a
  área de transferência, abre `instagram.com/<perfil>` em nova aba e instrui a
  colar no direct. Fallback duplo de cópia (Clipboard API → `execCommand` →
  textarea para cópia manual). Nada é enviado automaticamente e o app nunca
  afirma que o pedido foi enviado — o carrinho permanece salvo após finalizar.
- Trocar o perfil: `store.instagramHandle` em `src/config/store.ts`. Para
  WhatsApp depois: `contactChannel = { type: 'whatsapp', number: '…' }` —
  `openInterest`/`contactUrl` se adaptam e a mensagem pronta já existe
  (`buildInterestMessage`/`buildOrderMessage` em `src/cart/checkout.ts`).

## Acessibilidade

- Cartões são `<button>` reais cobrindo o card todo; o nome do produto é
  heading (`h3`) fora do botão.
- Dialog Radix: `aria-labelledby`/`aria-describedby`, `Esc` fecha, foco volta
  ao gatilho.
- Erro de tamanho: `role="alert"` + destaque no fieldset + foco no primeiro
  tamanho.
- Contador de resultados e estado vazio com `role="status"`.
- Alvos de toque ≥ 44px: botões primários, pills de filtro (h-11), chips de
  tamanho e o botão fechar do dialog.
- `prefers-reduced-motion` respeitado no zoom das imagens, na entrada do hero,
  no scroll reveal e na rolagem suave.

## Motion

- Entrada do hero em cascata (opacity + translateY, `jt-rise`/`jt-settle` no
  `index.css`) — animação CSS pura, degrada para visível.
- Scroll reveal por seção via `<Reveal>` (IntersectionObserver, dispara uma
  única vez; sem observer, o conteúdo aparece direto).
- Hover dos cards: imagem escala até 1.02 em 300ms + sombra natural (`shadow-lift`).
- Tokens de movimento centralizados: `--dur-fast/base/reveal` (resolução) e
  `--ease-soft` (cubic-bezier(0.22,1,0.36,1)) em `src/index.css`; sombras em
  `--shadow-soft/lift/halo`. Nada de bibliotecas de animação.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- SPA de página única: roteamento por âncoras e query string, sem rotas —
  nenhuma regra de rewrite é necessária.

## Créditos

- Fotos: [Unsplash](https://unsplash.com) — URLs fixadas em
  `src/data/products.ts` (o glifo do Instagram em `InstagramIcon.tsx` replica a
  geometria do lucide, ISC).
- Fontes: Fraunces e Geist Variable via fontsource.
