# Architecture du Blog Technique

## Vue d'Ensemble

Ce blog est construit avec Next.js 14+ et utilise l'App Router avec Server Components pour des performances optimales.

## Décisions d'Architecture

### Server Components vs Client Components

**Server Components (par défaut)** :
- Tous les composants dans `app/` sont des Server Components
- Avantages : Moins de JavaScript côté client, meilleur SEO, accès direct aux données
- Utilisés pour : Layout, pages, récupération de données

**Client Components** :
- Marqués avec `"use client"`
- Utilisés pour : Interactivité, hooks React, APIs navigateur
- Exemples : ThemeToggle, PostsFilter, TableOfContents

### Gestion des Articles MDX

**Choix technique** : `next-mdx-remote` au lieu de Contentlayer
- Raison : Plus de flexibilité, compilation à la demande
- Avantage : Pas de génération de fichiers supplémentaires

**Structure des articles** :
```
content/posts/YYYY-MM-DD-slug/
└── index.mdx
```

**Frontmatter validé avec Zod** :
- Type-safety garantie
- Erreurs détectées au build
- Auto-complétion dans l'éditeur

### Styling

**Tailwind CSS** avec variables CSS :
- Design tokens dans `app/globals.css`
- Thème clair/sombre avec CSS variables
- Classe utilitaires pour cohérence

**Typography** :
- Plugin `@tailwindcss/typography` pour le contenu MDX
- Styles personnalisés dans `globals.css`
- Classes `.prose` pour le rendu des articles

### Optimisations

**Images** :
- Utilisation de `next/image` pour optimisation automatique
- Formats modernes (WebP, AVIF) via Next.js
- Lazy loading par défaut

**Code Splitting** :
- Automatique avec Next.js App Router
- Dynamic imports pour composants lourds
- Suspense boundaries pour chargement progressif

**SEO** :
- Metadata API pour chaque page
- Sitemap généré automatiquement
- Robots.txt configuré
- Open Graph et Twitter Cards

## Flux de Données

### Chargement des Articles

```
Filesystem (MDX)
      ↓
lib/posts.ts (getAllPosts)
      ↓
Validation Zod
      ↓
Server Component (Page)
      ↓
Props vers Client Component (si nécessaire)
      ↓
Rendu
```

### Compilation MDX

```
Fichier .mdx
      ↓
gray-matter (frontmatter)
      ↓
next-mdx-remote (compilation)
      ↓
rehype-pretty-code (syntax highlighting)
      ↓
Composants MDX personnalisés
      ↓
HTML final
```

## Composants Clés

### Layout (`app/layout.tsx`)
- **Rôle** : Wrapper global avec metadata
- **Inclut** : ThemeProvider, Header, Footer
- **Font** : Inter avec optimisation automatique

### Header (`components/layout/Header.tsx`)
- **Client Component** : Oui (useState pour menu mobile)
- **Fonctionnalités** : Navigation responsive, active link highlighting
- **Sticky** : Reste visible au scroll

### ArticleCard (`components/blog/ArticleCard.tsx`)
- **Rôle** : Afficher un aperçu d'article
- **Utilisé dans** : Home, catégories, tous les articles
- **Features** : Image, badge catégorie, metadata

### PostsFilter (`components/blog/PostsFilter.tsx`)
- **Client Component** : Oui (useState pour filtres)
- **Fonctionnalités** : Recherche textuelle, filtrage par catégorie
- **Performance** : useMemo pour éviter re-calculs

### MDXComponents (`components/mdx/MDXComponents.tsx`)
- **Rôle** : Mapper les éléments HTML vers des composants React
- **Personnalisations** : Headings, Code blocks, Tables, Links
- **Composants custom** : Callout, CodeBlock

## Patterns Utilisés

### Composition Over Inheritance
- Composants réutilisables et composables
- Pas de hiérarchies complexes
- Props pour la personnalisation

### Container/Presentational
- Pages (containers) : Logique et data fetching
- Composants (presentational) : Affichage uniquement
- Séparation claire des responsabilités

### Custom Hooks
- Réutilisation de la logique
- Abstraction de la complexité
- Testabilité améliorée

## Performance Budgets

### Bundle Size
- Initial JS : < 100 KB (actuellement ~102 KB)
- Par route : < 50 KB
- Images : WebP < 200 KB

### Core Web Vitals
- LCP : < 2.5s
- FID : < 100ms
- CLS : < 0.1

### Lighthouse Scores
- Performance : > 90
- Accessibility : 100
- Best Practices : 100
- SEO : 100

## Sécurité

### Content Security Policy
- À configurer via next.config.ts
- Recommandé pour la production

### Sanitization
- MDX compilation sécurisée
- Pas de dangerouslySetInnerHTML
- Validation Zod des inputs

## Extensibilité

### Ajouter une Fonctionnalité

1. **Nouvelle page** : Créer dans `app/`
2. **Nouveau composant** : Créer dans `components/`
3. **Nouvelle catégorie** : Ajouter dans `lib/constants.ts` et `types/post.ts`
4. **Nouveau composant MDX** : Ajouter dans `components/mdx/` et exporter dans `MDXComponents.tsx`

### Ajouter un Plugin MDX

```typescript
// lib/mdx.ts
import newPlugin from 'rehype-new-plugin'

const compileMDXContent = async (source: string) => {
  return await compileMDX({
    source,
    options: {
      mdxOptions: {
        rehypePlugins: [
          // ... existing plugins
          newPlugin,
        ],
      },
    },
  })
}
```

## Tests (À implémenter)

### Recommandations

**Unit Tests** :
- Composants avec React Testing Library
- Utilitaires avec Jest
- Coverage : > 80%

**Integration Tests** :
- Routes avec Playwright
- Data fetching avec MSW
- Formulaires et interactions

**E2E Tests** :
- Scénarios utilisateur critiques
- Navigation entre pages
- Dark mode toggle

## CI/CD

### GitHub Actions (Recommandé)

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

### Vercel (Auto-deploy)
- Push vers `main` → Deploy en production
- Pull requests → Deploy preview
- Rollback automatique si erreur

## Monitoring

### Production

**Vercel Analytics** :
- Core Web Vitals en temps réel
- Trafic et performance
- Erreurs client

**Sentry (Optionnel)** :
- Error tracking
- Performance monitoring
- Source maps

## Maintenance

### Mises à Jour

**Dépendances** :
```bash
# Vérifier les updates
npm outdated

# Mettre à jour avec prudence
npm update

# Pour majeure versions
npm install package@latest
```

**Next.js** :
- Suivre le changelog officiel
- Tester en dev avant prod
- Attention aux breaking changes

### Nettoyage

```bash
# Cache Next.js
rm -rf .next

# node_modules
rm -rf node_modules && npm install

# Build artifacts
npm run clean
```

## Ressources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [MDX](https://mdxjs.com/)

### Inspiration
- [codelynx.dev](https://codelynx.dev)
- [leerob.io](https://leerob.io)
- [delba.dev](https://delba.dev)
