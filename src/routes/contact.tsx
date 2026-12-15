import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { BOUTIQUE_ADDRESS, WHATSAPP_DISPLAY } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { createContactWhatsAppUrl, createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Contact & adresse | Touré Kawoura Parakou", "Contactez Touré Kawoura à Petit Père, von du Collège Roger Lafia à Parakou. Commandes, collections et pressing sur WhatsApp au +229 95 55 37 63.") }),
  component: ContactPage,
});

function ContactPage() {
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = createContactWhatsAppUrl({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Votre message est prêt à être envoyé dans WhatsApp.");
  };

  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="container-luxe py-20 md:py-28">
          <p className="eyebrow text-primary">Contact · Parakou</p>
          <h1 className="mt-5 max-w-5xl font-display text-7xl leading-[0.86] md:text-9xl">Parlons de<br /><span className="italic text-primary">votre style.</span></h1>
          <p className="mt-7 max-w-lg text-sm leading-7 text-muted-foreground">Une question sur une pièce, une taille, un tapis ou le pressing ? Écrivez-nous, la boutique vous répond sur WhatsApp.</p>
        </div>
      </section>

      <section className="container-luxe grid gap-12 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:py-24">
        <div>
          <div className="bg-secondary p-7 text-secondary-foreground md:p-9">
            <p className="eyebrow text-primary">La boutique</p>
            <h2 className="mt-4 font-display text-4xl">Touré Kawoura</h2>
            <div className="mt-8 space-y-6 border-t border-secondary-foreground/15 pt-7">
              <div className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-primary" /><div><p className="text-xs font-bold">Notre adresse</p><p className="mt-1 text-sm leading-6 text-secondary-foreground/65">{BOUTIQUE_ADDRESS}</p></div></div>
              <div className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-primary" /><div><p className="text-xs font-bold">Téléphone & WhatsApp</p><a href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite avoir plus d’informations.")} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-2 text-sm text-secondary-foreground/65 hover:text-primary">{WHATSAPP_DISPLAY}<ArrowUpRight className="size-3.5" /></a></div></div>
            </div>
            <p className="mt-8 border-t border-secondary-foreground/15 pt-6 text-xs leading-5 text-secondary-foreground/55">Pour connaître les disponibilités de la boutique et du pressing, envoyez-nous un message avant votre déplacement.</p>
          </div>
        </div>

        <form onSubmit={submitContact} className="grid content-start gap-5 md:grid-cols-2">
          <div className="md:col-span-2"><p className="eyebrow text-primary">Votre message</p><h2 className="mt-3 font-display text-4xl">Comment pouvons-nous vous aider ?</h2></div>
          <label className="text-xs font-semibold">Nom complet<input name="name" required autoComplete="name" className="field-luxe mt-2" placeholder="Votre nom" /></label>
          <label className="text-xs font-semibold">Téléphone<input name="phone" required type="tel" autoComplete="tel" className="field-luxe mt-2" placeholder="Votre numéro" /></label>
          <label className="text-xs font-semibold md:col-span-2">Sujet
            <select name="subject" required defaultValue="" className="field-luxe mt-2"><option value="" disabled>Choisir un sujet</option><option>Commande d’un article</option><option>Disponibilité ou taille</option><option>Catalogue tapis</option><option>Service pressing</option><option>Autre demande</option></select>
          </label>
          <label className="text-xs font-semibold md:col-span-2">Message<textarea name="message" required rows={6} className="field-luxe mt-2 resize-none" placeholder="Décrivez votre demande…" /></label>
          <button type="submit" className="inline-flex h-13 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lift transition-all hover:-translate-y-0.5 hover:bg-primary/90 md:col-span-2"><WhatsAppIcon className="size-5" /> Envoyer sur WhatsApp</button>
        </form>
      </section>
    </>
  );
}
