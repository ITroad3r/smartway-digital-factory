import { describe, expect, it } from "vitest";
import { normalizePhone, normalizeWhatsAppNumber } from "@/lib/phone";

describe("normalizePhone", () => {
  it("preserves an international prefix and removes formatting", () => {
    expect(normalizePhone("+212 663-618863")).toBe("+212663618863");
  });

  it("removes formatting without inventing an international prefix", () => {
    expect(normalizePhone("(212) 663 618863")).toBe("212663618863");
  });
});

describe("normalizeWhatsAppNumber", () => {
  it("uses digits-only international format from the configured phone", () => {
    expect(normalizeWhatsAppNumber("+212 663-618863")).toBe("212663618863");
  });

  it("accepts an international prefix written with 00", () => {
    expect(normalizeWhatsAppNumber("00212 663 618863")).toBe("212663618863");
  });

  it.each([null, undefined, "", "not-a-phone", "123", "+212 663-618863 ext 9"])(
    "rejects a missing or invalid configured phone: %s",
    (phone) => expect(normalizeWhatsAppNumber(phone)).toBeNull(),
  );
});
