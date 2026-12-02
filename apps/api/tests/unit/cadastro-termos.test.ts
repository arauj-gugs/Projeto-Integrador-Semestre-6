import Fastify from "fastify";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { obterTutorMock, obterAnimalMock, registrarTermoMock } = vi.hoisted(
  () => ({
    obterTutorMock: vi.fn(),
    obterAnimalMock: vi.fn(),
    registrarTermoMock: vi.fn(),
  }),
);

vi.mock("../../src/store/cadastro.js", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("../../src/store/cadastro.js")>();
  return {
    ...actual,
    obterTutor: obterTutorMock,
    obterAnimal: obterAnimalMock,
    registrarTermo: registrarTermoMock,
  };
});

import {
  registerCadastro,
  validarAnimalDoTermo,
} from "../../src/routes/cadastro.js";

const TUTOR_ID = "11111111-1111-4111-8111-111111111111";
const OUTRO_TUTOR_ID = "22222222-2222-4222-8222-222222222222";
const ANIMAL_ID = "33333333-3333-4333-8333-333333333333";
const HEADERS_EQUIPE = { "x-perfil": "recepcao" };

describe("POST /termos — validação de animal_id", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("retorna 422 e não chama obterAnimal quando animal_id é undefined", async () => {
    const app = Fastify();
    await registerCadastro(app);

    const res = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: TUTOR_ID,
        animal_id: undefined,
        finalidade: "consulta",
      },
    });

    expect(res.statusCode).toBe(422);
    expect(obterAnimalMock).not.toHaveBeenCalled();
    expect(registrarTermoMock).not.toHaveBeenCalled();

    await app.close();
  });

  it("retorna 422 e não chama obterAnimal quando animal_id é null", async () => {
    const app = Fastify();
    await registerCadastro(app);

    const res = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: TUTOR_ID,
        animal_id: null,
        finalidade: "consulta",
      },
    });

    expect(res.statusCode).toBe(422);
    expect(obterAnimalMock).not.toHaveBeenCalled();
    expect(registrarTermoMock).not.toHaveBeenCalled();

    await app.close();
  });

  it("validarAnimalDoTermo bloqueia animal_id undefined/vazio em runtime antes de chamar obterAnimal", async () => {
    const resUndefined = await validarAnimalDoTermo(TUTOR_ID, undefined);
    expect(resUndefined).toEqual({
      ok: false,
      status: 422,
      body: [
        {
          codigo: 422,
          campo: "animal_id",
          mensagem: "animal_id obrigatorio",
        },
      ],
    });

    const resNull = await validarAnimalDoTermo(TUTOR_ID, null);
    expect(resNull.ok).toBe(false);
    expect(resNull.ok ? null : resNull.status).toBe(422);

    const resBlank = await validarAnimalDoTermo(TUTOR_ID, "   ");
    expect(resBlank.ok).toBe(false);
    expect(resBlank.ok ? null : resBlank.status).toBe(422);

    expect(obterAnimalMock).not.toHaveBeenCalled();
  });

  it("retorna 404 quando animal_id não existe", async () => {
    obterTutorMock.mockResolvedValueOnce({ id: TUTOR_ID, nome: "Ana" });
    obterAnimalMock.mockResolvedValueOnce(undefined);

    const app = Fastify();
    await registerCadastro(app);

    const res = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: TUTOR_ID,
        animal_id: ANIMAL_ID,
        finalidade: "consulta",
      },
    });

    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({
      codigo: 404,
      mensagem: "animal nao encontrado",
    });
    expect(obterAnimalMock).toHaveBeenCalledWith(ANIMAL_ID);
    expect(registrarTermoMock).not.toHaveBeenCalled();

    await app.close();
  });

  it("retorna 422 quando animal pertence a outro tutor", async () => {
    obterTutorMock.mockResolvedValueOnce({ id: TUTOR_ID, nome: "Ana" });
    obterAnimalMock.mockResolvedValueOnce({
      id: ANIMAL_ID,
      tutorId: OUTRO_TUTOR_ID,
      nome: "Rex",
    });

    const app = Fastify();
    await registerCadastro(app);

    const res = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: TUTOR_ID,
        animal_id: ANIMAL_ID,
        finalidade: "consulta",
      },
    });

    expect(res.statusCode).toBe(422);
    expect(res.json()).toEqual([
      {
        codigo: 422,
        campo: "animal_id",
        mensagem: "animal nao pertence ao tutor",
      },
    ]);
    expect(registrarTermoMock).not.toHaveBeenCalled();

    await app.close();
  });

  it("retorna 201 quando tutor e animal do tutor são válidos", async () => {
    obterTutorMock.mockResolvedValueOnce({ id: TUTOR_ID, nome: "Ana" });
    obterAnimalMock.mockResolvedValueOnce({
      id: ANIMAL_ID,
      tutorId: TUTOR_ID,
      nome: "Rex",
    });
    registrarTermoMock.mockResolvedValueOnce({
      id: "44444444-4444-4444-8444-444444444444",
      tutorId: TUTOR_ID,
      animalId: ANIMAL_ID,
      finalidade: "consulta",
    });

    const app = Fastify();
    await registerCadastro(app);

    const res = await app.inject({
      method: "POST",
      url: "/termos",
      headers: HEADERS_EQUIPE,
      payload: {
        tutor_id: TUTOR_ID,
        animal_id: ANIMAL_ID,
        finalidade: "consulta",
      },
    });

    expect(res.statusCode).toBe(201);
    expect(registrarTermoMock).toHaveBeenCalledWith({
      tutor_id: TUTOR_ID,
      animal_id: ANIMAL_ID,
      finalidade: "consulta",
    });

    await app.close();
  });

  it("store/cadastro guarda obterAnimal e registrarTermo contra animal_id undefined", async () => {
    const actual = await vi.importActual<
      typeof import("../../src/store/cadastro.js")
    >("../../src/store/cadastro.js");

    await expect(
      actual.obterAnimal(undefined as unknown as string),
    ).resolves.toBeUndefined();

    await expect(
      actual.registrarTermo({
        tutor_id: TUTOR_ID,
        animal_id: undefined as unknown as string,
        finalidade: "consulta",
      }),
    ).rejects.toThrow("animal_id_obrigatorio");
  });
});
