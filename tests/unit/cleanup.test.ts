import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sources(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? sources(p) : /\.(tsx?|css)$/.test(p) ? [p] : [];
  });
}

describe("MUI, Emotion and Roboto are gone", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });

  it("no @mui or @emotion dependency", () => {
    expect(deps.filter((d) => d.startsWith("@mui/") || d.startsWith("@emotion/"))).toEqual([]);
  });
  it("Roboto font file is removed", () => {
    expect(existsSync("public/fonts/Roboto-Medium.ttf")).toBe(false);
  });
  it("no source imports MUI or Emotion", () => {
    const bad = ["app", "components", "content", "i18n"]
      .flatMap(sources)
      .filter((f) => /@mui|@emotion/.test(readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
  it("the icons are own SVG components", () => {
    expect(existsSync("components/icons.tsx")).toBe(true);
    const src = readFileSync("components/icons.tsx", "utf8");
    for (const n of ["LinkedInIcon", "GitHubIcon", "DownloadIcon", "ExternalLinkIcon"]) {
      expect(src, n).toContain(`export function ${n}`);
    }
  });
});
