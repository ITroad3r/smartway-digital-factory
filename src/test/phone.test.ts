import { describe, expect, it } from "vitest";
import { normalizePhone } from "@/lib/phone";

describe("normalizePhone", () => {
  it("preserves an international prefix and removes formatting", () => {
    expect(normalizePhone("+212 7 02-07 40 45")).toBe("+212702074045");
  });

  it("removes formatting without inventing an international prefix", () => {
    expect(normalizePhone("(212) 702 074 045")).toBe("212702074045");
  });
});
