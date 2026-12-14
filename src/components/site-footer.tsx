import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import logoAsset from "@/assets/toure-kawoura-logo.png.asset.json";
import { BOUTIQUE_ADDRESS, WHATSAPP_DISPLAY } from "@/data/catalog";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-luxe grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:py-20">
        <div>
          <div className="inline-flex bg-card p-3">
            <img src={logoAsset.url} alt="Touré Kawoura" className="h-10 w-auto" />
          </div>
          <p className="mt-5 max-w-sm font-display text-3xl leading-tight">L’élégance se reconnaît à l’allure, au choix et au soin.</p>
        </div>
        <div>
          <p className="eyebrow mb-5 text-primary">La boutique</p>
          <div className="flex flex-col items-start gap-3 text-sm text-secondary-foreground/75">
            <Link to="/collections/$gender/$category" params={{ gender: "hommes", category: "jilbab" }} className="hover:text-primary">Vêtements Hommes</Link>
            <Link to="/collections/$gender/$category" params={{ gender: "femmes", category: "jilbab" }} className="hover:text-primary">Vêtements Femmes</Link>
            <Link to="/tapis" className="hover:text-primary">Tapis</Link>
            <Link to="/arrivages" className="hover:text-primary">Nos arrivages</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-5 text-primary">Nos services</p>
          <div className="flex flex-col items-start gap-3 text-sm text-secondary-foreground/75">
            <Link to="/pressing" className="hover:text-primary">Pressing</Link>
            <Link to="/contact" className="hover:text-primary">Nous contacter</Link>
            <a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite passer une commande.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-primary">
              Commander <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-5 text-primary">Nous trouver</p>
          <p className="flex gap-2 text-sm leading-6 text-secondary-foreground/75"><MapPin className="mt-1 size-4 shrink-0 text-primary" />{BOUTIQUE_ADDRESS}</p>
          <a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations.")} target="_blank" rel="noreferrer" className="mt-4 flex gap-2 text-sm text-secondary-foreground/75 hover:text-primary">
            <MessageCircle className="size-4 shrink-0 text-primary" />{WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/15">
        <div className="container-luxe flex flex-col gap-2 py-5 text-[10px] tracking-widest text-secondary-foreground/50 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Touré Kawoura. Tous droits réservés.</p>
          <p>Parakou · Bénin</p>
        </div>
      </div>
    </footer>
  );
}
