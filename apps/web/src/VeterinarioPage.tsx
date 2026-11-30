import { useState } from "react";
import { api } from "./api";
import { rotuloEspecie, rotuloRisco, rotuloTipo } from "./rotulos";
import { useFilaStream, type EmAtendimentoItem } from "./useFilaStream";
import { dataHoraCurta } from "./formato";

function tituloCaso(item: {
  codigo: string;
  animal_nome?: string | null;
  tutor_nome?: string | null;
}): string {
  if (item.animal_nome && item.tutor_nome) {
    return `${item.animal_nome} · ${item.tutor_nome}`;
  }
  if (item.animal_nome) return item.animal_nome;
  return item.codigo;
}

type Flash = { texto: string; tipo: "ok" | "erro" };

export function VeterinarioPage() {
  const { snapshot, atualizando, recarregar } = useFilaStream();
  const [flash, setFlash] = useState<Flash | null>(null);

  const proximo = snapshot?.cabecas[0];
  const emCaes = snapshot?.em_atendimento?.caes ?? [];
  const emOutros = snapshot?.em_atendimento?.outros ?? [];
  const capacidades = snapshot?.capacidades ?? { caes: 1, outros: 1 };

  const lotadoGeral =
    emCaes.length >= capacidades.caes &&
    emOutros.length >= capacidades.outros;

  async function chamar(lane?: "caes" | "outros") {
    setFlash(null);
    try {
      const body = await api<{ id: string; codigo: string }>(
        "/atendimentos/chamar-proximo",
        {
          method: "POST",
          perfil: "veterinario",
          body: JSON.stringify(lane ? { lane } : {}),
        },
      );
      await recarregar();
      setFlash({ texto: `Chamado ${body.codigo}`, tipo: "ok" });
    } catch (err) {
      setFlash({ texto: (err as Error).message, tipo: "erro" });
    }
  }

  async function emergencia(id: string, codigo: string) {
  if (
    !window.confirm(`Confirmar emergência para o atendimento ${codigo}?`)
  ) {
    return;
  }
    setFlash(null);
    try {
      const res = await api<{ fila: { estado: string } }>(
        `/atendimentos/${id}/emergencia`,
        {
          method: "POST",
          perfil: "veterinario",
          body: JSON.stringify({ emergencia: true }),
        },
      );
      await recarregar();
      setFlash({
        texto:
          res.fila.estado === "em_atendimento"
            ? "Emergência — animal em atendimento"
            : "Emergência classificada — espera recalculada",
        tipo: "ok",
      });
    } catch (err) {
      setFlash({ texto: (err as Error).message, tipo: "erro" });
    }
  }

  async function removerEmergencia(id: string, codigo: string) {
    if (
      !window.confirm(`Remover emergência do atendimento ${codigo}?`)
    ) {
      return;
    }
    setFlash(null);
    try {
      await api(`/atendimentos/${id}/emergencia`, {
        method: "POST",
        perfil: "veterinario",
        body: JSON.stringify({ emergencia: false }),
      });
      await recarregar();
      setFlash({ texto: "Emergência removida", tipo: "ok" });
    } catch (err) {
      setFlash({ texto: (err as Error).message, tipo: "erro" });
    }
  }

  async function tirarDaFila(id: string, codigo: string) {
    if (!window.confirm(`Tirar ${codigo} da fila?`)) return;
    setFlash(null);
    try {
      await api(`/atendimentos/${id}/cancelar`, {
        method: "POST",
        perfil: "veterinario",
      });
      await recarregar();
      setFlash({ texto: "Animal retirado da fila", tipo: "ok" });
    } catch (err) {
      setFlash({ texto: (err as Error).message, tipo: "erro" });
    }
  }

  async function encerrar(id: string, codigo: string) {
    if (!window.confirm(`Encerrar atendimento ${codigo}?`)) return;
    const horario_fim = new Date().toISOString();
    setFlash(null);
    try {
      await api(`/atendimentos/${id}/encerrar`, {
        method: "POST",
        perfil: "veterinario",
        body: JSON.stringify({ horario_fim }),
      });
      await recarregar();
      setFlash({ texto: "Atendimento encerrado", tipo: "ok" });
    } catch (err) {
      setFlash({ texto: (err as Error).message, tipo: "erro" });
    }
  }

  return (
    <section className="page">
      <header className="page__header">
        <h2>Veterinário</h2>
        <div className="page__meta">
          <span
            className="aviso aviso--slot"
            style={{ visibility: atualizando ? "visible" : "hidden" }}
          >
            Atualizando fila…
          </span>
          <a href="#/recepcao">Ver painel da fila</a>
        </div>
      </header>

      {flash ? (
        <p className={`flash flash--${flash.tipo}`}>{flash.texto}</p>
      ) : null}

      <div className="vet-grid">
        <div className="vet-painel">
          <p className="vet-painel__titulo">Próximo elegível</p>
          {proximo ? (
            <>
              <p className="vet-painel__codigo">{tituloCaso(proximo)}</p>
              <p className="vet-painel__meta">
                {proximo.codigo}
                {proximo.tipo ? ` · ${rotuloTipo(proximo.tipo)}` : ""} ·{" "}
                {rotuloEspecie(proximo.especie)} · {rotuloRisco(proximo.risco)}
                {proximo.emergencia ? (
                  <>
                    {" "}
                    <span className="badge badge--emergencia">Emergência</span>
                  </>
                ) : null}
              </p>
              <p className="vet-painel__meta">
                {proximo.espera_atual_p50 !== null &&
                proximo.espera_atual_p90 !== null
                  ? `Espera: entre ${proximo.espera_atual_p50} e ${proximo.espera_atual_p90} min`
                  : null}
              </p>
              <div className="vet-painel__acoes">
                <button
                  type="button"
                  className="primary"
                  disabled={lotadoGeral}
                  onClick={() => void chamar()}
                >
                  Chamar próximo
                </button>
                <button
                  type="button"
                  className="ghost"
                  disabled={emCaes.length >= capacidades.caes}
                  onClick={() => void chamar("caes")}
                >
                  Chamar cães
                </button>
                <button
                  type="button"
                  className="ghost"
                  disabled={emOutros.length >= capacidades.outros}
                  onClick={() => void chamar("outros")}
                >
                  Chamar outros
                </button>
                {proximo.emergencia ? (
                  <button
                    type="button"
                    className="ghost"
                    onClick={() =>
                      void removerEmergencia(proximo.id, proximo.codigo)
                    }
                  >
                    Remover emergência
                  </button>
                ) : (
                  <button
                    type="button"
                    className="danger"
                    onClick={() =>
                      void emergencia(proximo.id, proximo.codigo)
                    }
                  >
                    Classificar emergência
                  </button>
                )}
                <button
                  type="button"
                  className="ghost"
                  onClick={() => void tirarDaFila(proximo.id, proximo.codigo)}
                >
                  Tirar da fila
                </button>
              </div>
            </>
          ) : (
            <p className="muted">Nenhum caso na cabeça das filas</p>
          )}
        </div>

        <div className="vet-painel vet-painel--curso">
          <p className="vet-painel__titulo">
            Em atendimento · Cães ({emCaes.length}/{capacidades.caes})
          </p>
          <ListaEmCurso itens={emCaes} onEncerrar={encerrar} />
          <p className="vet-painel__titulo" style={{ marginTop: "1rem" }}>
            Em atendimento · Outros ({emOutros.length}/{capacidades.outros})
          </p>
          <ListaEmCurso itens={emOutros} onEncerrar={encerrar} />
        </div>
      </div>
    </section>
  );
}

function ListaEmCurso({
  itens,
  onEncerrar,
}: {
  itens: EmAtendimentoItem[];
  onEncerrar: (id: string, codigo: string) => void;
}) {
  if (itens.length === 0) {
    return <p className="muted">Nenhum</p>;
  }
  return (
    <ul className="em-curso__lista">
      {itens.map((emCurso) => (
        <li key={emCurso.id}>
          <p className="vet-painel__codigo">{tituloCaso(emCurso)}</p>
          <p className="vet-painel__meta">
            {emCurso.codigo}
            {emCurso.tipo ? ` · ${rotuloTipo(emCurso.tipo)}` : ""}
            {emCurso.inicio_real
              ? ` · desde ${dataHoraCurta(emCurso.inicio_real)}`
              : ""}
          </p>
          <div className="vet-painel__acoes">
            <button
              type="button"
              className="primary"
              onClick={() => void onEncerrar(emCurso.id, emCurso.codigo)}
            >
              Encerrar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}