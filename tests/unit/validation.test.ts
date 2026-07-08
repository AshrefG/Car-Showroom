import { describe, expect, it } from "vitest";
import { testDriveSchema } from "@/lib/validation/test-drive";
import { contactSchema } from "@/lib/validation/contact";
import { newsletterSchema } from "@/lib/validation/newsletter";

const validTestDrive = {
  fullName: "Selim Ben Romdhane",
  email: "selim@example.tn",
  phone: "+216 20 123 456",
  vehicleSlug: "serie-3",
  preferredDate: new Date(Date.now() + 3 * 86_400_000).toISOString(),
  message: "",
};

describe("testDriveSchema", () => {
  it("accepts a valid booking", () => {
    expect(testDriveSchema.safeParse(validTestDrive).success).toBe(true);
  });

  it("rejects a past date", () => {
    const result = testDriveSchema.safeParse({
      ...validTestDrive,
      preferredDate: "2020-01-01",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid phone number", () => {
    const result = testDriveSchema.safeParse({
      ...validTestDrive,
      phone: "abc",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a missing model", () => {
    const result = testDriveSchema.safeParse({
      ...validTestDrive,
      vehicleSlug: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("requires a minimum message length", () => {
    const result = contactSchema.safeParse({
      fullName: "Yosr Chaabane",
      email: "yosr@example.tn",
      subject: "Availability",
      message: "short",
    });
    expect(result.success).toBe(false);
  });
});

describe("newsletterSchema", () => {
  it("accepts a valid email", () => {
    expect(newsletterSchema.safeParse({ email: "a@b.tn" }).success).toBe(true);
  });
  it("rejects garbage", () => {
    expect(newsletterSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
});
