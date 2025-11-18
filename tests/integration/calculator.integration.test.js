/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

const { calculate } = require("../../src/calculator");

describe("Integração DOM + Função", () => {
  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../../src/index.html"),
      "utf8"
    );
    document.body.innerHTML = html;
  });

  test("Calculadora exibe resultado da soma", () => {
    const display = document.getElementById("display");

    const result = calculate("+", 2, 3);

    display.textContent = result;
    expect(display.textContent).toBe("5");
  });
});
