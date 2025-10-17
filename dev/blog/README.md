# Blog Technique Moderne

Un blog technique moderne construit avec Next.js 14, React 18+, TypeScript et Tailwind CSS. Inspiré de codelynx.dev avec des fonctionnalités avancées pour les développeurs.

## ✨ Fonctionnalités

### Architecture
- **Next.js 14+** avec App Router et Server Components
- **TypeScript strict** pour la sécurité des types
- **Tailwind CSS** pour le styling moderne
- **MDX** pour les articles avec composants React personnalisés

### Contenu
- 📝 Articles MDX avec frontmatter validé par Zod
- 🎨 Syntax highlighting avec rehype-pretty-code et Shiki
- 📖 Table des matières automatique
- ⏱️ Temps de lecture estimé
- 🔍 Recherche et filtrage en temps réel
- 🏷️ Système de catégories

### UX/UI
- 🌓 Mode sombre/clair avec next-themes
- 📱 Design entièrement responsive
- ⚡ Animations Framer Motion
- 🎯 Navigation intuitive
- 🔗 Partage social (Twitter, LinkedIn)

### Performance & SEO
- 🚀 Optimisation des images avec next/image
- 📄 Génération automatique de sitemap
- 🤖 Fichier robots.txt
- 📊 Metadata dynamiques pour chaque page
- ♿ Accessibilité WCAG compliant

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm, yarn ou pnpm

### Installation

```bash
# Cloner le repository
git clone <your-repo-url>
cd blog

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

```
/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Layout racine avec metadata
│   ├── page.tsx               # Page d'accueil
│   ├── posts/                 # Routes des articles
│   │   ├── page.tsx          # Liste de tous les articles
│   │   └── [slug]/           # Article individuel
│   │       └── page.tsx
│   ├── categories/            # Routes des catégories
│   │   ├── page.tsx          # Vue d'ensemble
│   │   └── [category]/
│   │       └── page.tsx      # Articles par catégorie
│   ├── formations/            # Page formations
│   ├── sitemap.ts            # Génération sitemap
│   ├── robots.ts             # Génération robots.txt
│   └── globals.css           # Styles globaux
├── components/                # Composants React
│   ├── blog/                 # Composants liés au blog
│   │   ├── ArticleCard.tsx
│   │   ├── TableOfContents.tsx
│   │   └── ShareButtons.tsx
│   ├── layout/               # Composants de layout
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── mdx/                  # Composants MDX personnalisés
│   │   ├── MDXComponents.tsx
│   │   ├── Callout.tsx
│   │   └── CodeBlock.tsx
│   └── providers/            # Providers React
│       └── ThemeProvider.tsx
├── content/                   # Contenu MDX
│   └── posts/                # Articles
│       ├── 2024-01-15-nextjs-app-router/
│       │   └── index.mdx
│       ├── 2024-01-20-react-hooks-avances/
│       │   └── index.mdx
│       └── ...
├── lib/                       # Utilitaires et logique
│   ├── constants.ts          # Configuration du site
│   ├── mdx.ts                # Traitement MDX
│   ├── posts.ts              # Gestion des articles
│   └── utils.ts              # Fonctions utilitaires
├── types/                     # Types TypeScript
│   └── post.ts               # Types des articles
├── next.config.ts            # Configuration Next.js
├── tailwind.config.ts        # Configuration Tailwind
└── tsconfig.json             # Configuration TypeScript
```

## ✍️ Créer un Article

### 1. Créer le dossier de l'article

```bash
mkdir -p content/posts/YYYY-MM-DD-slug-de-larticle
cd content/posts/YYYY-MM-DD-slug-de-larticle
touch index.mdx
```

### 2. Ajouter le frontmatter

```mdx
---
title: "Titre de l'article"
date: "YYYY-MM-DD"
description: "Description courte de l'article (2 lignes max)"
category: "nextjs" # nextjs, react, typescript, javascript, tools, ai, performance, security
author: "Blog Technique"
published: true
tags: ["tag1", "tag2", "tag3"]
coverImage: "/images/cover.jpg" # Optionnel
---

# Votre contenu ici

## Section 1

Votre contenu avec du **Markdown** et des composants React.

<Callout type="info" title="Note">
Ceci est un callout personnalisé.
</Callout>

\`\`\`tsx
// Code avec syntax highlighting
function example() {
  return "Hello World";
}
\`\`\`
```

### 3. Utiliser les composants MDX personnalisés

#### Callout

```mdx
<Callout type="info" title="Titre optionnel">
Message important
</Callout>

<!-- Types: info, warning, success, error -->
```

#### CodeBlock

```mdx
<CodeBlock language="typescript" filename="app.ts">
const greeting = "Hello World";
</CodeBlock>
```

## 🎨 Personnalisation

### Configuration du Site

Modifiez `lib/constants.ts` :

```typescript
export const SITE_CONFIG = {
  name: "Votre Blog",
  description: "Votre description",
  url: "https://votresite.com",
  // ...
};
```

### Ajouter une Catégorie

Dans `lib/constants.ts` et `types/post.ts` :

```typescript
// types/post.ts
export const PostFrontmatterSchema = z.object({
  category: z.enum([
    // ... catégories existantes
    "votre-nouvelle-categorie",
  ]),
});

// lib/constants.ts
export const CATEGORIES = {
  "votre-nouvelle-categorie": {
    name: "Nom Affiché",
    slug: "votre-nouvelle-categorie",
    description: "Description de la catégorie",
    color: "bg-color text-color",
  },
};
```

### Personnaliser le Thème

Modifiez les couleurs dans `app/globals.css` :

```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Couleur primaire */
  /* ... autres couleurs */
}
```

## 🚢 Déploiement

### Vercel (Recommandé)

1. Push votre code sur GitHub
2. Connectez votre repo à [Vercel](https://vercel.com)
3. Configurez les variables d'environnement
4. Déployez !

```bash
# Installation de Vercel CLI
npm install -g vercel

# Déployer
vercel
```

### Netlify

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Déployer
netlify deploy --prod
```

### Docker

```dockerfile
# Dockerfile fourni
docker build -t blog .
docker run -p 3000:3000 blog
```

## 📊 Scripts Disponibles

```bash
# Développement
npm run dev          # Démarrer en mode dev avec turbopack

# Production
npm run build        # Build de production
npm run start        # Démarrer le serveur de production

# Code Quality
npm run lint         # Linter le code
npm run format       # Formatter avec Prettier
```

## 🔧 Technologies Utilisées

- **Framework**: [Next.js 15](https://nextjs.org/)
- **UI**: [React 19](https://react.dev/)
- **Langage**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **MDX**: [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote)
- **Syntax Highlighting**: [rehype-pretty-code](https://rehype-pretty-code.netlify.app/) + [Shiki](https://shiki.style/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Validation**: [Zod](https://zod.dev/)
- **Thème**: [next-themes](https://github.com/pacocoursey/next-themes)

## 📝 License

MIT License - voir le fichier LICENSE pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📧 Contact

Pour toute question, contactez-nous à [votre-email@example.com](mailto:votre-email@example.com)

---

Fait avec ❤️ et Next.js
