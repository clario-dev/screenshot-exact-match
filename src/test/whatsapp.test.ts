import { describe, expect, it } from "vitest";

import { createPressingWhatsAppUrl, createProductWhatsAppUrl } from "@/lib/whatsapp";

describe("Commandes WhatsApp", () => {
  it("envoie chaque commande au numéro de la boutique avec l’article demandé", () => {
    const url = createProductWhatsAppUrl("Jilbab Sapphire", "Jilbab homme");

    expect(url).toMatch(/^https:\/\/wa\.me\/22995553763\?text=/);
    expect(decodeURIComponent(url)).toContain("Jilbab Sapphire");
    expect(decodeURIComponent(url)).toContain("Jilbab homme");
  });

  it("transmet les coordonnées, la ville, le linge, la quantité et le service de pressing", () => {
    const url = createPressingWhatsAppUrl({
      name: "Amina",
      phone: "01000000",
      city: "Parakou",
      clothing: "Deux jilbabs",
      quantity: "2",
      service: "Repassage",
    });
    const message = decodeURIComponent(url);

    expect(message).toContain("Amina");
    expect(message).toContain("Parakou");
    expect(message).toContain("Deux jilbabs");
    expect(message).toContain("Quantité : 2");
    expect(message).toContain("Service souhaité : Repassage");
  });
});
