import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../../src/app.js";
import { resetMemoriaFila } from "../../src/fila/memoria.js";
import { resetRateLimitTutorAcesso } from "../../src/http/rate-limit-acesso.js";

const HEADERS_EQUIPE = { "x-perfil": "recepcao" };

describe("Cadastro e Meu animal — higiene bancada (B16-B23, B35)", () => {
  beforeEach(async () => {
    await resetMemoriaFila();
    resetRateLimitTutorAcesso();
  });

  it("B18/B19: rejeita nome só espaços e telefone com letras no POST /tutores", async () => {
    const app = await buildApp();

    const rNome = await app.inject({
      method: "POST",
      url: "/tutores",
      headers: HEADERS_EQUIPE,
      payload: { nome: "   ", telefone: "11999998888" },
    });
    expect(rNome.statusCode).toBe(422);
    expect(JSON.stringify(rNome.json())).toContain("nome");

    const rLetras = await app.inject({
      method: "POST",
      url: "/tutores",
      headers: HEADERS_EQUIPE,
      payload: { nome: "Maria", telefone: "11abc999998888" },
    });
    expect(rLetras.statusCode).toBe(422);
    expect(JSON.stringify(rLetras.json())).toContain("telefone");

    await app.close();
  });

  it("B20/B16/B35: cria tutor com máscara, faz login em /tutor/acesso com +55 e aplica rate limit 429", async () => {
    const app = await buildApp();

    const rTutor1 = await app.inject({
      method: "POST",
      url: "/tutores",
      headers: HEADERS_EQUIPE,
      payload: { nome: "Ana Silva", telefone: "(11) 98888-7777" },
    });
    expect(rTutor1.statusCode).toBe(201);
    const tutor1 = rTutor1.json() as { id: string; telefone: string; pinAcesso: string };
    expect(tutor1.telefone).toBe("11988887777");
    expect(tutor1.pinAcesso.length).toBeGreaterThanOrEqual(4);

    const rTutor2 = await app.inject({
      method: "POST",
      url: "/tutores",
      headers: HEADERS_EQUIPE,
      payload: { nome: "Carlos Souza", telefone: "11977776666" },
    });
    const tutor2 = rTutor2.json() as { id: string };

    await app.inject({
      method: "POST",
      url: "/animais",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: tutor1.id,
        nome: "Rex",
        especie_fila: "cao",
        porte: "medio",
        sexo: "macho",
      },
    });
    await app.inject({
      method: "POST",
      url: "/animais",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: tutor2.id,
        nome: "Mimi",
        especie_fila: "gato",
        porte: "pequeno",
        sexo: "femea",
      },
    });

    // Login com telefone formatado diferente (+55) retorna apenas animais do próprio tutor
    const rAcesso = await app.inject({
      method: "POST",
      url: "/tutor/acesso",
      payload: { telefone: "+55 11 98888-7777", pin: tutor1.pinAcesso },
    });
    expect(rAcesso.statusCode).toBe(200);
    const acesso = rAcesso.json() as { tutor_id: string; animais: Array<{ nome: string }> };
    expect(acesso.tutor_id).toBe(tutor1.id);
    expect(acesso.animais.map((a) => a.nome)).toEqual(["Rex"]);

    // Rate limit: 10 requisições por minuto permitidas (já fizemos 1 acima), 11ª retorna 429
    for (let i = 0; i < 9; i += 1) {
      const r = await app.inject({
        method: "POST",
        url: "/tutor/acesso",
        payload: { telefone: "11988887777", pin: "0000" },
      });
      expect(r.statusCode).toBe(401);
    }
    const r429 = await app.inject({
      method: "POST",
      url: "/tutor/acesso",
      payload: { telefone: "11988887777", pin: tutor1.pinAcesso },
    });
    expect(r429.statusCode).toBe(429);

    await app.close();
  });

  it("B16/B17/B21/B22/B23: valida peso decimal no Postgres, termo com animal do tutor, animal e agenda", async () => {
    const app = await buildApp();

    const tutorA = (
      await app.inject({
        method: "POST",
        url: "/tutores",
        headers: HEADERS_EQUIPE,
        payload: { nome: "Tutor A", telefone: "11911112222" },
      })
    ).json() as { id: string };
    const tutorB = (
      await app.inject({
        method: "POST",
        url: "/tutores",
        headers: HEADERS_EQUIPE,
        payload: { nome: "Tutor B", telefone: "11933334444" },
      })
    ).json() as { id: string };

    // B22: data futura e sexo inválido rejeitados
    const rFuturo = await app.inject({
      method: "POST",
      url: "/animais",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: tutorA.id,
        nome: "Bolinha",
        especie_fila: "cao",
        porte: "pequeno",
        nascido_em: new Date(Date.now() + 86_400_000).toISOString(),
      },
    });
    expect(rFuturo.statusCode).toBe(422);

    const rSexo = await app.inject({
      method: "POST",
      url: "/animais",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: tutorA.id,
        nome: "Bolinha",
        especie_fila: "cao",
        porte: "pequeno",
        sexo: "texto-livre",
      },
    });
    expect(rSexo.statusCode).toBe(422);

    const animalA = (
      await app.inject({
        method: "POST",
        url: "/animais",
        headers: HEADERS_EQUIPE,
        payload: {
          tutor_id: tutorA.id,
          nome: "Bolinha",
          especie_fila: "cao",
          porte: "pequeno",
          sexo: "femea",
          nascido_em: new Date(Date.now() - 86_400_000).toISOString(),
        },
      })
    ).json() as { id: string };

    // B21: peso decimal persiste em Postgres (double precision)
    const rPeso = await app.inject({
      method: "POST",
      url: `/animais/${animalA.id}/pesos`,
      headers: HEADERS_EQUIPE,
      payload: { kg: 4.75 },
    });
    expect(rPeso.statusCode).toBe(201);
    expect((rPeso.json() as { kg: number }).kg).toBeCloseTo(4.75, 2);

    // B17/B16: termo sem animal e termo com animal de outro tutor -> 422
    const rTermoSemAnimal = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: { tutor_id: tutorA.id, finalidade: "consulta" },
    });
    expect(rTermoSemAnimal.statusCode).toBe(422);

    const rTermoTutorErrado = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: tutorB.id,
        animal_id: animalA.id,
        finalidade: "consulta",
      },
    });
    expect(rTermoTutorErrado.statusCode).toBe(422);

    const rTermoOk = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: tutorA.id,
        animal_id: animalA.id,
        finalidade: "consulta",
      },
    });
    expect(rTermoOk.statusCode).toBe(201);

    // B23: agenda no passado (> 15 min) e duração > 480 -> 422; futura válida -> 201
    const rAgendaPassado = await app.inject({
      method: "POST",
      url: "/agendamentos",
      headers: HEADERS_EQUIPE,
      payload: {
        animal_id: animalA.id,
        tipo: "consulta",
        inicio_em: new Date(Date.now() - 30 * 60_000).toISOString(),
        duracao_minutos: 30,
      },
    });
    expect(rAgendaPassado.statusCode).toBe(422);

    const rAgendaLonga = await app.inject({
      method: "POST",
      url: "/agendamentos",
      headers: HEADERS_EQUIPE,
      payload: {
        animal_id: animalA.id,
        tipo: "cirurgia",
        inicio_em: new Date(Date.now() + 30 * 60_000).toISOString(),
        duracao_minutos: 600,
      },
    });
    expect(rAgendaLonga.statusCode).toBe(422);

    const rAgendaOk = await app.inject({
      method: "POST",
      url: "/agendamentos",
      headers: HEADERS_EQUIPE,
      payload: {
        animal_id: animalA.id,
        tipo: "cirurgia",
        inicio_em: new Date(Date.now() + 30 * 60_000).toISOString(),
        duracao_minutos: 90,
      },
    });
    expect(rAgendaOk.statusCode).toBe(201);

    await app.close();
  });
});
