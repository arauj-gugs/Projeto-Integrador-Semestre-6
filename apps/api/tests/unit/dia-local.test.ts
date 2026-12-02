import { describe, expect, it } from "vitest";
import {
  diaLocalHoje,
  diaNoFusoClinica,
  validarDiaCalendario,
} from "../../src/http/dia-local.js";

describe("dia no fuso da clínica (B28)", () => {
  it("encerramento às 22:30 BRT conta no dia local, não no dia UTC", () => {
    // 2026-11-26T01:30Z = 25/11 22:30 em America/Sao_Paulo
    expect(diaNoFusoClinica(new Date("2026-11-26T01:30:00.000Z"))).toBe(
      "2026-11-25",
    );
  });

  it("diaLocalHoje independe do TZ do servidor", () => {
    expect(diaLocalHoje(new Date("2026-11-26T02:59:00.000Z"))).toBe(
      "2026-11-25",
    );
    expect(diaLocalHoje(new Date("2026-11-26T03:00:00.000Z"))).toBe(
      "2026-11-26",
    );
  });

  it("rejeita dias impossíveis", () => {
    expect(validarDiaCalendario("2026-13-45")).toBe(false);
    expect(validarDiaCalendario("2026-02-30")).toBe(false);
    expect(validarDiaCalendario("2026-11-25")).toBe(true);
  });
});
