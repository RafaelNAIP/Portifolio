import { describe, expect, it } from "vitest";
import { currentSection } from "@/components/trail-position";

// Seven sections, the last ones shorter than the viewport.
const tops = [0, 900, 2000, 3000, 4000, 4500, 4800];
const H = 900;
const MAX = 5100 - H;
const at = (y: number) => currentSection(tops, y, H, MAX);

describe("which house the pawn is on", () => {
  it("starts on the first and ends on the last", () => {
    expect(at(0)).toBe(0);
    expect(at(MAX)).toBe(6);
  });

  it("changes when a section passes about a third of the screen", () => {
    expect(at(900 - H * 0.35 - 10)).toBe(0);
    expect(at(900 - H * 0.35 + 10)).toBe(1);
    expect(at(2000)).toBe(2);
  });

  it("walks one house at a time, in order, even when the last sections are short", () => {
    const seen = [0];
    for (let y = 0; y <= MAX; y += 5) if (at(y) !== seen.at(-1)) seen.push(at(y));
    expect(seen).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it("stays on the first house when the page cannot scroll, or on a very tall screen at the top", () => {
    expect(currentSection(tops, 0, 6000, 0)).toBe(0);
    expect(currentSection([0, 700, 1400], 0, 2000, 100)).toBe(0);
  });

  it("copes with overscroll (negative or past the end)", () => {
    expect(at(-50)).toBe(0);
    expect(at(MAX + 50)).toBe(6);
  });
});
