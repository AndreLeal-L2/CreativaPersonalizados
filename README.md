# Criativa Personalizados

Loja online cinematografica para a Criativa Personalizados, focada em papelaria artesanal feita a mao e produtos personalizados.

## Funcionalidades

- Landing page responsiva.
- Galeria de produtos com categorias.
- Animacoes com GSAP e ScrollTrigger.
- Smooth scroll com Lenis.
- Componentes de imagem com skeleton loading.
- CTA para contacto/encomendas.

## Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis
- Lucide React

## Desenvolvimento

Instale dependencias:

```bash
npm install
```

Inicie o ambiente local:

```bash
npm run dev
```

## Scripts

| Comando | Descricao |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera o build de producao/export estatico. |
| `npm run lint` | Executa verificacao de lint. |

## Deploy

O projeto esta preparado para deploy na Vercel e tambem para export estatico via Next.js.

```bash
npm run build
```

Quando configurado com `output: 'export'`, os ficheiros estaticos ficam na pasta `out/`.

## Imagens dos Produtos

As imagens dos produtos ficam centralizadas em:

```text
components/ProductGallery.tsx
```

A imagem da seccao Sobre fica em:

```text
components/About.tsx
```

Para substituir imagens:

1. Copie as fotos para `public/images/`.
2. Atualize os caminhos no array `products` em `ProductGallery.tsx`.
3. Ajuste a imagem da seccao Sobre em `About.tsx`.

## Estrutura

```text
app/                    Estrutura principal do Next.js
components/             Componentes da landing page
public/images/          Fotos e assets dos produtos
next.config.js          Configuracao do Next.js
tailwind.config.ts      Paleta e configuracao do Tailwind
```

## Identidade Visual

| Cor | Hex | Uso |
| --- | --- | --- |
| Rosa | `#FFB7D5` | Destaques principais |
| Azul Tiffany | `#40E0D0` | Acentos visuais |
| Creme | `#FDFCF0` | Base clara |
| Escuro | `#1a1a1a` | Texto |
