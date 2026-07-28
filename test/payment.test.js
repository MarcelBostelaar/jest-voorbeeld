import { canAfford } from "../src/js/payment.js";

describe("payment utilities", () => {
  test("returns true when balance is greater than price", () => {
    expect(canAfford(20, 50)).toBe(true);
  });

  test("returns false when balance is less than price", () => {
    expect(canAfford(50, 20)).toBe(false);
  });

  test("returns true when balance equals price", () => {
    expect(canAfford(30, 30)).toBe(true);
  });

  test("returns true when both values are zero", () => {
    expect(canAfford(0, 0)).toBe(true);
  });
});
