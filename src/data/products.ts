// DADOS DEMONSTRATIVOS — substitua pelas peças reais. Imagens: Unsplash (link no README).
//
// Os 11 URLs abaixo foram verificados em 22/12/2026 11:11 (UTC-3): HTTP 200,
// image/jpeg. Os `alt` derivam dos alt_description oficiais do Unsplash,
// traduzidos semanticamente para pt-BR (ver README).
//
// A URL canônica usa w=1200; o ProductImage deriva variantes 400/800/1200 via
// srcSet, o que cumpre o orçamento do design (cards ≤ w=800, detalhe/hero w=1200).
import type { CategoryId, Product, ProductImage } from '@/types/product'

function unsplash(photoId: string, width: 800 | 1200): string {
  return `https://images.unsplash.com/${photoId}?q=80&w=${width}&auto=format&fit=crop`
}

function productImage(photoId: string, alt: string): ProductImage[] {
  return [{ url: unsplash(photoId, 1200), alt }]
}

export const HERO: ProductImage = {
  url: unsplash('photo-1616313253719-c46514cddee1', 1200),
  alt: 'Mulher usando vestido floral preto e branco de manga longa, ao lado de um sofá marrom',
}

export const CATEGORY_THUMBS: Record<CategoryId, string> = {
  todos: unsplash('photo-1616313253719-c46514cddee1', 1200),
  feminino: unsplash('photo-1574201635302-388dd92a4c3f', 1200),
  masculino: unsplash('photo-1792433498481-b1df3adb8f17', 1200),
  pijamas: unsplash('photo-1793930294651-723b5939b22a', 1200),
  lingerie: unsplash('photo-1586779456960-b2780a2b5f3b', 1200),
}

export const products: Product[] = [
  {
    id: 'vestido-emily-midi',
    name: 'Vestido Midi Emily',
    description:
      'Malha canelada preta com caimento firme e comprimento midi. Vai do escritório ao fim da tarde sem trocar de look.',
    price: 189.9,
    category: 'feminino',
    gender: 'feminino',
    images: productImage(
      'photo-1789110853239-56a3f1f2142e',
      'Mulher vista de costas usando vestido midi preto canelado e tênis brancos',
    ),
    sizes: ['P', 'M', 'G'],
    colors: ['Preto'],
    available: true,
  },
  {
    id: 'vestido-luna',
    name: 'Vestido Luna',
    description:
      'Alcinhas finas e recorte fluido em verde-claro. Leve no corpo, pensado para os dias mais quentes.',
    price: 219.9,
    category: 'feminino',
    gender: 'feminino',
    images: productImage(
      'photo-1789110519607-6176d668fb72',
      'Mulher de cabelo cacheado usando vestido verde-claro de alcinhas',
    ),
    sizes: ['P', 'M', 'G'],
    colors: ['Verde-claro', 'Off-white'],
    available: true,
  },
  {
    id: 'vestido-clara',
    name: 'Vestido Clara',
    description:
      'Botões frontais e faixa para amarrar na cintura, em terracota que atravessa o ano. Modelagem reta, mangas curtas.',
    price: 249.9,
    category: 'feminino',
    gender: 'feminino',
    images: productImage(
      'photo-1789110853872-f416085557fa',
      'Pessoa usando vestido terracota de mangas curtas, botões e faixa amarrada na cintura',
    ),
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Terracota'],
    available: false,
  },
  {
    id: 'blusa-trico-viena',
    name: 'Blusa de Tricô Viena',
    description:
      'Tricô cinza de toque macio, com caimento leve sobre o corpo. Combina com jeans ou saia midi.',
    price: 159.9,
    category: 'feminino',
    gender: 'feminino',
    images: productImage('photo-1574201635302-388dd92a4c3f', 'Pessoa usando suéter de tricô cinza'),
    sizes: ['P', 'M', 'G'],
    colors: ['Cinza', 'Bege'],
    available: true,
  },
  {
    id: 'camisa-aura',
    name: 'Camisa Aura Off-White',
    description:
      'Off-white de toque seco, corte clássico e mangas longas. A peça-base que resolve qualquer ocasião.',
    price: 139.9,
    category: 'feminino',
    gender: 'feminino',
    images: productImage(
      'photo-1583846783214-7229a91b20ed',
      'Mulher usando camisa branca de manga longa e óculos escuros pretos',
    ),
    sizes: ['P', 'M', 'G'],
    colors: ['Off-white'],
    available: true,
  },
  {
    id: 'camisa-sardinia',
    name: 'Camisa de Linho Sardinia',
    description:
      'Linho leve de toque fresco, em branco. Use aberta sobre a camiseta ou fechada por dentro da calça.',
    price: 199.9,
    category: 'masculino',
    gender: 'masculino',
    images: productImage(
      'photo-1792433498481-b1df3adb8f17',
      'Homem de camisa branca aberta e calça clara, em pé diante de um espelho',
    ),
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Branco', 'Areia'],
    available: true,
  },
  {
    id: 'camiseta-florio',
    name: 'Camiseta Premium Florio',
    description:
      'Malha pesada em verde-escuro, gola reforçada e corte reto. A base que convive com tudo no guarda-roupa.',
    price: 89.9,
    category: 'masculino',
    gender: 'masculino',
    images: productImage(
      'photo-1788500304866-19adb6a1fac9',
      'Homem de bigode usando camiseta verde-escura, sentado em um banquinho',
    ),
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Verde-escuro', 'Preto'],
    available: true,
  },
  {
    id: 'calca-verona',
    name: 'Calça Alfaiataria Verona',
    description:
      'Alfaiataria preta de caimento reto, com cós alto e vinco marcado. Vai do escritório ao jantar.',
    price: 249.9,
    category: 'masculino',
    gender: 'masculino',
    images: productImage(
      'photo-1624835567150-0c530a20d8cc',
      'Homem em pé usando camisa social azul e calça preta de alfaiataria',
    ),
    sizes: ['38', '40', '42', '44', '46'],
    colors: ['Preto', 'Marinho'],
    available: true,
  },
  {
    id: 'pijama-aurora',
    name: 'Conjunto Pijama Aurora',
    description:
      'Estampa onça em malha macia, com máscara de dormir combinando. Conforto de ficar em casa, sem perder a graça.',
    price: 129.9,
    category: 'pijamas',
    gender: 'unissex',
    images: productImage(
      'photo-1793930294651-723b5939b22a',
      'Mulher usando pijama de estampa onça e máscara de dormir combinando, com o queixo apoiado na mão',
    ),
    sizes: ['P', 'M', 'G'],
    colors: ['Onça'],
    available: true,
  },
  {
    id: 'lingerie-sereno',
    name: 'Conjunto Lingerie Sereno',
    description:
      'Conjunto preto com acabamento delicado e apoio confortável. Feito para o dia a dia, não só para ocasiões especiais.',
    price: 99.9,
    category: 'lingerie',
    gender: 'feminino',
    images: productImage(
      'photo-1586779456960-b2780a2b5f3b',
      'Mulher usando conjunto de sutiã e calcinha pretos, deitada diante de uma parede branca',
    ),
    sizes: ['P', 'M', 'G'],
    colors: ['Preto', 'Nude'],
    available: true,
  },
]
