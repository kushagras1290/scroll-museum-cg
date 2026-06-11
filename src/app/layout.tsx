import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import MuseumNavigation from "@/components/layout/MuseumNavigation";
import CursorAura from "@/components/effects/CursorAura";
import DustField from "@/components/effects/DustField";

export const metadata: Metadata = {
  title: {
    default: "Scroll Museum",
    template: "%s | Scroll Museum",
  },
  description:
    "A cinematic digital museum of impossible artifacts, scroll-based exhibits, curator notes, and atmospheric interface relics.",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Scroll Museum",
    description: "A quiet archive of impossible artifacts and digital ghosts.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <DustField />
          <CursorAura />
          <MuseumNavigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
