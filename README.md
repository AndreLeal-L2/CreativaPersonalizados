# Criativa Personalizados

Cinematic online store for Criativa Personalizados, focused on handmade stationery and personalized products.

## Features

- Responsive landing page.
- Product gallery with categories.
- Animations with GSAP and ScrollTrigger.
- Smooth scrolling with Lenis.
- Image components with skeleton loading.
- CTA for contact and orders.

## Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis
- Lucide React

## Development

Install dependencies:

```bash
npm install
```

Start the local environment:

```bash
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Generates the production/static export build. |
| `npm run lint` | Runs the lint check. |

## Deploy

The project is prepared for deployment on Vercel and also for static export through Next.js.

```bash
npm run build
```

When configured with `output: 'export'`, the static files are generated in the `out/` folder.

## Product Images

Product images are centralized in:

```text
components/ProductGallery.tsx
```

The image for the About section is in:

```text
components/About.tsx
```

To replace images:

1. Copy the photos to `public/images/`.
2. Update the paths in the `products` array in `ProductGallery.tsx`.
3. Adjust the About section image in `About.tsx`.

## Structure

```text
app/                    Main Next.js structure
components/             Landing page components
public/images/          Product photos and assets
next.config.js          Next.js configuration
tailwind.config.ts      Tailwind palette and configuration
```

## Visual Identity

| Color | Hex | Use |
| --- | --- | --- |
| Pink | `#FFB7D5` | Main highlights |
| Tiffany Blue | `#40E0D0` | Visual accents |
| Cream | `#FDFCF0` | Light base |
| Dark | `#1a1a1a` | Text |
