import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const signInUrl = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "/sign-in";
const signUpUrl = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "/sign-up";

function routePatternFromEnv(value: string | undefined, fallback: string) {
  const route = value
    ? value.startsWith("http")
      ? new URL(value).pathname
      : value
    : fallback;

  const pathname = route.split("?")[0]?.replace(/\/$/, "") || "/";

  return `${pathname}(.*)`;
}

const isPublicRoute = createRouteMatcher([
  "/",
  routePatternFromEnv(signInUrl, "/sign-in"),
  routePatternFromEnv(signUpUrl, "/sign-up"),
]);

export default clerkMiddleware(
  async (auth, req) => {
    if (!isPublicRoute(req)) {
      await auth.protect();
    }
  },
  {
    signInUrl,
    signUpUrl,
  }
);

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
