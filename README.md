# Criativa Personalizados

Loja online cinematográfica para a Criativa Personalizados — papelaria artesanal feita à mão.

## Tech Stack

- **Framework:** Next.js 14 + React 18 + TypeScript
- **Estilo:** Tailwind CSS
- **Animações:** GSAP + ScrollTrigger
- **Smooth Scroll:** Lenis
- **Ícones:** Lucide React

## Deploy na Vercel

### Opção 1: Deploy via CLI (Recomendado)

```bash
# Instale o Vercel CLI globalmente se ainda não tiver
npm i -g vercel

# Faça login
vercel login

# Deploy
vercel --prod
```

### Opção 2: Deploy via Git (GitHub + Vercel)

1. Crie um repositório no GitHub e envie este projeto.
2. No [dashboard da Vercel](https://vercel.com), clique em **"Add New Project"**.
3. Importe o repositório GitHub.
4. O framework Next.js será detectado automaticamente.
5. Clique em **Deploy**.

### Opção 3: Deploy Estático (Export)

O projeto já está configurado com `output: 'export'` no `next.config.js`. Para gerar os arquivos estáticos:

```bash
npm run build
```

A pasta `out/` conterá os arquivos prontos para hospedagem estática.

## Como Substituir as Imagens dos Produtos

As imagens dos produtos estão centralizadas no arquivo:

```
/components/ProductGallery.tsx
```

E a imagem da seção "Sobre" está em:

```
/components/About.tsx
```

### Passo a passo:

1. **Copie suas fotos** para a pasta `public/images/`.
2. **Atualize os caminhos** no array `products` de `ProductGallery.tsx`:

```tsx
const products: Product[] = [
  {
    id: 1,
    name: "Nome do Produto",
    category: "Agendas", // ou "Canecas", "Mimos"
    imageSrc: "/images/sua-foto-aqui.jpg",
    aspectRatio: "4/5",  // ou "1/1" para quadradas
  },
  // ...adicione mais produtos
];
```

3. **Atualize a imagem da seção Sobre** em `About.tsx`:

```tsx
<img src="/images/sua-foto-sobre.jpg" alt="..." />
```

### Dicas para as fotos:

- **Agendas:** use `aspectRatio: "4/5"` (vertical) para destacar o formato.
- **Canecas/Mimos:** use `aspectRatio: "1/1"` (quadrado) para grid harmônico.
- Todas as imagens têm **skeleton loading** automático e **efeito hover** de zoom + brilho.

## Estrutura do Projeto

```
├── app/
│   ├── globals.css      # Estilos globais + animações skeleton
│   ├── layout.tsx     # Metadata e estrutura raiz
│   └── page.tsx       # Montagem das seções
├── components/
│   ├── Hero.tsx           # Hero com animação de entrada + botão magnético
│   ├── ProductGallery.tsx # Grid de produtos com ScrollTrigger
│   ├── About.tsx          # Seção Sobre com parallax reveal
│   ├── Footer.tsx         # Rodapé + CTA WhatsApp
│   ├── ImageWithSkeleton.tsx # Componente de imagem com loading
│   └── SmoothScroll.tsx   # Lenis smooth scroll
├── public/images/     # Suas fotos dos produtos
├── next.config.js     # Configuração de export + imagens
└── tailwind.config.ts # Paleta de cores (Rosa, Tiffany, Creme)
```

## Cores da Identidade Visual

| Cor         | Hex       | Tailwind      |
|-------------|-----------|---------------|
| Rosa        | `#FFB7D5` | `bg-rose`     |
| Azul Tiffany| `#40E0D0` | `bg-tiffany`  |
| Creme       | `#FDFCF0` | `bg-creme`    |
| Escuro      | `#1a1a1a` | `text-dark`   |

## Scripts Disponíveis

```bash
npm run dev     # Servidor de desenvolvimento (localhost:3000)
npm run build   # Build de produção (gera pasta out/)
npm run lint    # Verificação de lint
```
