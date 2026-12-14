import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, MapPin, MessageCircle, Shirt, Sparkles } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { abayaPhoto, blueJilbabPhoto, collections, pressingPhoto, products, WHATSAPP_DISPLAY } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Touré Kawoura | Mode, Tapis & Pressing à Parakou",
      "Découvrez les vêtements hommes et femmes, tapis et nouveautés Touré Kawoura à Parakou. Commandez sur WhatsApp et confiez votre linge à notre pressing.",
    ),
  }),
  component: Index,
});

function Index() {
  const newProducts = products.filter((product) => product.isNew).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <div className="container-luxe grid min-h-[720px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="relative z-10 flex flex-col justify-center py-20 lg:py-24">
            <div className="absolute -left-24 top-16 size-64 animate-drift rounded-full border border-primary/15" />
            <p className="eyebrow animate-reveal text-primary">Touré Kawoura · Parakou</p>
            <h1 className="mt-6 animate-reveal font-display text-[4.3rem] leading-[0.84] font-medium tracking-[-0.045em] [animation-delay:100ms] sm:text-8xl lg:text-[7.4rem]">
              L’élégance<br />
              <span className="italic text-primary">en héritage.</span>
            </h1>
            <p className="mt-8 max-w-md animate-reveal text-sm leading-7 text-secondary-foreground/65 [animation-delay:200ms]">
              Des pièces choisies pour leur allure, un accueil attentif et le soin de vos vêtements. Votre style commence ici.
            </p>
            <div className="mt-9 flex animate-reveal flex-wrap gap-3 [animation-delay:300ms]">
              <Link to="/collections/$gender/$category" params={{ gender: "hommes", category: "jilbab" }} className={buttonVariants({ size: "lg" })}>
                Découvrir la boutique <ArrowRight />
              </Link>
              <Link to="/arrivages" className={buttonVariants({ variant: "lightOutline", size: "lg" })}>Nos arrivages</Link>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-secondary-foreground/15 pt-6 text-[10px] font-semibold tracking-[0.18em] text-secondary-foreground/55 uppercase">
              <span>Vêtements</span><span>Tapis</span><span>Pressing</span>
            </div>
          </div>

          <div className="relative min-h-[520px] lg:min-h-full">
            <div className="absolute inset-0 left-8 overflow-hidden lg:left-0">
              <img src={blueJilbabPhoto} alt="Jilbab homme bleu nuit Touré Kawoura" className="size-full animate-fade object-cover object-top" />
              <div className="absolute inset-0 bg-secondary/10" />
            </div>
            <div className="absolute -bottom-1 left-0 hidden w-[42%] animate-reveal border-[8px] border-secondary bg-secondary shadow-elegant md:block [animation-delay:400ms]">
              <img src={abayaPhoto} alt="Abaya noire Touré Kawoura" className="aspect-[3/4] w-full object-cover" />
              <p className="bg-secondary py-3 text-center text-[9px] font-semibold tracking-[0.18em] text-primary uppercase">Collection femme</p>
            </div>
            <p className="absolute right-4 top-8 hidden text-[9px] font-semibold tracking-[0.25em] text-secondary uppercase [writing-mode:vertical-rl] lg:block">La sélection Touré Kawoura</p>
          </div>
        </div>
      </section>

      <section className="container-luxe py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div>
            <p className="eyebrow text-primary">Nos univers</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-6xl">Une allure pour chaque moment.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground md:justify-self-end">Du jilbab au moindre accessoire, explorez une sélection pensée pour composer une garde-robe élégante et personnelle.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {collections.filter((collection) => collection.category === "jilbab" || collection.category === "montres" || collection.category === "hijab").map((collection, index) => (
            <Link
              key={collection.id}
              to="/collections/$gender/$category"
              params={{ gender: collection.gender, category: collection.category }}
              className="group relative aspect-[3/4] overflow-hidden bg-muted"
            >
              <img src={collection.image} alt={collection.name} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-secondary-foreground">
                <p className="eyebrow text-primary">0{index + 1}</p>
                <h3 className="mt-2 font-display text-3xl">{collection.name}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold">Explorer <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-luxe py-20 md:py-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-primary">Fraîchement sélectionné</p>
              <h2 className="mt-3 font-display text-5xl md:text-6xl">Nos dernières nouveautés</h2>
            </div>
            <Link to="/arrivages" className={buttonVariants({ variant: "outline" })}>Tout découvrir <ArrowRight /></Link>
          </div>
          <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {newProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="bg-secondary text-secondary-foreground">
        <div className="container-luxe grid items-stretch lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-[620px]">
            <img src={pressingPhoto} alt="Linge propre et soigneusement plié" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-secondary/20" />
            <div className="absolute bottom-6 left-6 flex size-24 items-center justify-center rounded-full border border-primary bg-secondary/85 text-center text-[9px] font-bold tracking-widest text-primary uppercase">Soin<br />expert</div>
          </div>
          <div className="flex flex-col justify-center py-16 lg:pl-20 lg:py-24">
            <p className="eyebrow text-primary">Touré Kawoura Pressing</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.95] md:text-7xl">Vos vêtements,<br /><span className="italic text-primary">entre bonnes mains.</span></h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-secondary-foreground/65">Lavage, repassage, entretien des jilbabs et du linge délicat : décrivez votre besoin et envoyez votre demande directement sur WhatsApp.</p>
            <div className="mt-8 grid max-w-lg grid-cols-2 gap-4 text-xs text-secondary-foreground/80">
              <span className="flex items-center gap-2"><Droplets className="size-4 text-primary" /> Lavage & entretien</span>
              <span className="flex items-center gap-2"><Shirt className="size-4 text-primary" /> Jilbabs & délicats</span>
              <span className="flex items-center gap-2"><Sparkles className="size-4 text-primary" /> Finition soignée</span>
              <span className="flex items-center gap-2"><MessageCircle className="size-4 text-primary" /> Demande simple</span>
            </div>
            <div className="mt-9"><Link to="/pressing" className={buttonVariants({ size: "lg" })}>Découvrir le pressing <ArrowRight /></Link></div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-20 text-center md:py-28">
        <MapPin className="mx-auto size-6 text-primary" />
        <p className="eyebrow mt-5 text-primary">Venez nous rencontrer</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[0.95] md:text-7xl">Votre prochaine pièce préférée vous attend à Parakou.</h2>
        <p className="mt-5 text-sm text-muted-foreground">Petit Père, von du Collège Roger Lafia · {WHATSAPP_DISPLAY}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className={buttonVariants({ variant: "dark", size: "lg" })}>Nous trouver</Link>
          <a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations sur votre boutique.")} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "lg" })}><MessageCircle /> Nous écrire</a>
        </div>
      </section>
    </>
  );
}
