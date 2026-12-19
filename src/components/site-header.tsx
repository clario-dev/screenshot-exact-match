import { staticAssets } from "@/data/static-assets";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { abayaPhoto, blueJilbabPhoto, WHATSAPP_DISPLAY } from "@/data/catalog";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const logoAsset = staticAssets["toure-kawoura-logo-transparent.png"];


const menuGroups = [
  {
    label: "Vêtements Hommes",
    gender: "hommes",
    image: blueJilbabPhoto,
    items: [
      ["Jilbab homme", "jilbab"],
      ["Chaussures homme", "chaussures"],
      ["Chapeaux hommes", "chapeaux"],
      ["Montres", "montres"],
    ],
  },
  {
    label: "Vêtements Femmes",
    gender: "femmes",
    image: abayaPhoto,
    items: [
      ["Jilbab femme", "jilbab"],
      ["Chaussures femme", "chaussures"],
      ["Hijab", "hijab"],
    ],
  },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl">
      <div className="bg-secondary text-secondary-foreground">
        <div className="container-luxe flex h-8 items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.12em] uppercase">
          <p className="truncate">Mode élégante · Tapis · Pressing à Parakou</p>
          <a
            href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations.")}
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-1.5 text-primary transition-opacity hover:opacity-75"
          >
            <WhatsAppIcon className="size-3.5" /> {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="container-luxe flex h-[74px] items-center justify-between gap-5">
        <Link to="/" aria-label="Touré Kawoura — Accueil" className="shrink-0">
          <img src={logoAsset.url} alt="Touré Kawoura" className="h-9 w-auto max-w-[176px] object-contain md:h-10" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 xl:flex">
          <Link to="/" className="nav-link" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
            Accueil
          </Link>
          {menuGroups.map((group) => (
            <div key={group.gender} className="group relative py-7">
              <button type="button" className="nav-link flex items-center gap-1" aria-haspopup="true">
                {group.label} <ChevronDown className="size-3 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full w-[510px] -translate-x-1/2 translate-y-2 border border-border bg-popover p-3 opacity-0 shadow-elegant transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="grid grid-cols-[1fr_180px] gap-3">
                  <div className="flex flex-col p-3">
                    <p className="eyebrow mb-3 text-muted-foreground">Découvrir</p>
                    {group.items.map(([label, category]) => (
                      <Link
                        key={category}
                        to="/collections/$gender/$category"
                        params={{ gender: group.gender, category }}
                        className="border-b border-border/70 py-3 font-display text-xl transition-colors last:border-0 hover:text-primary"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                  <div className="relative min-h-56 overflow-hidden bg-muted">
                    <img src={group.image} alt="" className="absolute inset-0 size-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-secondary/80 px-3 py-2 text-[10px] font-semibold tracking-widest text-secondary-foreground uppercase">
                      L’allure Touré Kawoura
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Link to="/tapis" className="nav-link" activeProps={{ className: "text-primary" }}>Tapis</Link>
          <Link to="/arrivages" className="nav-link" activeProps={{ className: "text-primary" }}>Arrivages</Link>
          <Link to="/pressing" className="nav-link flex items-center gap-1.5" activeProps={{ className: "text-primary" }}>
            <span className="size-1.5 rounded-full bg-primary" /> Pressing
          </Link>
          <Link to="/contact" className="nav-link" activeProps={{ className: "text-primary" }}>Contact</Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center border border-border xl:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-40 h-[calc(100svh-106px)] overflow-y-auto border-t border-border bg-background shadow-elegant xl:hidden">
          <nav aria-label="Navigation mobile" className="container-luxe flex flex-col py-6">
            <MobileLink to="/" label="Accueil" />
            {menuGroups.map((group) => (
              <div key={group.gender} className="border-b border-border">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-5 text-left font-display text-2xl"
                  onClick={() => setOpenGroup(openGroup === group.gender ? null : group.gender)}
                  aria-expanded={openGroup === group.gender}
                >
                  {group.label}
                  <ChevronDown className={cn("size-5 transition-transform", openGroup === group.gender && "rotate-180")} />
                </button>
                {openGroup === group.gender && (
                  <div className="grid grid-cols-2 gap-2 pb-5">
                    {group.items.map(([label, category]) => (
                      <Link
                        key={category}
                        to="/collections/$gender/$category"
                        params={{ gender: group.gender, category }}
                        className="bg-muted px-3 py-4 text-xs font-semibold"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <MobileLink to="/tapis" label="Tapis" />
            <MobileLink to="/arrivages" label="Arrivages" />
            <MobileLink to="/pressing" label="Pressing" accent />
            <MobileLink to="/contact" label="Contact" />
            <a
              href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite acheter un article de votre boutique. Pouvez-vous m’aider à choisir mon produit et finaliser mon achat ?")}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 bg-primary px-5 py-4 text-sm font-bold text-primary-foreground"
            >
              <WhatsAppIcon className="size-5" /> Acheter maintenant
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function MobileLink({ to, label, accent = false }: { to: "/" | "/tapis" | "/arrivages" | "/pressing" | "/contact"; label: string; accent?: boolean }) {
  return (
    <Link to={to} className={cn("border-b border-border py-5 font-display text-2xl", accent && "text-primary")}>
      {label}
    </Link>
  );
}
