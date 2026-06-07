# UI Context

## Theme

Dark only. The visual language is a near-black technical
workspace with low-contrast layered surfaces, muted gray text,
and a vivid cyan primary accent for interactive elements.

Authentication pages use a split layout: a branded left panel
on desktop and a centered Clerk card on a darker right panel.
The auth palette is intentionally matched to the provided
reference image.

## Colors

Color values live in CSS custom properties. Components should
reference tokens instead of hardcoded color values.

| Role            | CSS Variable       | Value    |
| --------------- | ------------------ | -------- |
| App background | `--background` | `#111116` |
| App surface | `--card` | `#121218` |
| Primary text | `--foreground` | `#e7e7eb` |
| Muted text | `--muted-foreground` | `#787880` |
| Primary accent | `--primary` / `--accent` | `#26c6d4` |
| Border | `--border` | `#222229` |
| Error | `--destructive` | `#ef4444` |
| Auth page background | `--auth-page-background` | `#050506` |
| Auth panel background | `--auth-panel-background` | `#111116` |
| Auth card background | `--auth-card-background` | `#121218` |
| Auth card footer | `--auth-card-footer` | `#17171d` |
| Auth input background | `--auth-input-background` | `#2a2a31` |
| Auth border | `--auth-border` | `#23232b` |
| Auth heading text | `--auth-text-heading` | `#e4e4e8` |
| Auth secondary text | `--auth-text-secondary` | `#a9a9b0` |
| Auth faint text | `--auth-text-faint` | `#4a4a51` |
| Auth accent | `--auth-accent` | `#26c6d4` |
| Auth development accent | `--auth-dev-accent` | `#d76a2f` |

## Typography

| Role      | Font              | Variable      |
| --------- | ----------------- | ------------- |
| UI text   | [e.g. Geist Sans] | `--font-sans` |
| Code/mono | [e.g. Geist Mono] | `--font-mono` |

## Border Radius

| Context           | Class            |
| ----------------- | ---------------- |
| Inline / small UI | `rounded-[size]` |
| Cards / panels    | `rounded-[size]` |
| Modals / overlays | `rounded-[size]` |

## Component Library

shadcn/ui on top of Tailwind v4. Components live in
`components/ui/`. Use the CLI to add new generated
components rather than writing from scratch.

## Layout Patterns

- Auth: full-height desktop split with a 46% brand panel and
  a 54% dark form panel. Mobile shows the form centered on the
  dark page background.
- Editor: full-viewport workspace with editor chrome scoped to
  `/editor`.
- Sidebars: fixed width with border separators.
- Modals: centered overlay with backdrop blur.
- Navbar: top bar with bottom border.

## Icons

Lucide React. Stroke-based icons only. Sizes: `h-4 w-4`
for inline, `h-5 w-5` for buttons.
