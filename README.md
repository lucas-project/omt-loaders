# omt-loaders

Loading animations for React, drawn from mathematics: orbits, spirals, lightning, flocks.
**143 animations** in the gallery. Install with the [shadcn CLI](https://ui.shadcn.com/docs/cli), or copy HTML / React snippets from the site.

**Gallery and live editor:** https://loading.onemilliontools.com

```bash
npx shadcn@latest add https://loading.onemilliontools.com/r/arc-ring.json
```

```tsx
import { ArcRing } from "@/components/ui/arc-ring";

<ArcRing size={96} speed={1} c1="#2979FF" c2="#FF9100" />
```

The command also installs the shared `canvas-loader` runtime the first time. You can copy the files by hand instead:
they only need React and the `cn()` helper from `@/lib/utils` that shadcn/ui projects already have.

## Props

| Prop | Default | |
|---|---|---|
| `size` | `96` | height in px (canvas loaders keep their aspect ratio) |
| `speed` | `1` | playback speed |
| `c1`, `c2` | `#2979FF`, `#FF9100` | the two colours (canvas loaders want `#RRGGBB`; CSS loaders accept any CSS colour) |
| `className`, anything else | | passed to the wrapper element (`<div>` for canvas loaders, `<svg>` for CSS loaders) |

Canvas loaders pause when off screen or in a hidden tab, draw a still frame when the visitor prefers reduced motion,
and are sharp on HiDPI screens. The three CSS loaders (`sun`, `honeycomb-ripple`, `peacock-eyespot`) are pure CSS and SVG with no script.

## Use the registry under a short name

Add to your `components.json`:

```json
{ "registries": { "@omt": "https://loading.onemilliontools.com/r/{name}.json" } }
```

then `npx shadcn@latest add @omt/arc-ring`.

## Develop

```bash
npm install
npm run dev          # builds the registry, then the site on http://localhost:3200
npm run check        # every loader has a component and notice, registry is current, tsc passes
npm run build        # static export to ./out
```

### Add a loader

1. Write `registry/ui/<slug>.tsx`. Canvas loaders: copy any existing one (`const spec: LoaderSpec = { w, h, label, create(g) { ...; return (t, dt) => {...} } }`
   plus a small component that renders `<CanvasLoader spec={spec} {...props} />`). Keep the MIT header.
2. Add one entry to `lib/registry.ts` (English and Chinese name, blurb, the maths behind it, category, period).
3. `npm run registry && npm run check`. Commit `registry.json`, `lib/sources.generated.ts` and `components/previews.generated.tsx` too.

`registry/ui/*.tsx` is the only place the code lives. The site previews import those same files, and `public/r/*.json` (what the CLI downloads)
is generated from them by `shadcn build`.

### Deploy

The site is a static export. `NEXT_PUBLIC_LOADERS_URL` (in `.env.production`) must be the URL it is published at, because registry items refer to each other by URL.
`npm run deploy` builds and uploads `out/` to a Cloudflare Pages project named `omt-loaders` (see `wrangler.toml`); any static host works.

## License

[MIT](LICENSE). Use the animations in personal and commercial projects for free; keep the copyright notice with the code.
A link back to onemilliontools.com is appreciated but not required.
