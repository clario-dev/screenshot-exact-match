import { staticAssets } from "@/data/static-assets";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";

import { BOUTIQUE_ADDRESS, WHATSAPP_DISPLAY } from "@/data/catalog";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { Wordmark } from "./wordmark";
import "./motion-footer.css";

const logoAsset = staticAssets["toure-kawoura-logo.png"];


const HEIGHT_VARIABLE = "--cinematic-footer-height";

export function CinematicFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 929px)");

    const sync = () => {
      const height = desktop.matches ? footer.offsetHeight : 0;
      document.documentElement.style.setProperty(HEIGHT_VARIABLE, `${height}px`);
      const content = contentRef.current;
      if (!content || reducedMotion || !desktop.matches || height === 0) return;

      const revealStart = document.documentElement.scrollHeight - height - window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.scrollY - revealStart) / height));
      content.style.setProperty("--footer-content-offset", `${(1 - progress) * 40}px`);
      content.style.setProperty("--footer-content-opacity", `${0.55 + 0.45 * progress}`);
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(footer);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    desktop.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      desktop.removeEventListener("change", sync);
      document.documentElement.style.removeProperty(HEIGHT_VARIABLE);
    };
  }, []);

  return (
    <footer ref={footerRef} className="footer-root">
      <div className="footer-new">
        <div ref={contentRef} className="footer-content">
          <div className="footer-left">
            <Link to="/" className="footer-brand" aria-label="Touré Kawoura, accueil">
              <img src={logoAsset.url} className="footer-logo" alt="Touré Kawoura" />
            </Link>
            <a
              className="footer-cta-link"
              href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite acheter un article de votre boutique. Pouvez-vous m’aider à choisir mon produit et finaliser mon achat ?")}
              target="_blank"
              rel="noreferrer"
            >
              Acheter maintenant <ArrowUpRight aria-hidden="true" />
            </a>
            <p className="footer-copyright">© TOURÉ KAWOURA 2026</p>
          </div>

          <nav className="footer-columns" aria-label="Pied de page">
            <div className="footer-column">
              <h3>La boutique</h3>
              <Link className="footer-link" to="/collections/$gender/$category" params={{ gender: "hommes", category: "jilbab" }}>Vêtements Hommes</Link>
              <Link className="footer-link" to="/collections/$gender/$category" params={{ gender: "femmes", category: "jilbab" }}>Vêtements Femmes</Link>
              <Link className="footer-link" to="/tapis">Tapis</Link>
              <Link className="footer-link" to="/arrivages">Nos arrivages</Link>
            </div>
            <div className="footer-column">
              <h3>Nos services</h3>
              <Link className="footer-link" to="/pressing">Pressing</Link>
              <Link className="footer-link" to="/collections/$gender/$category" params={{ gender: "hommes", category: "chaussures" }}>Chaussures</Link>
              <Link className="footer-link" to="/collections/$gender/$category" params={{ gender: "hommes", category: "montres" }}>Montres & accessoires</Link>
              <Link className="footer-link" to="/contact">Nous contacter</Link>
            </div>
            <div className="footer-column">
              <h3>Nous trouver</h3>
              <Link className="footer-link" to="/contact"><MapPin aria-hidden="true" /> Petit Père, Parakou</Link>
              <a className="footer-link" href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations.")} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-4" /> {WHATSAPP_DISPLAY}
              </a>
              <span className="footer-link">{BOUTIQUE_ADDRESS}</span>
              <span className="footer-link">Parakou · Bénin</span>
            </div>
          </nav>
        </div>
        <Wordmark />
      </div>
    </footer>
  );
}
