import { describe, expect, it } from "vitest";

import { getCollection } from "@/data/catalog";
import { videoCategories, videoGalleryCards } from "@/data/video-gallery";

describe("galerie vidéo Touré Kawoura", () => {
  it("propose douze médias distincts avec une image d’attente", () => {
    expect(videoGalleryCards).toHaveLength(12);
    expect(new Set(videoGalleryCards.map((card) => card.src)).size).toBe(12);
    for (const card of videoGalleryCards) {
      if (card.staticImage) expect(card.src).toBe(card.poster);
      else expect(card.src).toMatch(/^\/__l5e\/assets-v1\/.+\.mp4$/);
      expect(card.poster).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });

  it("donne des résultats dans chacun des cinq univers filtrables", () => {
    for (const category of videoCategories.filter((name) => name !== "Tous")) {
      expect(videoGalleryCards.filter((card) => card.category === category).length, category).toBeGreaterThan(0);
    }
  });

  it("mène chaque carte vers une rubrique existante", () => {
    for (const card of videoGalleryCards) {
      if (card.href.startsWith("/collections/")) {
        const [, , gender, category] = card.href.split("/");
        expect(gender && category ? getCollection(gender, category) : undefined, card.href).toBeDefined();
      } else {
        expect(["/tapis", "/pressing"]).toContain(card.href);
      }
    }
  });
});
