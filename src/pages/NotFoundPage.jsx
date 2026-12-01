import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="py-28">
      <div className="container-editorial text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 font-serif text-5xl text-ink-light dark:text-ink-dark">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-muted-light dark:text-muted-dark">
          The page you are looking for does not exist.
        </p>
        <div className="mt-8">
          <Link to="/" className="pill-primary">
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
