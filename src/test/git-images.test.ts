import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const assets = resolve(process.cwd(), "src/assets");
const images = readdirSync(assets).filter((name) => /\.(png|jpe?g|webp|gif|avif|svg|ico)\.asset\.json$/i.test(name));
describe("images actuelles et futures consultables dans GitHub", () => {
  it.each(images)("conserve une vraie copie de %s", (name) => {
    const pointer = JSON.parse(readFileSync(resolve(assets, name), "utf8")) as { size: number };
    const copy = resolve(process.cwd(), "docs/images", name.replace(/\.asset\.json$/, ""));
    expect(statSync(copy).size).toBe(pointer.size);
  });
});
