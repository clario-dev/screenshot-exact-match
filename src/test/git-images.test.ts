import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { staticAssets } from "@/data/static-assets";

type Resource = { name: string; url: string; size: number; sha256: string; kind: string; pointer?: string };
const root = process.cwd();
const resources = JSON.parse(readFileSync(resolve(root, "public/static-resources.json"), "utf8")) as Resource[];
function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}
const sourceFiles = files(resolve(root, "src")).filter((path) => /\.(tsx?|css)$/.test(path));

describe("ressources originales locales, actuelles et futures", () => {
  it.each(resources)("conserve les octets originaux de $name", (resource) => {
    expect(resource.url.startsWith("/")).toBe(true);
    const path = resolve(root, "public", resource.url.slice(1));
    const bytes = readFileSync(path);
    expect(statSync(path).size).toBe(resource.size);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(resource.sha256);
    if (resource.pointer) {
      const pointer = JSON.parse(readFileSync(resolve(root, "src/assets", resource.pointer), "utf8")) as { size: number };
      expect(bytes.length).toBe(pointer.size);
    }
  });
  it("enregistre chaque nouvelle image, vidéo ou police locale dans l’inventaire", () => {
    const media = files(resolve(root, "public")).filter((path) => /\.(png|jpe?g|webp|gif|avif|svg|ico|bmp|mp4|webm|woff2?|ttf|otf)$/i.test(path));
    expect(media.length).toBeGreaterThan(0);
    for (const path of media) expect(resources.some((item) => resolve(root, "public", item.url.slice(1)) === path), path).toBe(true);
    expect(new Set(resources.map((item) => item.url)).size).toBe(resources.length);
  });
  it("relie toutes les références média aux fichiers inventoriés", () => {
    for (const asset of Object.values(staticAssets)) expect(resources.some((item) => item.url === asset.url), asset.url).toBe(true);
    for (const path of sourceFiles) {
      const source = readFileSync(path, "utf8");
      expect(source, path).not.toMatch(/from\s+["'][^"']*\.asset\.json["']/);
      expect(source, path).not.toMatch(/\/__l5e\/assets|https?:\/\/[^\s"'<>)]*\.(?:png|jpe?g|webp|gif|avif|woff2?|ttf|mp4|webm)(?:[?"'\s)]|$)|fonts\.(?:googleapis|gstatic)\.com/);
      for (const match of source.matchAll(/["'`](\/(?:images|videos|fonts)\/[^"'`]+)["'`]/g)) {
        const url = match[1];
        if (url) expect(statSync(resolve(root, "public", url.slice(1))).isFile(), `${path}: ${url}`).toBe(true);
      }
    }
  });
  it("ne masque aucune ressource dans les exclusions Git", () => {
    const paths = resources.map((item) => `public${item.url}`);
    try {
      const ignored = execFileSync("git", ["check-ignore", "--no-index", ...paths], { cwd: root, encoding: "utf8" });
      expect(ignored.trim()).toBe("");
    } catch (error) {
      // Git returns 1 when none of the supplied paths is ignored.
      expect((error as { status?: number }).status).toBe(1);
    }
  });
  it("conserve des polices locales et leurs licences", () => {
    const css = readFileSync(resolve(root, "public/fonts/fonts.css"), "utf8");
    expect(css).not.toMatch(/https?:\/\//);
    for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
      const url = match[1];
      if (url) expect(resources.some((item) => item.url === url), url).toBe(true);
    }
    for (const name of ["Cormorant-Garamond-LICENSE.txt", "Manrope-LICENSE.txt"]) {
      expect(readFileSync(resolve(root, "public/fonts", name), "utf8")).toContain("SIL OPEN FONT LICENSE");
    }
  });
});
