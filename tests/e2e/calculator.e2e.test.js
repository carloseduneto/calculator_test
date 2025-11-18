/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

describe("E2E - interação do usuário", () => {
  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../../src/index.html"),
      "utf8"
    );
    document.body.innerHTML = html;

    // simula carregar o script real
    require("../../src/calculator.js");
  });

  test("Usuário clica 2 + 3 =", () => {
    const display = document.getElementById("display");

    document.querySelector(".btn-num:nth-child(5)").click(); // 2
    document.querySelector("[data-action='+']").click(); // +
    document.querySelector(".btn-num:nth-child(6)").click(); // 3
    document.querySelector("[data-action='=']").click(); // =

    expect(Number(display.textContent)).toBe(5);
  });
});
