import type { Metadata } from "next";
import GuestbookClient from "@/components/museum/GuestbookClient";

export const metadata: Metadata = {
  title: "Guestbook",
  description: "Leave a note in the Scroll Museum archive.",
};

export default function GuestbookPage() {
  return (
    <main className="relative z-20 pt-32">
      <section className="museum-shell grid gap-10 pb-28 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-museum-gold">Visitor archive</p>
          <h1 className="mt-5 text-6xl font-light tracking-[-0.05em] text-museum-ivory md:text-8xl">Guestbook</h1>
          <p className="mt-6 text-lg leading-8 text-museum-muted">
            A lightweight interaction layer for visitor notes. The current build stores submitted notes in the browser session and is structured for a database-backed moderation workflow.
          </p>
        </div>
        <GuestbookClient />
      </section>
    </main>
  );
}
