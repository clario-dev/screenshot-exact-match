import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { getCollectionProducts } from "@/data/catalog";
import { createShoeWhatsAppUrl } from "@/lib/whatsapp";

const shoeModels = getCollectionProducts("hommes", "chaussures");
const colours = ["Noir", "Gris", "Marron", "Bleu"];

export default function SneakerProductHero({ collectionPage = false }: { collectionPage?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [size, setSize] = useState("");
  const shoe = shoeModels[selected];
  if (!shoe) return null;
  const Heading = collectionPage ? "h1" : "h2";

  return (
    <section aria-label="La sélection chaussures" className="border-y border-border bg-card">
      <div className="container-luxe grid gap-8 py-12 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="min-w-0">
          <div className="relative isolate flex aspect-[6/5] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">
            <span aria-hidden="true" className="absolute left-6 top-5 font-display text-6xl italic text-muted md:text-8xl">En mouvement.</span>
            <img key={shoe.id} src={shoe.image} alt={shoe.name} width={1000} height={1000} loading={collectionPage ? "eager" : "lazy"} fetchPriority={collectionPage ? "high" : "auto"} className={`relative size-full object-contain p-8 transition-transform duration-500 motion-reduce:transition-none md:p-14 ${zoomed ? "scale-150" : "scale-100"}`} />
            <div className="absolute bottom-5 left-5 rounded-full bg-background/95 px-4 py-2 text-[10px] font-semibold tracking-widest uppercase">Touré Kawoura · Homme</div>
            <button type="button" aria-label={zoomed ? "Réduire la photo" : "Agrandir la photo"} aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)} className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground focus-visible:outline-2 focus-visible:outline-ring">
              {zoomed ? <Minus className="size-4" /> : <Plus className="size-4" />}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 md:gap-3" aria-label="Photos des modèles">
            {shoeModels.map((model, index) => (
              <button key={model.id} type="button" aria-label={`Choisir le modèle ${colours[index]}`} aria-pressed={selected === index} onClick={() => { setSelected(index); setZoomed(false); }} className={`min-w-0 overflow-hidden rounded-xl border p-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-ring ${selected === index ? "border-primary bg-background" : "border-border bg-card"}`}>
                <img src={model.image} alt="" width={160} height={120} loading="lazy" className="aspect-[4/3] w-full object-contain" />
                <span className="mt-1 block text-xs font-semibold">{colours[index]}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-center">
          <p className="eyebrow text-primary">Le pas juste · La sélection homme</p>
          <Heading className="mt-4 font-display text-5xl leading-[0.98] md:text-7xl">Skechers<br /><span className="italic">GO WALK.</span></Heading>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">Quatre teintes, une ligne décontractée. Découvrez les chaussures de la boutique et choisissez le modèle qui accompagne votre quotidien.</p>
          <div className="mt-8 border-y border-border py-5" aria-live="polite" aria-atomic="true">
            <h3 className="font-display text-3xl">{shoe.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{shoe.description}</p>
            <p className="mt-3 text-sm font-semibold">{shoe.price?.toLocaleString("fr-FR")} FCFA</p>
          </div>
          <label className="mt-6 text-xs font-bold" htmlFor={collectionPage ? "shoe-size-collection" : "shoe-size-home"}>Votre pointure (facultatif)</label>
          <input id={collectionPage ? "shoe-size-collection" : "shoe-size-home"} value={size} onChange={(event) => setSize(event.target.value)} maxLength={20} placeholder="Indiquez votre pointure" className="field-luxe mt-2" />
          <p className="mt-3 text-xs leading-5 text-muted-foreground">Disponibilité et pointures à confirmer avec la boutique.</p>
          <a href={createShoeWhatsAppUrl(shoe.name, size)} target="_blank" rel="noreferrer" className={`${buttonVariants({ variant: "dark", size: "lg" })} mt-6 w-full`}><WhatsAppIcon className="size-5" /> Acheter</a>
          {collectionPage ? <a href="#modeles" className="mt-5 inline-flex items-center gap-2 text-xs font-bold">Voir tous les modèles <ArrowRight className="size-4" /></a> : <Link to="/collections/$gender/$category" params={{ gender: "hommes", category: "chaussures" }} className="mt-5 inline-flex items-center gap-2 text-xs font-bold">Explorer les chaussures homme <ArrowRight className="size-4" /></Link>}
        </div>
      </div>
    </section>
  );
}