import { sum, multiply } from "../src/js/math.js";

describe("math utilities", () => {
  test("sum adds two numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });

  test("multiply multiplies two numbers", () => {
    expect(multiply(4, 5)).toBe(20);
  });
});
