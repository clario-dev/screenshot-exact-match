import { staticAssets } from "@/data/static-assets";
import { describe, expect, it } from "vitest";
import { getCollection, getCollectionProducts } from "@/data/catalog";
import { createShoeWhatsAppUrl } from "@/lib/whatsapp";

const stripedHat = staticAssets["chapeau-brode-rayures.jpg"];


describe("sélection fournie par la boutique", () => {
  it("présente les quatre chaussures et les trois chapeaux conservés", () => {
    const shoes = getCollectionProducts("hommes", "chaussures");
    const hats = getCollectionProducts("hommes", "chapeaux");
    expect(shoes).toHaveLength(4);
    expect(hats.map((item) => item.name)).toEqual(["Chapeau brodé à losanges", "Chapeau brodé à étoiles", "Chapeau brodé à rayures"]);
    expect(new Set([...shoes, ...hats].map((item) => item.image)).size).toBe(7);
    expect(hats.every((item) => item.name.startsWith("Chapeau brodé"))).toBe(true);
  });
  it("utilise le chapeau à rayures en couverture de la collection", () => {
    expect(getCollection("hommes", "chapeaux")?.image).toBe(stripedHat.url);
  });
  it("affiche la marque Skechers et facture chaque chaussure à 15 000 FCFA", () => {
    for (const shoe of getCollectionProducts("hommes", "chaussures")) {
      expect(shoe.name).toContain("Skechers");
      expect(shoe.price).toBe(15000);
    }
  });
  it("envoie le modèle choisi et la pointure demandée sans inventer de disponibilité", () => {
    const url = new URL(createShoeWhatsAppUrl("Skechers GO WALK · Bleu", " 42 "));
    expect(url.pathname).toBe("/22995553763");
    expect(url.searchParams.get("text")).toContain("Skechers GO WALK · Bleu");
    expect(url.searchParams.get("text")).toContain("Pointure souhaitée : 42");
    expect(url.searchParams.get("text")?.replace(/\s/g, "")).toContain("15000FCFA");
    expect(url.searchParams.get("text")).toContain("confirmer la disponibilité");
  });
  it("permet de demander un modèle sans pointure", () => {
    const text = new URL(createShoeWhatsAppUrl("Chaussure de marche noire", " ")).searchParams.get("text");
    expect(text).toContain("Chaussure de marche noire");
    expect(text).not.toContain("Pointure souhaitée");
  });
});
