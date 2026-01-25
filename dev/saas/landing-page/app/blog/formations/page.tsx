import { BookOpen, Award, Users } from "lucide-react";
import Link from "next/link";

/**
 * Sample formations data
 * In a real application, this would come from a CMS or database
 */
const formations = [
  {
    id: "nextjs-complet",
    title: "Next.js 14 - Formation Complète",
    description:
      "Maîtrisez Next.js de A à Z : App Router, Server Components, optimisation des performances, et déploiement en production.",
    level: "Intermédiaire",
    duration: "12 heures",
    price: "Gratuit",
    topics: [
      "App Router et Server Components",
      "Optimisation des performances",
      "SEO et métadonnées",
      "Déploiement Vercel",
    ],
  },
  {
    id: "react-avance",
    title: "React Avancé - Patterns et Performance",
    description:
      "Approfondissez vos connaissances React avec les patterns avancés, l'optimisation des performances, et les meilleures pratiques.",
    level: "Avancé",
    duration: "10 heures",
    price: "Gratuit",
    topics: [
      "Hooks personnalisés avancés",
      "Performance et mémoisation",
      "State management moderne",
      "Tests et debugging",
    ],
  },
  {
    id: "typescript-pro",
    title: "TypeScript pour les Professionnels",
    description:
      "Développez des applications robustes et maintenables avec TypeScript. Types avancés, génériques, et architecture typée.",
    level: "Intermédiaire",
    duration: "8 heures",
    price: "Gratuit",
    topics: [
      "Types avancés et génériques",
      "Type guards et narrowing",
      "Utility types",
      "Architecture typée",
    ],
  },
  {
    id: "web-performance",
    title: "Performance Web - Core Web Vitals",
    description:
      "Optimisez vos applications pour une expérience utilisateur exceptionnelle. Mesure, analyse et amélioration des performances.",
    level: "Avancé",
    duration: "6 heures",
    price: "Gratuit",
    topics: [
      "Core Web Vitals",
      "Lazy loading et code splitting",
      "Optimisation des images",
      "Caching strategies",
    ],
  },
  {
    id: "fullstack-moderne",
    title: "Développement Full-Stack Moderne",
    description:
      "Créez des applications full-stack avec Next.js, TypeScript, Prisma et PostgreSQL. De la conception au déploiement.",
    level: "Avancé",
    duration: "20 heures",
    price: "Gratuit",
    topics: [
      "Architecture full-stack",
      "API Routes et Server Actions",
      "Base de données avec Prisma",
      "Authentication et sécurité",
    ],
  },
  {
    id: "javascript-moderne",
    title: "JavaScript Moderne - ES6+",
    description:
      "Maîtrisez les fonctionnalités modernes de JavaScript : async/await, modules, destructuring, et bien plus.",
    level: "Débutant",
    duration: "8 heures",
    price: "Gratuit",
    topics: [
      "ES6+ syntaxe et features",
      "Programmation asynchrone",
      "Modules et imports",
      "DOM et événements",
    ],
  },
];

/**
 * Formations page
 * Displays available training courses
 */
export default function FormationsPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold">Formations</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Des formations complètes et pratiques pour développer vos compétences
          en développement web moderne
        </p>
      </div>

      {/* Features */}
      <div className="mb-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-6 text-center">
          <BookOpen className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-2 font-semibold">Contenu de qualité</h3>
          <p className="text-sm text-muted-foreground">
            Des formations structurées avec des exemples pratiques
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6 text-center">
          <Users className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-2 font-semibold">À votre rythme</h3>
          <p className="text-sm text-muted-foreground">
            Apprenez quand vous voulez, où vous voulez
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6 text-center">
          <Award className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-2 font-semibold">Gratuites</h3>
          <p className="text-sm text-muted-foreground">
            Toutes nos formations sont disponibles gratuitement
          </p>
        </div>
      </div>

      {/* Formations Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {formations.map((formation) => (
          <div
            key={formation.id}
            className="group overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg"
          >
            <div className="p-6">
              {/* Badge */}
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {formation.level}
                </span>
                <span className="text-sm font-medium text-primary">
                  {formation.price}
                </span>
              </div>

              {/* Title */}
              <h2 className="mb-2 text-xl font-bold group-hover:text-primary">
                {formation.title}
              </h2>

              {/* Description */}
              <p className="mb-4 text-sm text-muted-foreground">
                {formation.description}
              </p>

              {/* Duration */}
              <div className="mb-4 text-sm text-muted-foreground">
                📚 {formation.duration} de contenu
              </div>

              {/* Topics */}
              <div className="mb-4">
                <p className="mb-2 text-sm font-medium">Au programme :</p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {formation.topics.slice(0, 3).map((topic, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="mt-1 text-primary">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href={`#`}
                className="inline-block w-full rounded-lg bg-primary px-4 py-2 text-center font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Commencer
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter CTA */}
      <div className="mt-16 rounded-lg bg-muted p-8 text-center">
        <h2 className="mb-4 text-2xl font-bold">
          Restez informé des nouvelles formations
        </h2>
        <p className="mb-6 text-muted-foreground">
          Recevez une notification lorsque nous publions de nouvelles
          formations et du contenu exclusif.
        </p>
        <div className="mx-auto flex max-w-md gap-2">
          <input
            type="email"
            placeholder="Votre email"
            className="flex-1 rounded-lg border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            S&apos;inscrire
          </button>
        </div>
      </div>
    </div>
  );
}
