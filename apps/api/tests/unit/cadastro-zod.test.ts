import { describe, expect, it } from "vitest";
import {
  acessoDonoBody,
  agendamentoBody,
  animalBody,
  pesoBody,
  termoBody,
  tutorBody,
} from "../../src/validacao/cadastro-zod.js";

describe("tutorBody", () => {
  it("rejeita nome só espaços", () => {
    const r = tutorBody.safeParse({ nome: "   ", telefone: "11999998888" });
    expect(r.success).toBe(false);
  });

  it("rejeita telefone com letras mesmo com 11 dígitos", () => {
    const r = tutorBody.safeParse({ nome: "Ana", telefone: "11abc999998888" });
    expect(r.success).toBe(false);
  });

  it("rejeita telefone acima de 15 dígitos", () => {
    const r = tutorBody.safeParse({
      nome: "Ana",
      telefone: "55123456789012345",
    });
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

describe("animalBody", () => {
  const base = {
    tutor_id: "00000000-0000-4000-8000-000000000001",
    nome: "Thor",
    especie_fila: "cao" as const,
    porte: "medio",
  };

  it("rejeita data de nascimento futura e sexo fora do enum", () => {
    const futuro = new Date(Date.now() + 86_400_000).toISOString();
    expect(animalBody.safeParse({ ...base, nascido_em: futuro }).success).toBe(
      false,
    );
    expect(animalBody.safeParse({ ...base, sexo: "outro" }).success).toBe(
      false,
    );
  });

  it("aceita data passada e sexo fechado", () => {
    const passado = new Date(Date.now() - 86_400_000).toISOString();
    expect(
      animalBody.safeParse({ ...base, nascido_em: passado, sexo: "femea" })
        .success,
    ).toBe(true);
  });
});

describe("pesoBody", () => {
  it("aceita peso decimal positivo e rejeita zero/negativo", () => {
    const ok = pesoBody.safeParse({ kg: "4.75" });
    expect(ok.success).toBe(true);
    if (ok.success) expect(ok.data.kg).toBe(4.75);
    expect(pesoBody.safeParse({ kg: 0 }).success).toBe(false);
    expect(pesoBody.safeParse({ kg: -2 }).success).toBe(false);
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

  it("rejeita inicio mais de 15 min no passado", () => {
    const passado = new Date(Date.now() - 20 * 60_000).toISOString();
    const r = agendamentoBody.safeParse({
      animal_id: "00000000-0000-4000-8000-000000000002",
      tipo: "consulta",
      inicio_em: passado,
      duracao_minutos: 30,
    });
    expect(r.success).toBe(false);
  });
});
