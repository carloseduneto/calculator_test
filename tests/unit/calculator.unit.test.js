const { calculate } = require("../../src/calculator");

describe("Unit tests - calculate()", () => {
  test("soma", () => {
    expect(calculate("+", 2, 3)).toBe(5);
  });

  test("subtração", () => {
    expect(calculate("-", 10, 3)).toBe(7);
  });

  test("multiplicação", () => {
    expect(calculate("*", 4, 5)).toBe(20);
  });

  test("divisão", () => {
    expect(calculate("/", 20, 5)).toBe(4);
  });

  test("divisão por zero retorna null", () => {
    expect(calculate("/", 10, 0)).toBeNull();
  });

  test("potência", () => {
    expect(calculate("^", 2, 3)).toBe(8);
  });

  test("raiz", () => {
    expect(calculate("root", 27, 3)).toBe(3);
  });
});
