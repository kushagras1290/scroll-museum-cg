"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export default function MagneticButton({ href, children, className, variant = "primary", ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = element.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    element.style.transform = `translate(${dx * 0.18}px, ${dy * 0.24}px)`;
  };

  const reset = () => {
    const element = ref.current;
    if (!element) return;
    element.style.transform = "translate(0, 0)";
  };

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.24em] transition duration-300 will-change-transform",
        variant === "primary" && "bg-museum-gold text-black shadow-[0_0_40px_rgba(217,185,129,0.25)] hover:bg-museum-ivory",
        variant === "ghost" && "border border-white/15 bg-white/[0.03] text-museum-ivory hover:border-museum-gold/70",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
