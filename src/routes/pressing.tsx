import { createFileRoute } from "@tanstack/react-router";
import { Check, Droplets, MapPin, Shirt, Sparkles } from "lucide-react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { buttonVariants } from "@/components/ui/button";
import { BOUTIQUE_ADDRESS, pressingPhoto, pressingServices, WHATSAPP_DISPLAY } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { createPressingWhatsAppUrl, createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const Route = createFileRoute("/pressing")({
  head: () => ({ meta: pageMeta("Pressing à Parakou | Touré Kawoura", "Lavage, repassage, entretien des jilbabs, vêtements délicats et linge de maison à Parakou. Envoyez votre demande de pressing sur WhatsApp.") }),
  component: PressingPage,
});

function PressingPage() {
  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = createPressingWhatsAppUrl({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      city: String(data.get("city") ?? ""),
      clothing: String(data.get("clothing") ?? ""),
      quantity: String(data.get("quantity") ?? ""),
      service: String(data.get("service") ?? ""),
    });
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Votre demande est prête à être envoyée dans WhatsApp.");
  };

  return (
    <>
      <section className="bg-secondary text-secondary-foreground">
        <div className="container-luxe grid min-h-[650px] items-stretch lg:grid-cols-2">
          <div className="flex flex-col justify-center py-16 lg:pr-16 lg:py-24">
            <p className="eyebrow text-primary">Touré Kawoura · Service pressing</p>
            <h1 className="mt-6 font-display text-7xl leading-[0.86] md:text-9xl">Le soin<br /><span className="italic text-primary">fait l’allure.</span></h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-secondary-foreground/65">Confiez-nous vos vêtements et votre linge. Une prestation attentive, de la réception à la finition, pour vous rendre des pièces prêtes à porter.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#demande" className={buttonVariants({ size: "lg" })}>Faire une demande</a>
              <a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite un renseignement sur votre service de pressing.")} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "lightOutline", size: "lg" })}><WhatsAppIcon className="size-5" /> {WHATSAPP_DISPLAY}</a>
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-full">
            <img src={pressingPhoto} alt="Linge entretenu et plié avec soin" className="absolute inset-0 size-full animate-fade object-cover" />
            <div className="absolute inset-0 bg-secondary/15" />
          </div>
        </div>
      </section>

      <section className="container-luxe py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow text-primary">Nos prestations</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-6xl">Un soin adapté à chaque pièce.</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">Décrivez vos articles dans le formulaire : la boutique confirme avec vous la prestation et les modalités.</p>
          </div>
          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {pressingServices.map((service, index) => (
              <div key={service} className="flex min-h-32 flex-col justify-between bg-card p-5">
                <span className="eyebrow text-primary">0{index + 1}</span>
                <div className="mt-6 flex items-end justify-between gap-3">
                  <h3 className="font-display text-2xl leading-tight">{service}</h3>
                  <Check className="size-5 shrink-0 text-primary" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-luxe grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
          <div>
            <p className="eyebrow text-primary">Votre demande</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.95]">Parlez-nous de votre linge.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">Remplissez les informations ci-dessous. Votre demande sera préremplie dans WhatsApp pour être transmise à la boutique.</p>
            <div className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
              <p className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" /><span>{BOUTIQUE_ADDRESS}</span></p>
              <p className="flex gap-3"><WhatsAppIcon className="size-5 shrink-0" /><span>{WHATSAPP_DISPLAY}</span></p>
            </div>
            <div className="mt-8 flex gap-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><Droplets className="size-4 text-primary" /> Lavage</span>
              <span className="flex items-center gap-2"><Shirt className="size-4 text-primary" /> Repassage</span>
              <span className="flex items-center gap-2"><Sparkles className="size-4 text-primary" /> Finition</span>
            </div>
          </div>

          <form onSubmit={submitRequest} className="grid gap-5 bg-background p-6 shadow-elegant md:grid-cols-2 md:p-8">
            <label className="text-xs font-semibold">Nom complet
              <input name="name" required autoComplete="name" className="field-luxe mt-2" placeholder="Votre nom" />
            </label>
            <label className="text-xs font-semibold">Téléphone
              <input name="phone" required type="tel" autoComplete="tel" className="field-luxe mt-2" placeholder="Votre numéro" />
            </label>
            <label className="text-xs font-semibold">Ville
              <input name="city" required autoComplete="address-level2" className="field-luxe mt-2" placeholder="Parakou" />
            </label>
            <label className="text-xs font-semibold">Quantité
              <input name="quantity" required type="number" min="1" step="1" defaultValue="1" className="field-luxe mt-2" />
            </label>
            <label className="text-xs font-semibold md:col-span-2">Type de vêtements ou de linge
              <input name="clothing" required className="field-luxe mt-2" placeholder="Ex. jilbabs, costumes, draps…" />
            </label>
            <label className="text-xs font-semibold md:col-span-2">Service souhaité
              <select name="service" required defaultValue="" className="field-luxe mt-2">
                <option value="" disabled>Choisir une prestation</option>
                {pressingServices.map((service) => <option key={service} value={service}>{service}</option>)}
              </select>
            </label>
            <div className="md:col-span-2">
              <button type="submit" className={`${buttonVariants({ size: "lg" })} w-full`}><WhatsAppIcon className="size-5" /> Envoyer ma demande sur WhatsApp</button>
              <p className="mt-3 text-center text-[10px] leading-4 text-muted-foreground">Aucun paiement en ligne. La boutique confirme votre demande et les modalités avec vous.</p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
