import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

type Theme = "day" | "night";
type Pair = { fg: string; bg: string; min: number; what: string };

/** Reads `--name: light-dark(#day, #night)` from app/globals.css. */
function token(name: string): Record<Theme, string> {
  const re = new RegExp(`--${name}:\\s*light-dark\\(\\s*(#[0-9a-fA-F]{6})\\s*,\\s*(#[0-9a-fA-F]{6})\\s*\\)`);
  const m = css.match(re);
  if (!m) throw new Error(`token --${name} (light-dark with two hex colors) not found in app/globals.css`);
  return { day: m[1].toUpperCase(), night: m[2].toUpperCase() };
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Tabela da seção 4 do plano.
const PLAN: Record<string, Record<Theme, string>> = {
  bg: { night: "#1D1440", day: "#F6F3FF" },
  surface: { night: "#2A1F5C", day: "#FFFFFF" },
  text: { night: "#F1ECFF", day: "#1D1440" },
  "text-muted": { night: "#B5A9DC", day: "#5A4D86" },
  action: { night: "#FFC93C", day: "#5B34C9" },
  "on-action": { night: "#1D1440", day: "#FFFFFF" },
  mark: { night: "#FF6B9A", day: "#B8225A" },
  "border-control": { night: "#8474BD", day: "#8474BD" },
};

const PAIRS: Pair[] = [];
for (const base of ["bg", "surface"]) {
  PAIRS.push(
    { fg: "text", bg: base, min: 4.5, what: "text" },
    { fg: "text-muted", bg: base, min: 4.5, what: "supporting text" },
    { fg: "action", bg: base, min: 4.5, what: "action color as text" },
    { fg: "mark", bg: base, min: 4.5, what: "mark as text" },
    { fg: "border-control", bg: base, min: 3, what: "control border" },
  );
}
PAIRS.push({ fg: "on-action", bg: "action", min: 4.5, what: "text on action" });

describe("color tokens in app/globals.css", () => {
  for (const [name, values] of Object.entries(PLAN)) {
    it(`--${name} matches the plan`, () => {
      expect(token(name)).toEqual({ day: values.day, night: values.night });
    });
  }

  for (const theme of ["night", "day"] as const) {
    for (const p of PAIRS) {
      it(`${theme}: ${p.fg} on ${p.bg} (${p.what}) >= ${p.min}`, () => {
        const ratio = contrast(token(p.fg)[theme], token(p.bg)[theme]);
        expect(ratio).toBeGreaterThanOrEqual(p.min);
      });
    }
  }

  it("contrast formula sanity: black on white is 21", () => {
    expect(contrast("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
  });
});

describe("type and spacing tokens", () => {
  it("defines the six sizes of the plan (14, 17, 22, 30, 44, 64) and 40 for mobile", () => {
    for (const px of [14, 17, 22, 30, 44, 64, 40]) {
      expect(css, `${px}px`).toMatch(new RegExp(`--text-[a-z0-9]+:\\s*${px}px`));
    }
  });
  it("defines spacing tokens", () => {
    for (const name of ["space-gutter", "space-block", "space-section"]) {
      expect(css, name).toMatch(new RegExp(`--${name}:`));
    }
  });
  it("defines both font families as tokens", () => {
    expect(css).toMatch(/--font-display:/);
    expect(css).toMatch(/--font-sans:/);
  });
});
