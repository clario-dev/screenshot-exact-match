import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/data/catalog";
import { createProductWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const collectionNames: Record<string, string> = {
  jilbab: "Jilbab",
  chaussures: "Chaussures",
  chapeaux: "Chapeaux",
  montres: "Montres",
  hijab: "Hijab",
  tapis: "Tapis",
};

export function ProductCard({ product }: { product: Product }) {
  const collectionName = collectionNames[product.category] ?? product.category;
  const image = (
    <>
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className={`absolute inset-0 size-full ${product.imageFit === "contain" ? "bg-card object-contain p-4" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.035]`}
      />
      {product.isNew && <span className="absolute left-3 top-3 bg-primary px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-primary-foreground uppercase">Nouveauté</span>}
      <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center bg-background/90 opacity-0 transition-opacity group-hover:opacity-100">
        <ArrowUpRight className="size-4" />
      </span>
    </>
  );

  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {product.category === "tapis" ? (
          <Link to="/tapis" aria-label={`Voir ${product.name}`}>{image}</Link>
        ) : (
          <Link to="/collections/$gender/$category" params={{ gender: product.gender, category: product.category }} aria-label={`Voir ${product.name}`}>{image}</Link>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="eyebrow text-muted-foreground">{collectionName}</p>
        <h3 className="mt-1.5 font-display text-2xl leading-tight">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">{product.description}</p>
        <p className="mt-3 text-xs font-semibold">{product.price ? `${product.price.toLocaleString("fr-FR")} FCFA` : "Prix sur demande"}</p>
        <a
          href={createProductWhatsAppUrl(product.name, collectionName)}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center justify-between border-t border-border pt-3 text-xs font-bold transition-colors hover:text-primary"
        >
          Commander sur WhatsApp <WhatsAppIcon className="size-4" />
        </a>
      </div>
    </article>
  );
}
