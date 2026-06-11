"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Exhibit } from "@/data/exhibits";
import { cn } from "@/lib/utils";

export default function ExhibitShowcase({ exhibit, index }: { exhibit: Exhibit; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [72, 0, -72]);
  const artifactY = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.74, 1], [0, 1, 1, 0.1]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.96]);

  return (
    <section ref={ref} className="relative min-h-[135vh] py-20">
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className={cn("museum-shell grid items-center gap-8 md:grid-cols-2", exhibit.align === "right" && "md:[&>*:first-child]:order-2")}>
          <motion.div style={{ y, opacity, scale }} className="museum-card rounded-lg p-6 md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-museum-gold">Exhibit {String(index + 1).padStart(2, "0")} / {exhibit.category}</p>
            <h2 className="mt-5 text-balance text-4xl font-light leading-none text-museum-ivory md:text-6xl">{exhibit.title}</h2>
            <p className="mt-6 text-lg leading-8 text-museum-muted">{exhibit.description}</p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/45">Curator note</p>
              <p className="mt-3 text-sm leading-7 text-museum-ivory/85">{exhibit.curatorNote}</p>
            </div>
            <Link href={`/gallery/${exhibit.slug}`} className="mt-7 inline-flex text-xs uppercase tracking-[0.24em] text-museum-gold hover:text-museum-ivory">
              Open artifact file
            </Link>
          </motion.div>

          <motion.div style={{ y: artifactY, opacity }} className="relative min-h-[460px]">
            <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${exhibit.palette} blur-3xl`} />
            <div className="absolute left-1/2 top-1/2 aspect-[4/5] w-[min(78vw,360px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-white/20 bg-black/50 shadow-[inset_0_0_60px_rgba(255,255,255,0.08),0_0_110px_rgba(217,185,129,0.20)]">
              <Image
                src={exhibit.stitchPath}
                alt={`${exhibit.title} stitched prototype`}
                fill
                sizes="(min-width: 768px) 360px, 78vw"
                className="object-cover opacity-80 saturate-[0.8]"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(247,240,223,0.28),transparent_16rem),linear-gradient(180deg,transparent,rgba(0,0,0,0.74))]" />
              <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-museum-gold/70 to-transparent" />
            </div>
            <div className="absolute bottom-8 left-1/2 w-64 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-white/60">
              {exhibit.signal}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
