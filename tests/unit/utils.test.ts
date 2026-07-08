import { describe, expect, it } from "vitest";
import { clamp, lerp, mapRange, formatFigure, cn } from "@/lib/utils";

describe("clamp", () => {
  it("clamps below, inside and above", () => {
    expect(clamp(-1, 0, 1)).toBe(0);
    expect(clamp(0.5, 0, 1)).toBe(0.5);
    expect(clamp(2, 0, 1)).toBe(1);
  });
});

describe("lerp", () => {
  it("interpolates linearly", () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
    expect(lerp(-5, 5, 1)).toBe(5);
  });
});

describe("mapRange", () => {
  it("maps and clamps into the output range", () => {
    expect(mapRange(0.5, 0, 1, 0, 100)).toBe(50);
    expect(mapRange(2, 0, 1, 0, 100)).toBe(100);
    expect(mapRange(-1, 0, 1, 0, 100)).toBe(0);
  });

  it("handles a degenerate input range", () => {
    expect(mapRange(5, 3, 3, 0, 10)).toBe(0);
  });
});

describe("formatFigure", () => {
  it("formats with fraction digits", () => {
    expect(formatFigure(4.5, 1)).toBe("4.5");
    expect(formatFigure(374)).toBe("374");
  });
});

describe("cn", () => {
  it("merges tailwind classes with later-wins semantics", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
