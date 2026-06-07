I'm getting this error on terminal when I run `npm run dev`:
    [browser] Failed to fetch RSC payload for http://localhost:3000/. Falling back to browser navigation. TypeError: Failed to fetch

## Resolution

`/` was protected by Clerk proxy before `app/page.tsx`
could run its signed-in/signed-out redirect logic. The root
route is now public in `proxy.ts`, while `/editor` and other
application routes remain protected by default.

Clerk provider and proxy configuration now also use the app's
local sign-in and sign-up routes, falling back to `/sign-in`
and `/sign-up` when the standard Clerk URL env vars are not set.
