import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { SiteHeader } from "@/components/site-header";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-xl text-center">
        <p className="eyebrow text-primary">Erreur 404</p>
        <h1 className="mt-4 font-display text-7xl text-foreground">Page introuvable</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">La page que vous recherchez n’existe pas ou a été déplacée.</p>
        <div className="mt-7"><Link to="/" className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Retour à l’accueil</Link></div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-md text-center">
        <h1 className="font-display text-5xl text-foreground">Cette page n’a pas pu s’afficher</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Une erreur est survenue. Vous pouvez réessayer ou revenir à l’accueil.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Réessayer</button>
          <a href="/" className="inline-flex items-center justify-center rounded-sm border border-input bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent">Retour à l’accueil</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Touré Kawoura | Mode, Tapis & Pressing à Parakou" },
      { name: "description", content: "Boutique Touré Kawoura à Parakou : vêtements hommes et femmes, tapis, nouveautés et service de pressing. Commandez sur WhatsApp." },
      { name: "author", content: "Touré Kawoura" },
      { property: "og:title", content: "Touré Kawoura | Mode, Tapis & Pressing à Parakou" },
      { property: "og:description", content: "Découvrez la sélection Touré Kawoura et commandez directement auprès de la boutique à Parakou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative pb-[var(--cinematic-footer-height,0px)]">
        <SiteHeader />
        <main className="relative z-10 rounded-b-[2rem] bg-background shadow-footer-reveal">
          <Outlet />
        </main>
      </div>
      <CinematicFooter />
      <a
        href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter Touré Kawoura sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="size-14 drop-shadow-[0_8px_20px_rgba(0,0,0,0.30)]" />
      </a>
      <Toaster position="bottom-center" richColors />
    </QueryClientProvider>
  );
}
