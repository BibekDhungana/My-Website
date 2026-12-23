# Bibek Dhungana — portfolio

Personal site of Bibek Dhungana, aerospace engineer. Built with Next.js, React and Tailwind CSS.

| Page        | What is on it                                                |
| ----------- | ------------------------------------------------------------ |
| `/`         | Profile, featured UAV, experience, publications, wind tunnel |
| `/research` | UAV case study, publications with BibTeX, projects, flutter lab |
| `/cv`       | Printable résumé generated from the same data                |

## Updating content

Everything lives in [`assets/data/data.tsx`](assets/data/data.tsx). Edit it and every page, the résumé and the search-engine metadata update together.

To add a publication, add an entry at the top of `papers`. Give it a `doi` if it has one, otherwise a `url`, and a unique `id` (used as the BibTeX key). The publication count updates itself.

The case study is `flyingWing` in the same file, with its images in `assets/img/flying-wing/`. The figures are taken from the MSc thesis, so keep the text in step with it.

The PDF linked from the résumé page is a separate file on Google Drive (`links.cvPdf`) and has to be updated by hand.

## Running locally

Requires Node.js 22.18 or newer (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
```

Before pushing:

```bash
npm test           # physics and BibTeX tests
npm run typecheck
npm run lint
npm run build
```

GitHub Actions runs the same four checks on every push and pull request.

## The simulations

- **Wind tunnel** (`lib/aero.ts`): 2D potential flow around a Joukowski airfoil with the Kutta condition. Inviscid, so no drag or stall.
- **Flutter lab** (`lib/flutter.ts`): two-degree-of-freedom typical section with Theodorsen aerodynamics, using R. T. Jones' approximation of Wagner's function, and 1% structural damping. A linear teaching model.

## Deployment

The site is fully static and deploys on Vercel as is. Canonical URLs, the sitemap and social previews use Vercel's production domain automatically. Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) to override it or when hosting elsewhere.
