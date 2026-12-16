import { describe, expect, it } from "vitest";
import { getCollectionProducts } from "@/data/catalog";
import { createShoeWhatsAppUrl } from "@/lib/whatsapp";

describe("sélection fournie par la boutique", () => {
  it("présente les quatre chaussures et les cinq chapeaux brodés", () => {
    const shoes = getCollectionProducts("hommes", "chaussures");
    const hats = getCollectionProducts("hommes", "chapeaux");
    expect(shoes).toHaveLength(4);
    expect(hats).toHaveLength(5);
    expect(new Set([...shoes, ...hats].map((item) => item.image)).size).toBe(9);
    expect(hats.every((item) => item.name.startsWith("Chapeau brodé"))).toBe(true);
  });
  it("envoie le modèle choisi et la pointure demandée sans inventer de disponibilité", () => {
    const url = new URL(createShoeWhatsAppUrl("Chaussure de marche bleue", " 42 "));
    expect(url.pathname).toBe("/22995553763");
    expect(url.searchParams.get("text")).toContain("Chaussure de marche bleue");
    expect(url.searchParams.get("text")).toContain("Pointure souhaitée : 42");
    expect(url.searchParams.get("text")).toContain("confirmer le prix et la disponibilité");
  });
  it("permet de demander un modèle sans pointure", () => {
    const text = new URL(createShoeWhatsAppUrl("Chaussure de marche noire", " ")).searchParams.get("text");
    expect(text).toContain("Chaussure de marche noire");
    expect(text).not.toContain("Pointure souhaitée");
  });
});