import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const FILES = [
  "app/fonts/chakra-petch-latin-600.woff2",
  "app/fonts/figtree-latin-400.woff2",
  "app/fonts/figtree-latin-600.woff2",
];

describe("fonts live in the repository (no request to Google at build time)", () => {
  it("the layout uses next/font/local, never next/font/google", () => {
    const layout = readFileSync("app/[locale]/layout.tsx", "utf8");
    expect(layout).toMatch(/from "next\/font\/local"/);
    expect(layout).not.toMatch(/next\/font\/google/);
    for (const f of FILES) expect(layout, f).toContain(f.replace("app/", "../"));
  });

  it.each(FILES)("%s is a woff2 file", (file) => {
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file).subarray(0, 4).toString("ascii")).toBe("wOF2");
  });

  it.each(["chakra-petch", "figtree"])("%s ships its OFL license", (name) => {
    const license = `app/fonts/OFL-${name}.txt`;
    expect(existsSync(license)).toBe(true);
    const text = readFileSync(license, "utf8");
    expect(text).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(text).toMatch(/Copyright \d{4}/);
  });
});
