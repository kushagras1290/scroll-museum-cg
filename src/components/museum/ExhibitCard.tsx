import Link from "next/link";
import Image from "next/image";
import type { Exhibit } from "@/data/exhibits";

export default function ExhibitCard({ exhibit }: { exhibit: Exhibit }) {
  return (
    <Link href={`/gallery/${exhibit.slug}`} className="museum-card group block overflow-hidden rounded-lg p-5 transition duration-300 hover:-translate-y-1 hover:border-museum-gold/50">
      <div className={`relative mb-5 aspect-[16/10] overflow-hidden rounded-md bg-gradient-to-br ${exhibit.palette}`}>
        <Image
          src={exhibit.stitchPath}
          alt={`${exhibit.title} stitched reference screen`}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 768px) 45vw, 92vw"
          className="object-cover opacity-65 saturate-[0.85] transition duration-500 group-hover:scale-105 group-hover:opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
        <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-museum-ivory">
          {exhibit.status}
        </div>
        <div className="noise absolute inset-0 opacity-20" />
      </div>
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-museum-gold">{exhibit.category}</p>
      <h3 className="mt-3 text-2xl font-light leading-tight text-museum-ivory">{exhibit.title}</h3>
      <p className="mt-4 text-sm leading-6 text-museum-muted">{exhibit.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
        <span>{exhibit.likes} likes</span>
        <span>{exhibit.views.toLocaleString()} views</span>
      </div>
    </Link>
  );
}
