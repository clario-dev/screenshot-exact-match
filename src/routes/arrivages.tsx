import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { products } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const Route = createFileRoute("/arrivages")({
  head: () => ({ meta: pageMeta("Nos arrivages | Touré Kawoura", "Découvrez les dernières nouveautés Touré Kawoura : vêtements, accessoires et tapis sélectionnés par la boutique à Parakou.") }),
  component: NewArrivalsPage,
});

function NewArrivalsPage() {
  const arrivals = products.filter((product) => product.isNew);
  return (
    <>
      <section className="relative overflow-hidden bg-secondary py-24 text-secondary-foreground md:py-32">
        <Sparkles className="absolute -right-8 -top-10 size-64 text-primary/10" strokeWidth={0.5} />
        <div className="container-luxe relative">
          <p className="eyebrow text-primary">Nos arrivages · La sélection du moment</p>
          <h1 className="mt-6 max-w-5xl font-display text-6xl leading-[0.88] md:text-9xl">Nos dernières<br /><span className="italic text-primary">nouveautés.</span></h1>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-sm leading-7 text-secondary-foreground/65">Découvrez en priorité les pièces récemment mises en avant par la boutique. Chaque commande se confirme simplement sur WhatsApp.</p>
            <a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite connaître vos dernières nouveautés disponibles.")} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg" })}><WhatsAppIcon className="size-5" /> Demander les disponibilités</a>
          </div>
        </div>
      </section>
      <section className="container-luxe py-20 md:py-24">
        <div className="flex items-end justify-between border-b border-border pb-6">
          <h2 className="font-display text-4xl">À découvrir maintenant</h2>
          <span className="text-xs text-muted-foreground">{arrivals.length} nouveautés</span>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {arrivals.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </>
  );
}
