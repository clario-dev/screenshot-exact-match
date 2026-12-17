import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import ClothingRailHero, { type RailGarment } from "@/components/clothing-rail-hero";
import { ProductCard } from "@/components/product-card";
import SneakerProductHero from "@/components/ui/sneaker-product-hero";
import { buttonVariants } from "@/components/ui/button";
import { getCollection, getCollectionProducts } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const Route = createFileRoute("/collections/$gender/$category")({
  beforeLoad: ({ params }) => {
    if (!getCollection(params.gender, params.category)) throw notFound();
  },
  head: ({ params }) => {
    const collection = getCollection(params.gender, params.category);
    return {
      meta: pageMeta(
        `${collection?.name ?? "Collection"} | Touré Kawoura`,
        collection?.description ?? "Découvrez les collections Touré Kawoura à Parakou et commandez sur WhatsApp.",
      ),
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { gender, category } = Route.useParams();
  const collection = getCollection(gender, category);
  const items = getCollectionProducts(gender, category);
  if (!collection) return null;

  const isMenJilbab = gender === "hommes" && category === "jilbab";
  const railItems: RailGarment[] = items.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    image: product.image,
    details: ["Coupe longue", "Finitions soignées"],
  }));

  return (
    <>
      {gender === "hommes" && category === "chaussures" ? <SneakerProductHero collectionPage /> : isMenJilbab ? (
        <ClothingRailHero
          items={railItems}
          eyebrow="Collection homme · Le portant"
          heading="Le jilbab, dans sa plus belle allure."
          caption="Faites glisser le portant ou utilisez les flèches pour découvrir chaque modèle, puis commandez celui qui vous ressemble."
          action={<a href="#modeles" className={buttonVariants({ size: "lg" })}>Voir tous les modèles <ArrowRight /></a>}
        />
      ) : (
        <section className="border-b border-border bg-card">
          <div className="container-luxe grid min-h-[540px] items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
            <div className="animate-reveal">
              <p className="eyebrow text-primary">Vêtements {gender} · Collection</p>
              <h1 className="mt-5 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">{collection.name}</h1>
              <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">{collection.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#modeles" className={buttonVariants({ size: "lg" })}>Voir la sélection <ArrowRight /></a>
                <a href={createWhatsAppUrl(`Bonjour Touré Kawoura, je souhaite découvrir votre collection ${collection.name}.`)} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "lg" })}><WhatsAppIcon className="size-5" /> Nous écrire</a>
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden bg-muted md:h-[500px]">
              <img src={collection.image} alt={collection.name} width={1000} height={1000} fetchPriority="high" className={`size-full animate-fade ${category === "chapeaux" ? "object-contain" : "object-cover"}`} />
              <span className="absolute bottom-0 left-0 bg-secondary px-5 py-4 text-[10px] font-semibold tracking-[0.2em] text-secondary-foreground uppercase">Touré Kawoura · Parakou</span>
            </div>
          </div>
        </section>
      )}

      <section id="modeles" className="container-luxe scroll-mt-32 py-20 md:py-24">
        <div className="flex flex-col gap-3 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-primary">La sélection</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Nos modèles</h2>
          </div>
          <p className="text-xs text-muted-foreground">{items.length} {items.length > 1 ? "modèles présentés" : "modèle présenté"} · {gender === "hommes" && category === "chaussures" ? "15 000 FCFA" : "Prix sur demande"}</p>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="bg-muted">
        <div className="container-luxe flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-primary">Besoin d’un conseil ?</p>
            <h2 className="mt-2 font-display text-3xl">Demandez la disponibilité et les tailles sur WhatsApp.</h2>
          </div>
          <a href={createWhatsAppUrl(`Bonjour Touré Kawoura, je souhaite un conseil sur votre collection ${collection.name}.`)} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "dark", size: "lg" })}><WhatsAppIcon className="size-5" /> Échanger avec la boutique</a>
        </div>
      </section>
      <div className="container-luxe py-8"><Link to="/arrivages" className="inline-flex items-center gap-2 text-xs font-bold hover:text-primary">Découvrir aussi nos arrivages <ArrowRight className="size-4" /></Link></div>
    </>
  );
}
