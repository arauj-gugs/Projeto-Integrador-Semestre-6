/** Hoje em `YYYY-MM-DD` (fuso local). */
export function diaLocalHoje(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** HH:MM se for hoje; senão DD/MM HH:MM. */
export function dataHoraCurta(iso: string | null): string {
  if (!iso) return "—";
  const dt = new Date(iso);
  const hoje = new Date();
  const mesmoDia =
    dt.getFullYear() === hoje.getFullYear() &&
    dt.getMonth() === hoje.getMonth() &&
    dt.getDate() === hoje.getDate();
  if (mesmoDia) {
    return dt.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return `${dt.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  })} ${dt.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

export function faixaEspera(p50: number | null, p90: number | null): string {
  if (p50 === null || p90 === null) return "Estimativa indisponível";
  return `Entre ${p50} e ${p90} min`;
}

export function rotuloSubfila(chave: string): string {
  const partes = chave.split(":");
  const risco = partes[1] ?? chave;
  return rotuloRiscoInterno(risco);
}

function rotuloRiscoInterno(risco: string): string {
  const mapa: Record<string, string> = {
    comum: "Comum",
    isolamento: "Isolamento",
    cio: "Cio",
    reativo: "Reativo",
  };
  return mapa[risco] ?? risco;
}