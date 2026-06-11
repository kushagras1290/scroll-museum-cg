"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/guestbook", label: "Guestbook" },
  { href: "/admin", label: "Admin" },
  { href: "/about", label: "About" },
];

export default function MuseumNavigation() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-xl">
      <div className="museum-shell flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-xs uppercase tracking-[0.34em] text-museum-ivory">
          Scroll Museum
        </Link>
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-museum-muted transition",
                  active && "bg-museum-gold text-black",
                  !active && "hover:bg-white/10 hover:text-museum-ivory",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
