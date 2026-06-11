import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, FilePenLine, MessageSquareWarning, ShieldCheck } from "lucide-react";
import { exhibits } from "@/data/exhibits";

export const metadata: Metadata = {
  title: "Curator Admin",
  description: "Scroll Museum curator dashboard readiness surface.",
  robots: {
    index: false,
    follow: false,
  },
};

const panels = [
  {
    title: "Exhibit CMS",
    body: "Create, edit, publish, archive, and feature exhibits. The current typed data model maps cleanly to Prisma or Drizzle.",
    icon: FilePenLine,
  },
  {
    title: "Guestbook Moderation",
    body: "Public notes should enter as pending records and require approval before appearing in the visitor archive.",
    icon: MessageSquareWarning,
  },
  {
    title: "Curator Notes",
    body: "AI-generated notes can be wired behind a rate-limited server action with fictional-output guardrails.",
    icon: BookOpen,
  },
  {
    title: "Access Control",
    body: "Protect this route with Clerk, Auth.js, or Supabase Auth and enforce an ADMIN role server-side.",
    icon: ShieldCheck,
  },
];

export default function AdminPage() {
  return (
    <main className="relative z-20 pt-32">
      <section className="museum-shell grid gap-10 pb-20 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-museum-gold">Curator mode / protected surface</p>
          <h1 className="mt-5 text-balance text-6xl font-light tracking-[-0.05em] text-museum-ivory md:text-8xl">
            Admin control room.
          </h1>
          <p className="mt-6 text-lg leading-8 text-museum-muted">
            This route is intentionally presented as a production integration surface: CMS, moderation, publishing controls, system health, and future auth boundaries are documented in the UI before backend wiring.
          </p>
        </div>
        <div className="museum-card relative min-h-[460px] overflow-hidden rounded-lg">
          <Image
            src="/stitch-reference/stitch_the_digital_reliquary/curator_dashboard_overview/screen.png"
            alt="Curator dashboard stitched reference"
            fill
            sizes="(min-width: 768px) 48vw, 92vw"
            className="object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-md border border-white/10 bg-black/50 p-5 backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-museum-gold">Current catalog</p>
            <p className="mt-2 text-3xl font-light text-museum-ivory">{exhibits.length} exhibits modeled</p>
          </div>
        </div>
      </section>

      <section className="museum-shell grid gap-4 pb-28 md:grid-cols-2">
        {panels.map((panel) => (
          <article key={panel.title} className="museum-card rounded-lg p-6">
            <panel.icon className="h-6 w-6 text-museum-gold" />
            <h2 className="mt-5 text-2xl font-light text-museum-ivory">{panel.title}</h2>
            <p className="mt-4 text-sm leading-7 text-museum-muted">{panel.body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
