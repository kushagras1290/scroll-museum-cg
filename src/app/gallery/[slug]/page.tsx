import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import MagneticButton from "@/components/museum/MagneticButton";
import { exhibits, getExhibit } from "@/data/exhibits";

type ExhibitPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return exhibits.map((exhibit) => ({ slug: exhibit.slug }));
}

export async function generateMetadata({ params }: ExhibitPageProps): Promise<Metadata> {
  const { slug } = await params;
  const exhibit = getExhibit(slug);
  if (!exhibit) return {};
  return {
    title: exhibit.title,
    description: exhibit.description,
  };
}

export default async function ExhibitPage({ params }: ExhibitPageProps) {
  const { slug } = await params;
  const exhibit = getExhibit(slug);
  if (!exhibit) notFound();

  return (
    <main className="relative z-20 pt-28">
      <section className="museum-shell grid min-h-[82vh] gap-10 pb-20 md:grid-cols-[0.95fr_1.05fr] md:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-museum-gold">{exhibit.category} / {exhibit.year}</p>
          <h1 className="mt-5 text-balance text-5xl font-light leading-none tracking-[-0.05em] text-museum-ivory md:text-8xl">
            {exhibit.title}
          </h1>
          <p className="mt-7 text-xl leading-9 text-museum-muted">{exhibit.description}</p>
          <div className="mt-8 flex gap-3">
            <MagneticButton href="/gallery">Back to Gallery</MagneticButton>
            <MagneticButton href="/guestbook" variant="ghost">Leave a Note</MagneticButton>
          </div>
        </div>
        <div className="museum-card relative min-h-[560px] overflow-hidden rounded-lg">
          <div className={`absolute inset-0 bg-gradient-to-br ${exhibit.palette}`} />
          <Image
            src={exhibit.stitchPath}
            alt={`${exhibit.title} stitched reference`}
            fill
            sizes="(min-width: 768px) 48vw, 92vw"
            className="object-cover opacity-65 saturate-[0.85]"
            priority
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(247,240,223,0.22),transparent_18rem),linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.9))]" />
          <div className="noise absolute inset-0 opacity-20" />
          <div className="absolute bottom-6 left-6 right-6 rounded-md border border-white/10 bg-black/45 p-5 backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-museum-gold">Signal</p>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-museum-ivory">{exhibit.signal}</p>
            <div className="mt-4 flex gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              <span>{exhibit.status}</span>
              <span>{exhibit.likes} likes</span>
              <span>{exhibit.views.toLocaleString()} views</span>
            </div>
          </div>
        </div>
      </section>

      <section className="museum-shell grid gap-4 pb-28 md:grid-cols-3">
        <div className="museum-card rounded-lg p-6 md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-museum-gold">Curator file</p>
          <p className="mt-5 text-2xl leading-10 text-museum-ivory">{exhibit.curatorNote}</p>
          <p className="mt-6 text-lg leading-8 text-museum-muted">{exhibit.detail}</p>
        </div>
        <div className="museum-card rounded-lg p-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-museum-gold">Production hooks</p>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-museum-muted">
            <li>Stable slug route for sharing and SEO.</li>
            <li>Content model ready for PostgreSQL or headless CMS.</li>
            <li>Visual palette tokenized per exhibit.</li>
            <li>Curator note can be AI-generated later.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
