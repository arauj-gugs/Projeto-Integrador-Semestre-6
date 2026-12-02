/**
 * Fuso da clínica. Fixo (não depende do TZ do servidor: o Render roda em UTC).
 * Sobrescrevível por `CLINICA_TZ` se a bancada mudar de região.
 */
const FUSO_CLINICA = process.env.CLINICA_TZ?.trim() || "America/Sao_Paulo";

/** `en-CA` formata como `YYYY-MM-DD`. */
const formatoDia = new Intl.DateTimeFormat("en-CA", {
  timeZone: FUSO_CLINICA,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** `YYYY-MM-DD` do instante no fuso da clínica. */
export function diaNoFusoClinica(instante: Date): string {
  return formatoDia.format(instante);
}

/** `YYYY-MM-DD` de hoje no fuso da clínica. */
export function diaLocalHoje(agora = new Date()): string {
  return diaNoFusoClinica(agora);
}

/** Rejeita dias impossíveis (`2026-13-45`). */
export function validarDiaCalendario(dia: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) {
    return false;
  }
  const [ys, ms, ds] = dia.split("-");
  const y = Number(ys);
  const m = Number(ms);
  const d = Number(ds);
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) {
    return false;
  }
  const dt = new Date(y, m - 1, d);
  return (
    dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
  );
}