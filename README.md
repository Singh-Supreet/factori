# factori.com · Live stock board (Next.js + TypeScript)

## Run locally
```bash
cd ~/assignment
npm install        # first time only
npm run dev        # http://localhost:3000
```

Production build:
```bash
npm run build && npm start   # http://localhost:3000
```

Type check: `npm run lint` (runs `tsc --noEmit`)

## Structure
```
app/
  layout.tsx        Root layout: fonts (next/font: Inter + Plus Jakarta Sans), metadata
  page.tsx          The live stock board page (composes the sections)
  tokens.css        Design tokens from the Figma "Foundations" page
  styles.css        Component + responsive styles
components/
  AnnouncementBar, Header (client: mobile menu), Hero, WhyBuyers,
  Clients, BulkCta, Footer, NewsletterForm (client), Logo, Icon, nav.ts
  board/
    StockBoard.tsx  Client: search, filters, sort, chips, list/grid, pagination, add-to-quote
    Filters.tsx, ProductRow.tsx, Pagination.tsx
hooks/useMediaQuery.ts
lib/products.ts     Product types, deterministic mock data (8,593 ready-stock items), filter/sort
public/hero.gif     Hero background
```
