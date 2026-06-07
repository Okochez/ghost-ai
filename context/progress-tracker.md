# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- Complete

## Current Goal

- Clerk authentication is wired into the Next.js app with protected routes, auth pages, redirects, and editor user menu.

## Completed

- Installed and configured shadcn/ui for Next.js and Tailwind v4.
- Added generated shadcn/ui primitives: Button, Card, Dialog, Input, Tabs, Textarea, and ScrollArea.
- Installed `lucide-react` through the shadcn setup.
- Added `lib/utils.ts` with the reusable `cn()` helper.
- Forced the app shell into dark mode so generated components use dark tokens by default.
- Added `components/editor/editor-navbar.tsx` with fixed-height left, center, and right navbar sections and a sidebar toggle button.
- Added `components/editor/project-sidebar.tsx` with a floating slide-in projects sidebar, tabs, empty states, close control, and new project action.
- Added `components/editor/editor-dialog-content.tsx` as a reusable title, description, body, and footer action pattern for future editor dialogs.
- Added `components/editor/editor-layout.tsx` and wrapped the app root with it so the navbar, sidebar, and dialog pattern are mounted in the layout.
- Installed `@clerk/ui` for Clerk theme support.
- Added global `ClerkProvider` configuration using Clerk's dark theme and app CSS variables.
- Added protected-first Clerk `proxy.ts` route protection with sign-in and sign-up public route matching.
- Allowed the root route through Clerk proxy so `/` can perform its authenticated and unauthenticated redirects without RSC fetch fallback warnings.
- Configured Clerk provider and proxy sign-in/sign-up URLs to use local auth pages with standard env var fallbacks.
- Updated the auth pages to use a 50/50 large-screen split, a colored left brand panel, and the UI guideline font variables.
- Matched the auth pages to the provided dark reference with exact CSS color tokens, a 46/54 desktop split, compact brand copy, and Clerk card/input/button/footer styling.
- Added minimal sign-in and sign-up pages using Clerk components.
- Moved editor chrome under `/editor` and added the Clerk `UserButton` to the editor navbar.
- Updated `/` redirect behavior to send authenticated users to `/editor` and unauthenticated users to `/sign-in`.

## In Progress

- None currently.

## Next Up

- Begin the next feature unit.

## Open Questions

- None currently.

## Architecture Decisions

- shadcn/ui is configured through `components.json` with generated primitives in `components/ui/`.
- The app root applies the `dark` class so shadcn token-based components render against the dark theme by default.
- Editor chrome lives in `components/editor/` and is built from shadcn/ui primitives, lucide icons, and global CSS tokens.
- `app/layout.tsx` remains a server component and owns the global Clerk provider shell.
- Editor chrome is scoped to `app/editor/layout.tsx` so auth routes can render their minimal layouts without navbar/sidebar chrome.
- Clerk route protection uses root-level `proxy.ts` because this app is on Next.js 16.
- `/` is intentionally public at the proxy layer so the root page can route authenticated users to `/editor` and unauthenticated users to `/sign-in`.
- Clerk provider and proxy auth URLs use `NEXT_PUBLIC_CLERK_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL` when present, with local `/sign-in` and `/sign-up` fallbacks.
- Auth pages use the app's `--font-sans` and `--font-mono` variables and the existing theme tokens for colored brand accents.
- Auth reference colors are captured as CSS custom properties in `app/globals.css` and documented in `context/ui-context.md`.

## Session Notes

- 2026-05-26: Marked design system work in progress. Blocked because `context/feature-specs/01-design-system.md` is currently 0 bytes on disk.
- 2026-05-26: Re-read populated design-system spec. Proceeding with shadcn/ui setup, lucide-react, and `cn()` helper.
- 2026-05-26: Initialized shadcn/ui with the CLI defaults for Next.js and Tailwind v4. Generated `components.json`, `components/ui/button.tsx`, `lib/utils.ts`, and updated `app/globals.css`.
- 2026-05-26: Added `card`, `dialog`, `input`, `tabs`, `textarea`, and `scroll-area` via the shadcn CLI. Forced the app root into dark mode and aligned Tailwind font tokens with the Geist font variables.
- 2026-05-26: Verified with `npm run lint`, `npx tsc --noEmit`, and `npm run build`. The first build attempt failed in the sandbox because Next.js could not fetch Google Fonts; rerunning with approved network access passed.
- 2026-05-31: Started implementation of `context/feature-specs/02-editor.md`; editor chrome tasks are now tracked as in progress.
- 2026-05-31: Completed editor chrome implementation and verified with `npm run lint`, `npx tsc --noEmit`, and `npm run build`. The first build attempt failed in the sandbox because Google Fonts could not be fetched; rerunning with approved network access passed.
- 2026-05-31: Started wiring the editor chrome components into the application layout.
- 2026-05-31: Completed editor layout wiring and verified with `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- 2026-06-04: Completed implementation of `context/feature-specs/03-auth.md`; installed `@clerk/ui`, added Clerk provider appearance, protected-first `proxy.ts`, auth pages, `/editor` layout/page, root redirects, and `UserButton` in the editor navbar. Verified with `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- 2026-06-04: Fixed the dev RSC fetch fallback issue by making `/` a public proxy route so `app/page.tsx` can execute its redirect logic. Documented the resolution in `context/current-issues.md`.
- 2026-06-04: Aligned Clerk provider and proxy URL configuration so protected routes use the app's local auth pages even when the optional public Clerk URL env vars are absent.
- 2026-06-04: Refined the auth UI toward the screenshot reference with a 50/50 split, colored left-side brand panel, feature list, and Clerk appearance font alignment.
- 2026-06-07: Matched the auth UI to the provided screenshot palette and layout. Updated global color tokens, the auth shell, Clerk appearance element styles, and UI context. Verified with `npm run lint`, `npx tsc --noEmit`, and `npm run build`; the first build failed because sandboxed Google Fonts fetches were blocked, and the approved rerun passed.
