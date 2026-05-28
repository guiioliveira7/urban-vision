export type Category = "camisetas" | "moletons" | "calcas" | "acessorios";

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  images: string[];
  description: string;
  sizes: string[];
  featured?: boolean;
  reviews: Review[];
}

export const categories: { id: Category | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "camisetas", label: "Camisetas" },
  { id: "moletons", label: "Moletons" },
  { id: "calcas", label: "Calças" },
  { id: "acessorios", label: "Acessórios" },
];

export const products: Product[] = [
  {
    id: "uv-001",
    name: "Oversized Vision Tee",
    price: 289.9,
    category: "camisetas",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1583743814966-6a5ac0987a14?w=1200&q=80",
    ],
    description:
      "Camiseta oversized em algodão premium 240gsm. Corte boxy com estampa minimalista em serigrafia de alta definição. Peça essencial da coleção Urban Vision.",
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    reviews: [
      {
        id: "r1",
        author: "Lucas M.",
        rating: 5,
        comment: "Qualidade absurda. O caimento oversized é perfeito.",
        date: "2025-04-12",
      },
      {
        id: "r2",
        author: "Ana P.",
        rating: 5,
        comment: "Tecido grosso e acabamento impecável. Vale cada centavo.",
        date: "2025-03-28",
      },
    ],
  },
  {
    id: "uv-002",
    name: "Shadow Layer Hoodie",
    price: 549.9,
    category: "moletons",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=80",
    ],
    description:
      "Moletom pesado com capuz estruturado e forro fleece premium. Bolso kangaroo reforçado e etiqueta bordada. O hoodie definitivo para o streetwear de luxo.",
    sizes: ["P", "M", "G", "GG", "XGG"],
    featured: true,
    reviews: [
      {
        id: "r3",
        author: "Rafael S.",
        rating: 5,
        comment: "O moletom mais premium que já comprei. Peso perfeito.",
        date: "2025-05-01",
      },
    ],
  },
  {
    id: "uv-003",
    name: "Urban Cargo Pants",
    price: 489.9,
    category: "calcas",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&q=80",
    ],
    description:
      "Calça cargo com corte tapered e múltiplos bolsos funcionais. Tecido ripstop resistente com tratamento water-repellent. Design utilitário com estética premium.",
    sizes: ["38", "40", "42", "44", "46"],
    featured: true,
    reviews: [
      {
        id: "r4",
        author: "Bruno K.",
        rating: 4,
        comment: "Corte impecável. Os bolsos são muito bem posicionados.",
        date: "2025-04-20",
      },
    ],
  },
  {
    id: "uv-004",
    name: "Monochrome Cap",
    price: 189.9,
    category: "acessorios",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=1200&q=80",
      "https://images.unsplash.com/photo-1575428652377-2bbc4eb8dd35?w=1200&q=80",
    ],
    description:
      "Boné six-panel em algodão twill com aba curva estruturada. Fecho metal ajustável e logo bordado em tom sobre tom.",
    sizes: ["Único"],
    reviews: [
      {
        id: "r5",
        author: "Marina L.",
        rating: 5,
        comment: "Acabamento de marca internacional. Amo!",
        date: "2025-04-05",
      },
    ],
  },
  {
    id: "uv-005",
    name: "Essential Black Tee",
    price: 249.9,
    category: "camisetas",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&q=80",
    ],
    description:
      "Camiseta básica preta em algodão pima. Corte regular com gola reforçada. A base perfeita para qualquer look streetwear.",
    sizes: ["P", "M", "G", "GG"],
    reviews: [
      {
        id: "r6",
        author: "Diego F.",
        rating: 5,
        comment: "Básica que não desbota. Já comprei três.",
        date: "2025-03-15",
      },
    ],
  },
  {
    id: "uv-006",
    name: "Frost Zip Hoodie",
    price: 599.9,
    category: "moletons",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&q=80",
    ],
    description:
      "Moletom com zíper YKK full-length. Modelagem relaxed com punhos e barra em rib 2x2. Interior em fleece brushed ultra macio.",
    sizes: ["P", "M", "G", "GG"],
    reviews: [
      {
        id: "r7",
        author: "Camila R.",
        rating: 5,
        comment: "O zíper e o tecido são de outro nível. Luxo real.",
        date: "2025-05-10",
      },
    ],
  },
  {
    id: "uv-007",
    name: "Wide Leg Denim",
    price: 529.9,
    category: "calcas",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&q=80",
    ],
    description:
      "Jeans wide leg em denim japonês 14oz. Lavagem raw com desgaste sutil. Cintura média e perna ampla — tendência absoluta.",
    sizes: ["38", "40", "42", "44"],
    reviews: [
      {
        id: "r8",
        author: "Pedro H.",
        rating: 4,
        comment: "Denim pesado de verdade. Wide leg na medida certa.",
        date: "2025-04-18",
      },
    ],
  },
  {
    id: "uv-008",
    name: "Chain Crossbody Bag",
    price: 349.9,
    category: "acessorios",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80",
      "https://images.unsplash.com/photo-1590871190535-2b9c6a3a3f1b?w=1200&q=80",
    ],
    description:
      "Bolsa crossbody em couro sintético premium com corrente metálica. Compartimento principal com zíper e bolso frontal.",
    sizes: ["Único"],
    reviews: [
      {
        id: "r9",
        author: "Julia T.",
        rating: 5,
        comment: "A corrente dá um visual incrível. Muito versátil.",
        date: "2025-04-22",
      },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(
  productId: string,
  category: Category,
  limit = 4
): Product[] {
  return products
    .filter((p) => p.id !== productId && p.category === category)
    .slice(0, limit);
}

export const instagramPosts = [
  {
    id: "ig1",
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80",
    likes: 2847,
  },
  {
    id: "ig2",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    likes: 3102,
  },
  {
    id: "ig3",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    likes: 1956,
  },
  {
    id: "ig4",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    likes: 4201,
  },
  {
    id: "ig5",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1eace?w=600&q=80",
    likes: 2678,
  },
  {
    id: "ig6",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    likes: 3890,
  },
];

export const testimonials = [
  {
    id: "t1",
    name: "Gabriel Oliveira",
    role: "Criador de Conteúdo",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    comment:
      "A Urban Vision redefine o que é streetwear premium no Brasil. Cada peça é uma obra de arte que você veste.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Isabela Costa",
    role: "Estilista",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    comment:
      "Qualidade de ateliê com estética urbana. Recomendo para quem busca exclusividade sem abrir mão do conforto.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Thiago Mendes",
    role: "Empresário",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    comment:
      "Comprei o hoodie e a calça cargo — impressionante o nível de acabamento. Virou minha marca favorita.",
    rating: 5,
  },
];
