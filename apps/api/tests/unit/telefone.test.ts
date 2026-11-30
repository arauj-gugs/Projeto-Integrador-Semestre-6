import { describe, expect, it } from "vitest";
import { normalizarTelefoneBr, telefoneBrValido } from "../../src/validacao/telefone.js";

describe("normalizarTelefoneBr", () => {
  it("remove máscara e letras", () => {
    expect(normalizarTelefoneBr("(11) 99999-8888")).toBe("11999998888");
    expect(normalizarTelefoneBr("11abc99999")).toBe("1199999");
  });

  it("valida comprimento", () => {
    expect(telefoneBrValido("11999998888")).toBe(true);
    expect(telefoneBrValido("123")).toBe(false);
    expect(telefoneBrValido("abcdefghij")).toBe(false);
  });
});