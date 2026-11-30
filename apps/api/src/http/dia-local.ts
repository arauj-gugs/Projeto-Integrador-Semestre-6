/** `YYYY-MM-DD` no fuso local do servidor (bancada BR). */
export function diaLocalHoje(agora = new Date()): string {
  const y = agora.getFullYear();
  const m = String(agora.getMonth() + 1).padStart(2, "0");
  const d = String(agora.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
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