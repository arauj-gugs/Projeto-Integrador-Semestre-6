import { z } from "zod";
import { especieSchema, tipoAtendimentoSchema } from "@fila-virtual/contratos";
import {
  normalizarTelefoneBr,
  telefoneBrValido,
  telefoneEntradaPermitida,
} from "./telefone.js";

export const SEXO_ANIMAL = ["macho", "femea", "nao_informado"] as const;

const telefoneEntrada = z
  .string()
  .trim()
  .min(1, "telefone obrigatorio")
  .refine(telefoneEntradaPermitida, {
    message: "telefone deve conter apenas digitos 0-9 e mascara (+, (), -)",
  })
  .transform(normalizarTelefoneBr)
  .refine(telefoneBrValido, {
    message: "telefone deve ter 10 a 15 digitos",
  });

export const tutorBody = z
  .object({
    nome: z.string().trim().min(1, "nome obrigatorio"),
    telefone: telefoneEntrada,
  })
  .strict();

export const acessoDonoBody = z
  .object({
    telefone: telefoneEntrada,
    pin: z.string().trim().min(4, "pin deve ter pelo menos 4 caracteres"),
  })
  .strict();

export const sexoAnimalSchema = z.enum(SEXO_ANIMAL).nullable().optional();

export const animalBody = z
  .object({
    tutor_id: z.string().uuid(),
    nome: z.string().trim().min(1, "nome do animal obrigatorio"),
    especie_fila: especieSchema,
    especie_detalhe: z.string().nullable().optional(),
    porte: z.string().min(1),
    sexo: sexoAnimalSchema,
    castrado: z.boolean().nullable().optional(),
    raca: z.string().nullable().optional(),
    nascido_em: z
      .string()
      .datetime()
      .nullable()
      .optional()
      .refine(
        (iso) => {
          if (!iso) return true;
          return new Date(iso).getTime() <= Date.now();
        },
        { message: "nascido_em nao pode ser data futura" },
      ),
  })
  .strict();

export const pesoBody = z
  .object({
    kg: z.coerce
      .number()
      .positive("peso deve ser maior que zero")
      .max(9999, "peso maximo 9999 kg"),
    medido_em: z.string().datetime().optional(),
  })
  .strict();

export const termoBody = z
  .object({
    tutor_id: z.string().uuid(),
    animal_id: z.string().uuid(),
    finalidade: z.string().trim().min(1, "finalidade obrigatoria"),
  })
  .strict();

/** Grace window for scheduling in the past (check-in desk). */
export const AGENDA_GRACE_MS = 15 * 60 * 1000;
export const AGENDA_DURACAO_MAX_MIN = 480;

export const agendamentoBody = z
  .object({
    animal_id: z.string().uuid(),
    tipo: tipoAtendimentoSchema,
    inicio_em: z.string().datetime(),
    duracao_minutos: z
      .number()
      .int("duracao deve ser inteira")
      .min(1, "duracao minima 1 min")
      .max(AGENDA_DURACAO_MAX_MIN, "duracao maxima 480 min"),
  })
  .strict()
  .refine(
    (data) => {
      const inicio = new Date(data.inicio_em).getTime();
      return inicio >= Date.now() - AGENDA_GRACE_MS;
    },
    { message: "inicio_em nao pode ser mais de 15 min no passado", path: ["inicio_em"] },
  );

export const ingressoAnimalBody = z
  .object({
    tipo_atendimento: tipoAtendimentoSchema,
    marcadores: z.array(z.enum(["reativo", "cio", "isolamento"])),
  })
  .strict();