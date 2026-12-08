import { describe, expect, it } from "vitest";
import { estimate, breakdown, recommendedStyle, validateConsultation } from "../lib/planning";
describe("Finishing planning rules", () => {
  it("uses signature rates 6,500–8,000 for default 150 m²", () => {
    expect(estimate(150, 1, [])).toMatchObject({ min: 975000, max: 1200000, weeks: [10, 14] });
  });
  it("uses essentials rates 4,500–5,500", () => {
    expect(estimate(100, 0, [])).toMatchObject({ min: 450000, max: 550000 });
  });
  it("uses ultra rates 9,500–11,500", () => {
    expect(estimate(100, 2, [])).toMatchObject({ min: 950000, max: 1150000 });
  });
  it.each([
    [0, 45000],
    [1, 60000],
    [2, 95000],
  ])("adds fixed addon %i", (index, cost) => {
    expect(estimate(150, 1, [index]).min).toBe(975000 + cost);
  });
  it("limits area to 60–400 m²", () => {
    expect(estimate(1, 0, []).min).toBe(270000);
    expect(estimate(500, 0, []).max).toBe(2200000);
  });
  it("allocates 28/24/22/26 percent", () => {
    expect(breakdown.map((item) => item.percent)).toEqual([28, 24, 22, 26]);
  });
  it("requires name and city and validates email and Egyptian phone", () => {
    expect(validateConsultation({})).toEqual({
      name: "required",
      email: "email",
      phone: "phone",
      city: "required",
    });
    expect(
      validateConsultation({
        name: "Aya",
        email: "aya@example.com",
        phone: "01012345678",
        city: "Cairo",
      }),
    ).toEqual({});
  });
  it("rejects an invalid email and non-Egyptian phone", () => {
    expect(
      validateConsultation({ name: "Aya", email: "invalid", phone: "123", city: "Cairo" }),
    ).toEqual({ email: "email", phone: "phone" });
  });
  it("recommends the majority style", () => {
    expect(recommendedStyle([0, 1, 0])).toBe(0);
    expect(recommendedStyle([1, 1, 2])).toBe(1);
    expect(recommendedStyle([2, 2, 0])).toBe(2);
  });
});
