import { describe, expect, it } from "vitest";
import {
  acessoDonoBody,
  agendamentoBody,
  termoBody,
  tutorBody,
} from "../../src/validacao/cadastro-zod.js";

describe("tutorBody", () => {
  it("rejeita nome só espaços", () => {
    const r = tutorBody.safeParse({ nome: "   ", telefone: "11999998888" });
    expect(r.success).toBe(false);
  });

  it("rejeita telefone com letras", () => {
    const r = tutorBody.safeParse({ nome: "Ana", telefone: "11fone9999" });
    expect(r.success).toBe(false);
  });

  it("normaliza telefone mascarado", () => {
    const r = tutorBody.safeParse({ nome: "Ana", telefone: "(11) 99999-8888" });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.telefone).toBe("11999998888");
  });
});

describe("acessoDonoBody", () => {
  it("aceita login com telefone formatado", () => {
    const r = acessoDonoBody.safeParse({
      telefone: "+55 (11) 99999-8888",
      pin: "abcd1234",
    });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.telefone).toBe("11999998888");
  });
});

describe("termoBody", () => {
  it("exige animal_id", () => {
    const r = termoBody.safeParse({
      tutor_id: "00000000-0000-4000-8000-000000000001",
      finalidade: "consulta",
    });
    expect(r.success).toBe(false);
  });
});

describe("agendamentoBody", () => {
  it("limita duracao a 480 min", () => {
    const inicio = new Date(Date.now() + 60_000).toISOString();
    const r = agendamentoBody.safeParse({
      animal_id: "00000000-0000-4000-8000-000000000002",
      tipo: "consulta",
      inicio_em: inicio,
      duracao_minutos: 600,
    });
    expect(r.success).toBe(false);
  });
});