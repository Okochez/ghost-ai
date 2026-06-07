import { dark } from "@clerk/ui/themes";

export const clerkAppearance = {
  baseTheme: dark,
  variables: {
    colorPrimary: "var(--auth-accent)",
    colorPrimaryForeground: "var(--auth-accent-foreground)",
    colorDanger: "var(--destructive)",
    colorSuccess: "var(--chart-1)",
    colorForeground: "var(--foreground)",
    colorMuted: "var(--auth-input-background)",
    colorMutedForeground: "var(--muted-foreground)",
    colorBackground: "var(--auth-card-background)",
    colorInput: "var(--auth-input-background)",
    colorInputForeground: "var(--foreground)",
    colorRing: "var(--auth-accent)",
    colorBorder: "var(--auth-border)",
    fontFamily: "var(--font-sans)",
    fontFamilyButtons: "var(--font-sans)",
    fontFamilyMono: "var(--font-mono)",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: {
      width: "100%",
      maxWidth: "23rem",
    },
    cardBox: {
      boxShadow: "none",
      width: "100%",
    },
    card: {
      backgroundColor: "var(--auth-card-background)",
      borderColor: "var(--auth-border-subtle)",
      borderRadius: "1rem 1rem 0 0",
      borderWidth: "1px",
      padding: "2rem 2.25rem 1.7rem",
    },
    headerTitle: {
      color: "var(--auth-text-primary)",
      fontSize: "1rem",
      fontWeight: "700",
      lineHeight: "1.35",
    },
    headerSubtitle: {
      color: "var(--auth-text-muted)",
      fontSize: "0.75rem",
      fontWeight: "600",
    },
    socialButtonsBlockButton: {
      backgroundColor: "var(--auth-card-background)",
      borderColor: "var(--auth-border-control)",
      color: "var(--auth-text-muted)",
      fontSize: "0.75rem",
      fontWeight: "600",
      height: "2.75rem",
    },
    socialButtonsBlockButtonText: {
      color: "var(--auth-text-muted)",
    },
    dividerLine: {
      backgroundColor: "var(--sidebar-border)",
    },
    dividerText: {
      color: "var(--auth-text-muted)",
      fontSize: "0.75rem",
      fontWeight: "600",
    },
    formFieldLabel: {
      color: "var(--auth-text-label)",
      fontSize: "0.75rem",
      fontWeight: "700",
    },
    formFieldInput: {
      backgroundColor: "var(--auth-input-background)",
      borderColor: "var(--auth-input-background)",
      color: "var(--auth-text-primary)",
      fontSize: "0.75rem",
      fontWeight: "600",
      height: "2.35rem",
      boxShadow: "none",
    },
    formFieldInputShowPasswordButton: {
      color: "var(--auth-text-muted)",
    },
    formButtonPrimary: {
      backgroundColor: "var(--auth-accent)",
      color: "var(--auth-accent-foreground)",
      fontSize: "0.75rem",
      fontWeight: "700",
      height: "2.7rem",
      boxShadow: "none",
    },
    footer: {
      backgroundColor: "var(--auth-card-footer)",
      borderColor: "var(--auth-border)",
      borderRadius: "0 0 1rem 1rem",
      borderWidth: "1px",
      borderTopWidth: "0",
    },
    footerActionText: {
      color: "var(--auth-text-muted)",
      fontSize: "0.75rem",
      fontWeight: "600",
    },
    footerActionLink: {
      color: "var(--auth-accent)",
      fontSize: "0.75rem",
      fontWeight: "700",
    },
    footerPagesLink: {
      color: "var(--auth-accent)",
    },
    footerPages: {
      background:
        "linear-gradient(135deg, color-mix(in srgb, var(--auth-accent) 4%, transparent), color-mix(in srgb, var(--auth-dev-accent) 8%, transparent))",
      borderColor: "var(--auth-border)",
      color: "var(--auth-text-muted)",
    },
    footerPagesAction: {
      color: "var(--auth-dev-accent)",
      fontSize: "0.75rem",
      fontWeight: "700",
    },
    badge: {
      backgroundColor: "var(--auth-border-control)",
      borderColor: "var(--auth-border-badge)",
      color: "var(--auth-text-muted)",
    },
    identityPreviewEditButton: {
      color: "var(--auth-accent)",
    },
  },
};
