# Scroll Museum CG

Production-oriented Next.js implementation built from `Scroll Museum Technical Documentation.docx` and the supplied `stitch_the_digital_reliquary.zip`.

## Live Links

- Production site: https://scroll-museum-cg.pages.dev
- GitHub repository: https://github.com/kushagras1290/scroll-museum-cg

## What Is Built

- Cinematic scroll-first homepage with stitched museum visuals.
- Gallery and exhibit detail routes using typed exhibit data.
- Public guestbook interaction surface.
- Admin readiness route for CMS, moderation, curator notes, and auth boundaries.
- About/build-notes page for technical handoff.
- Canvas cursor aura and ambient dust field with reduced-motion guards.
- Magnetic CTA interactions and Framer Motion scroll reveals.
- Source DOCX copied to `docs/`.
- Stitched HTML/screenshots extracted to `public/stitch-reference/`.

## Local Setup

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Verification

```powershell
npm run lint
npm run build
```

## Production Notes

- Deploy target: Cloudflare Pages static export.
- Cloudflare Pages build command: `npm run build`.
- Cloudflare Pages output directory: `out`.
- Production branch: `master`.
- Add persistent storage before using guestbook, likes, admin publishing, or moderation in production.
- Good backend choices: Supabase or Neon Postgres with Prisma/Drizzle.
- Protect `/admin` with Clerk, Auth.js, or Supabase Auth and enforce an `ADMIN` role on the server.
- Sanitize all public guestbook content before rendering from a database.
- Add rate limits for guestbook submissions, likes, and AI curator generation.
- Configure `NEXT_PUBLIC_SITE_URL` per environment for canonical URLs and share cards.

## Source Context

The DOCX describes a cinematic fullstack museum where scrolling reveals surreal exhibits, animated artifacts, curator notes, public interaction, gallery pages, and admin-managed content. This build implements the public-facing product shell and keeps clear expansion points for auth, database persistence, analytics, media storage, moderation, and AI-generated curator copy.
