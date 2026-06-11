import Image from "next/image";
import { Archive, AudioLines, Database, Gauge, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import ExhibitShowcase from "@/components/museum/ExhibitShowcase";
import MagneticButton from "@/components/museum/MagneticButton";
import ExhibitCard from "@/components/museum/ExhibitCard";
import { collections, exhibits } from "@/data/exhibits";

const stitchedScreens = [
  {
    title: "Museum Entrance",
    path: "/stitch-reference/stitch_the_digital_reliquary/museum_entrance/screen.png",
    label: "Hero atmosphere",
  },
  {
    title: "Artifact Chamber",
    path: "/stitch-reference/stitch_the_digital_reliquary/artifact_chamber/screen.png",
    label: "Premium object view",
  },
  {
    title: "Curator Dashboard",
    path: "/stitch-reference/stitch_the_digital_reliquary/curator_dashboard_overview/screen.png",
    label: "Admin control room",
  },
];

const readiness = [
  ["Typed exhibit model", Database],
  ["Reduced motion guards", ShieldCheck],
  ["Canvas effects cleanup", Sparkles],
  ["Admin route planned", LockKeyhole],
  ["Performance-first motion", Gauge],
  ["Audio opt-in ready", AudioLines],
];

export default function Home() {
  return (
    <main className="relative z-20">
      <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(217,185,129,0.18),transparent_34rem),radial-gradient(circle_at_78%_18%,rgba(97,218,251,0.12),transparent_25rem)]" />
        <div className="absolute left-1/2 top-1/2 h-[60vh] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-museum-gold/70 to-transparent" />
        <div className="museum-shell relative grid gap-12 md:grid-cols-[1.02fr_0.98fr] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.42em] text-museum-gold">Stitched reliquary / production conversion</p>
            <h1 className="mt-6 text-balance text-6xl font-light leading-[0.9] tracking-[-0.05em] text-museum-ivory md:text-8xl">
              Scroll Museum
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-museum-muted">
              A cinematic archive of impossible artifacts, digital ghosts, and interface relics. The DOCX became the product spec; the stitched reliquary became the visual source library.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <MagneticButton href="/gallery">Explore Gallery</MagneticButton>
              <MagneticButton href="/about" variant="ghost">Technical Notes</MagneticButton>
            </div>
          </div>
          <div className="museum-card relative min-h-[540px] overflow-hidden rounded-lg">
            <Image
              src="/stitch-reference/stitch_the_digital_reliquary/museum_entrance/screen.png"
              alt="Stitched Scroll Museum entrance prototype"
              fill
              priority
              sizes="(min-width: 768px) 46vw, 92vw"
              className="object-cover opacity-70 saturate-[0.82]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(247,240,223,0.24),transparent_18rem),linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.88))]" />
            <div className="absolute inset-x-10 bottom-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.26em] text-white/65">
              <span>Entrance hall</span>
              <span>Scroll to unlock</span>
            </div>
          </div>
        </div>
      </section>

      {exhibits.slice(0, 5).map((exhibit, index) => (
        <ExhibitShowcase key={exhibit.slug} exhibit={exhibit} index={index} />
      ))}

      <section className="relative py-28">
        <div className="museum-shell">
          <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-museum-gold">Stitched source wall</p>
              <h2 className="mt-4 text-balance text-5xl font-light tracking-[-0.04em] text-museum-ivory">
                The zip screens are preserved as product-ready reference surfaces.
              </h2>
            </div>
            <p className="text-lg leading-8 text-museum-muted">
              Each stitched HTML screen and screenshot is unpacked under public assets. The production app uses those visuals in cards, exhibit frames, and handoff pages while keeping the code maintainable in Next.js.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {stitchedScreens.map((screen) => (
              <article key={screen.title} className="museum-card overflow-hidden rounded-lg">
                <div className="relative aspect-[16/11]">
                  <Image src={screen.path} alt={`${screen.title} stitched screen`} fill sizes="(min-width: 768px) 31vw, 92vw" className="object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-museum-gold">{screen.label}</p>
                  <h3 className="mt-2 text-2xl font-light text-museum-ivory">{screen.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28">
        <div className="museum-shell">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-museum-gold">Collection wall</p>
              <h2 className="mt-4 text-5xl font-light tracking-[-0.04em] text-museum-ivory">Artifacts arranged for fast review.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {readiness.slice(0, 3).map(([label, Icon]) => (
                <div key={label as string} className="museum-card rounded-lg p-4">
                  <Icon className="h-5 w-5 text-museum-gold" />
                  <p className="mt-4 text-sm text-museum-muted">{label as string}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {exhibits.slice(0, 3).map((exhibit) => (
              <ExhibitCard key={exhibit.slug} exhibit={exhibit} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {collections.map((collection) => (
              <span key={collection} className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-museum-muted">
                {collection}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28">
        <div className="museum-shell grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-museum-gold">Production readiness</p>
            <h2 className="mt-4 text-balance text-5xl font-light tracking-[-0.04em] text-museum-ivory">
              Built as a real handoff, not a static demo.
            </h2>
            <p className="mt-6 text-lg leading-8 text-museum-muted">
              The current app ships the public museum, reusable components, accessibility guards, SEO metadata, typed content, and clear expansion points for database persistence, auth, moderation, and AI curator notes.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {readiness.map(([label, Icon]) => (
              <div key={label as string} className="museum-card rounded-lg p-5">
                <Icon className="h-5 w-5 text-museum-gold" />
                <p className="mt-5 text-sm uppercase tracking-[0.14em] text-museum-ivory">{label as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[80vh] items-center py-28 text-center">
        <div className="museum-shell">
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-museum-gold">Exit chamber</p>
          <h2 className="mt-6 text-balance text-5xl font-light tracking-[-0.04em] text-museum-ivory md:text-7xl">
            The museum closes. The artifacts keep watching.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-museum-muted">
            Continue into the gallery, add a visitor note, or review the implementation notes before wiring persistent storage and authentication.
          </p>
          <div className="mt-9 flex justify-center gap-3">
            <MagneticButton href="/gallery">Gallery</MagneticButton>
            <MagneticButton href="/guestbook" variant="ghost">Guestbook</MagneticButton>
          </div>
          <div className="mx-auto mt-12 flex max-w-xl items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            <Archive className="h-4 w-4 text-museum-gold" />
            Source archive mounted at /public/stitch-reference
          </div>
        </div>
      </section>
    </main>
  );
}
