import Link from "next/link";
import { Home } from "lucide-react";

/**
 * 404 Error Page
 */
export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="mb-4 text-6xl font-bold">404</h1>
      <h2 className="mb-4 text-2xl font-semibold">Page non trouvée</h2>
      <p className="mb-8 text-muted-foreground">
        Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <Home size={20} />
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
