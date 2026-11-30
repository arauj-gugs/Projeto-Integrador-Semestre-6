import { describe, expect, it } from "vitest";
import {
  normalizarTelefoneBr,
  telefoneBrValido,
  telefoneEntradaPermitida,
} from "../../src/validacao/telefone.js";

describe("normalizarTelefoneBr", () => {
  it("normaliza máscara e prefixo +55", () => {
    expect(normalizarTelefoneBr("(11) 99999-8888")).toBe("11999998888");
    expect(normalizarTelefoneBr("+55 (11) 99999-8888")).toBe("11999998888");
    expect(normalizarTelefoneBr("+55 11 3333-4444")).toBe("1133334444");
  });

  it("rejeita letras e dígitos não-latinos na entrada mesmo com 10+ dígitos", () => {
    expect(telefoneEntradaPermitida("(11) 99999-8888")).toBe(true);
    expect(telefoneEntradaPermitida("+55 11 99999-8888")).toBe(true);
    expect(telefoneEntradaPermitida("11abc999998888")).toBe(false);
    expect(telefoneEntradaPermitida("11fone9999")).toBe(false);
    expect(telefoneEntradaPermitida("١١٩٩٩٩٩٨٨٨٨")).toBe(false);
  });

  it("valida comprimento entre 10 e 15 dígitos", () => {
    expect(telefoneBrValido("11999998888")).toBe(true);
    expect(telefoneBrValido("123")).toBe(false);
    expect(telefoneBrValido("1234567890123456")).toBe(false);
    expect(telefoneBrValido("abcdefghij")).toBe(false);
  });
});
