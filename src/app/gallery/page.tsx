import type { Metadata } from "next";
import ExhibitCard from "@/components/museum/ExhibitCard";
import { collections, exhibits } from "@/data/exhibits";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse every Scroll Museum artifact.",
};

export default function GalleryPage() {
  return (
    <main className="relative z-20 pt-32">
      <section className="museum-shell pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.34em] text-museum-gold">Artifact index</p>
        <h1 className="mt-5 text-6xl font-light tracking-[-0.05em] text-museum-ivory md:text-8xl">Gallery</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-museum-muted">
          A production-ready content surface for exhibit cards, category filtering, share routes, and future admin-managed publishing.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {collections.map((collection) => (
            <span key={collection} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.18em] text-museum-muted">
              {collection}
            </span>
          ))}
        </div>
      </section>

      <section className="museum-shell grid gap-4 pb-28 md:grid-cols-2 lg:grid-cols-3">
        {exhibits.map((exhibit) => (
          <ExhibitCard key={exhibit.slug} exhibit={exhibit} />
        ))}
      </section>
    </main>
  );
}
