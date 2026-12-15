import { createFileRoute } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { products, rugsPhoto } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const Route = createFileRoute("/tapis")({
  head: () => ({ meta: pageMeta("Tapis | Touré Kawoura Parakou", "Explorez le catalogue de tapis Touré Kawoura à Parakou. Découvrez les modèles disponibles et demandez leur prix sur WhatsApp.") }),
  component: RugsPage,
});

function RugsPage() {
  const rugs = products.filter((product) => product.category === "tapis");
  return (
    <>
      <section className="bg-secondary text-secondary-foreground">
        <div className="container-luxe grid min-h-[600px] items-center gap-10 py-14 lg:grid-cols-2">
          <div className="animate-reveal lg:pr-10">
            <p className="eyebrow text-primary">La maison · Catalogue tapis</p>
            <h1 className="mt-5 font-display text-7xl leading-[0.86] md:text-9xl">L’art<br /><span className="italic text-primary">du sol.</span></h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-secondary-foreground/65">Des motifs et des textures qui donnent du caractère à votre intérieur. Demandez les dimensions et les prix directement à la boutique.</p>
            <a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite découvrir vos tapis disponibles, leurs dimensions et leurs prix.")} target="_blank" rel="noreferrer" className={`${buttonVariants({ size: "lg" })} mt-8`}><WhatsAppIcon className="size-5" /> Demander le catalogue</a>
          </div>
          <div className="relative h-[460px] overflow-hidden md:h-[540px]">
            <img src={rugsPhoto} alt="Tapis aux motifs délicats" className="size-full animate-fade object-cover" />
            <div className="absolute inset-4 border border-primary/45" />
          </div>
        </div>
      </section>
      <section className="container-luxe py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">Modèles disponibles</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl">Un intérieur à votre image.</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">Les dimensions, coloris et tarifs sont confirmés par la boutique avant votre commande.</p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rugs.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </>
  );
}
