import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";

import logoAsset from "@/assets/toure-kawoura-logo.png.asset.json";
import { BOUTIQUE_ADDRESS, WHATSAPP_DISPLAY } from "@/data/catalog";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const HEIGHT_VARIABLE = "--cinematic-footer-height";

/**
 * Footer « cinématique » : il reste calé sous la page et se découvre quand le
 * contenu principal remonte, comme un rideau. Sa hauteur est mesurée puis
 * exposée en variable CSS pour que la page réserve exactement la placeneeded.
 */
export function CinematicFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sync = () => {
      const height = footer.offsetHeight;
      document.documentElement.style.setProperty(HEIGHT_VARIABLE, `${height}px`);

      const content = contentRef.current;
      if (!content || reducedMotion) return;

      const viewport = window.innerHeight;
      const revealStart = document.documentElement.scrollHeight - height - viewport;
      const progress = height > 0 ? Math.min(1, Math.max(0, (window.scrollY - revealStart) / height)) : 1;

      content.style.transform = `translate3d(0, ${(1 - progress) * 56}px, 0)`;
      content.style.opacity = `${0.45 + 0.55 * progress}`;
    };

    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(footer);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      document.documentElement.style.removeProperty(HEIGHT_VARIABLE);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="fixed inset-x-0 bottom-0 z-0 overflow-hidden bg-secondary text-secondary-foreground"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(65%_100%_at_50%_0%,color-mix(in_oklab,var(--color-primary)_22%,transparent)_0%,transparent_72%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex select-none justify-center overflow-hidden">
        <span
          className="font-display text-[19vw] leading-[0.8] text-transparent opacity-[0.05]"
          style={{ WebkitTextStroke: "1px var(--color-primary)" }}
        >
          TOURÉ KAWOURA
        </span>
      </div>

      <div ref={contentRef} className="relative z-10 will-change-transform">
        <div className="container-luxe grid grid-cols-2 gap-6 py-9 md:py-12 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] lg:gap-10 lg:py-16">
          <div className="col-span-2 lg:col-span-1">
            <div className="inline-flex rounded-md bg-card px-3 py-2 ring-1 ring-secondary-foreground/10">
              <img src={logoAsset.url} alt="Touré Kawoura" className="h-8 w-auto" />
            </div>
            <p className="mt-4 max-w-xs font-display text-xl leading-snug md:max-w-sm md:text-2xl lg:mt-5 lg:text-3xl">
              L’élégance se reconnaît à l’allure, au choix et au soin.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-3 text-primary">La boutique</p>
            <div className="flex flex-col items-start gap-2 text-sm text-secondary-foreground/70">
              <Link
                to="/collections/$gender/$category"
                params={{ gender: "hommes", category: "jilbab" }}
                className="transition-colors hover:text-primary"
              >
                Vêtements Hommes
              </Link>
              <Link
                to="/collections/$gender/$category"
                params={{ gender: "femmes", category: "jilbab" }}
                className="transition-colors hover:text-primary"
              >
                Vêtements Femmes
              </Link>
              <Link to="/tapis" className="transition-colors hover:text-primary">
                Tapis
              </Link>
              <Link to="/arrivages" className="transition-colors hover:text-primary">
                Nos arrivages
              </Link>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-3 text-primary">Nos services</p>
            <div className="flex flex-col items-start gap-2 text-sm text-secondary-foreground/70">
              <Link to="/pressing" className="transition-colors hover:text-primary">
                Pressing
              </Link>
              <Link to="/contact" className="transition-colors hover:text-primary">
                Nous contacter
              </Link>
              <a
                href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite passer une commande.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-primary"
              >
                Commander <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="eyebrow mb-3 text-primary">Nous trouver</p>
            <p className="flex gap-2 text-sm leading-6 text-secondary-foreground/70">
              <MapPin className="mt-1 size-4 shrink-0 text-primary" />
              {BOUTIQUE_ADDRESS}
            </p>
            <a
              href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations.")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex gap-2 text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
            >
              <MessageCircle className="size-4 shrink-0 text-primary" />
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/15">
          <div className="container-luxe flex flex-col gap-1.5 py-4 text-[10px] tracking-widest text-secondary-foreground/70 uppercase sm:flex-row sm:items-center sm:justify-between sm:pr-20">
            <p>© 2026 Touré Kawoura. Tous droits réservés.</p>
            <p>Parakou · Bénin</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
