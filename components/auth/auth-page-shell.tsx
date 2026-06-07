import type { ReactNode } from "react";
import { FileText, GitBranch, Sparkles } from "lucide-react";

type AuthPageShellProps = {
  children: ReactNode;
};

const features = [
  {
    title: "AI Architecture Generation",
    description: "Describe your system, then refine it into a shared canvas.",
    icon: Sparkles,
  },
  {
    title: "Real-time Collaboration",
    description: "Work with shared presence across your team's architecture.",
    icon: GitBranch,
  },
  {
    title: "Instant Spec Generation",
    description: "Export the canvas into a structured technical spec.",
    icon: FileText,
  },
];

export function AuthPageShell({ children }: AuthPageShellProps) {
  return (
    <main className="grid min-h-svh bg-[var(--auth-page-background)] font-sans text-foreground lg:grid-cols-[46%_54%]">
      <section className="hidden min-h-svh border-r border-sidebar-border bg-[var(--auth-panel-background)] px-10 py-8 text-foreground lg:flex lg:flex-col">
        <div className="flex items-center gap-3 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-sidebar-primary" />
          <span>Ghost AI</span>
        </div>

        <div className="flex flex-1 flex-col justify-center">
          <div className="max-w-[27rem] space-y-9">
            <div className="space-y-4">
              <h1 className="max-w-[25rem] text-[1.45rem] font-semibold leading-[1.25] tracking-normal text-[var(--auth-text-heading)] sm:text-[1.6rem]">
                Design systems at the speed of thought.
              </h1>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Describe your architecture in plain English. Ghost AI maps it
                to a shared canvas your whole team can refine in real time.
              </p>
            </div>

            <ul className="space-y-6 text-sm">
              {features.map(({ title, description, icon: Icon }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-sidebar-primary/30 bg-sidebar-primary/15 text-sidebar-primary">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="space-y-1">
                    <span className="block font-semibold text-[var(--auth-text-secondary)]">
                      {title}
                    </span>
                    <span className="block leading-6 text-muted-foreground">
                      {description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-xs text-[var(--auth-text-faint)]">
          (c) 2026 Ghost AI. All rights reserved.
        </p>
      </section>

      <section className="flex min-h-svh items-center justify-center bg-[var(--auth-page-background)] px-4 py-8 lg:px-10">
        {children}
      </section>
    </main>
  );
}
