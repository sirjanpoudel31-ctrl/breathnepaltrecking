import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-ivory px-6 pt-28 pb-20">
      <div className="max-w-xl text-center">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-gold-dark">
          <Compass className="h-4 w-4" aria-hidden="true" />
          404 &bull; Off The Trail
        </span>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-charcoal sm:text-6xl">
          This Ridge Leads Nowhere
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          The page you are looking for may have moved or does not exist. Let us
          guide you back to our curated Himalayan trekking routes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link href="/treks" className="btn-outline-dark">
            Browse Trekking Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
