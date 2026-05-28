# Urban Vision — Streetwear Premium

E-commerce demonstrativo de alto padrão para a marca fictícia **Urban Vision**. Projeto criado como portfólio profissional de desenvolvimento web.

## Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

## Funcionalidades

- Hero com parallax e animações
- Catálogo com filtros por categoria
- Página de produto (galeria, tamanhos, avaliações, relacionados)
- Carrinho dinâmico com persistência em localStorage
- Dark mode elegante
- Loading screen premium
- Navbar com blur ao scroll
- Seções: Sobre, Depoimentos, Instagram, Newsletter
- Footer completo
- Design 100% responsivo

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build para produção

```bash
npm run build
npm start
```

## Estrutura

```
src/
├── app/              # Rotas (home, produto, carrinho)
├── components/       # UI, layout, sections, product
├── context/          # Carrinho e tema
├── data/             # Produtos e conteúdo
└── lib/              # Utilitários
```

## Deploy

Compatível com Vercel, Netlify e qualquer host que suporte Next.js.

---

Desenvolvido como demonstração profissional de e-commerce premium.
