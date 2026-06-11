import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Scroll Museum product and technical notes.",
};

const notes = [
  "Next.js App Router with TypeScript, strict mode, route metadata, and reusable content models.",
  "Provided stitch_the_digital_reliquary.zip is extracted into public assets and used as the visual reference library.",
  "Lenis smooth scrolling with dampened movement and normal browser scroll semantics.",
  "Canvas cursor aura and dust field with requestAnimationFrame cleanup and reduced-motion guards.",
  "Framer Motion scroll reveals for exhibit plaques, artifacts, parallax, blur, opacity, and scale.",
  "Gallery/detail routes structured for database-backed exhibits, collections, likes, analytics, and admin publishing.",
  "Guestbook UI validates input client-side and is ready to move behind a server action or API route with moderation.",
  "Admin route documents CMS, moderation, role checks, and production auth boundaries before backend wiring.",
];

export default function AboutPage() {
  return (
    <main className="relative z-20 pt-32">
      <section className="museum-shell pb-28">
        <p className="font-mono text-xs uppercase tracking-[0.34em] text-museum-gold">Technical documentation converted</p>
        <h1 className="mt-5 text-balance text-6xl font-light tracking-[-0.05em] text-museum-ivory md:text-8xl">
          Built from the Scroll Museum spec.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-museum-muted">
          This implementation turns the documentation and stitched reliquary screens into a working product surface: entrance, scroll exhibits, collection wall, gallery, artifact details, guestbook, admin readiness, and production handoff notes.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {notes.map((note, index) => (
            <article key={note} className="museum-card rounded-lg p-6">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-museum-gold">Build note {String(index + 1).padStart(2, "0")}</p>
              <p className="mt-4 text-lg leading-8 text-museum-ivory">{note}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
