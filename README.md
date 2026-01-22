# Studio Legale Avv. Laura Bianchi - Sito vetrina

Sito vetrina mobile-first per uno studio legale di diritto di famiglia, sviluppato con Angular
standalone, animazioni e focus su SEO/accessibilita.

## Stack

- Angular 21 (standalone components, lazy routes)
- SCSS con variabili e layout responsive
- @angular/animations per transizioni e UI
- SEO service con meta tag dinamici e JSON-LD

## Rotte principali

- `/` Home
- `/avvocato-studio`
- `/aree-di-intervento`
- `/come-lavoro`
- `/faq`
- `/contatti`
- `/privacy-policy` (placeholder)
- `/cookie-policy` (placeholder)

## Comandi principali

```bash
npm install
npm start
```

Build produzione:

```bash
npm run build
```

Test:

```bash
npm test
```

Lint e format:

```bash
npm run lint
npm run format:check
```

## Qualita e standard

- ESLint con regole Angular/TypeScript.
- Prettier per formattazione coerente.
- Husky + lint-staged sui commit.
- Commit in formato Conventional Commits (es. `feat:`, `fix:`, `docs:`).

## Note

- Il form contatti simula l’invio e gestisce stati di successo/errore.
- Sitemap e robots sono in `public/`.
