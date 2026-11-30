import { useState, type FormEvent } from "react";
import { api } from "./api";
import { rotuloEspecie, rotuloPorte, rotuloSexo } from "./rotulos";
import { soDigitosTelefone, telefoneEntradaValida } from "./telefone";

type Animal = {
  id: string;
  tutorId: string;
  nome: string;
  especieFila: string;
  especieDetalhe: string | null;
  porte: string;
  sexo: string | null;
  castrado: boolean | null;
  raca: string | null;
};

type AcessoResp = {
  tutor_id: string;
  nome: string;
  telefone: string;
  animais: Animal[];
};

export function MeuAnimalPage() {
  const [telefone, setTelefone] = useState("");
  const [pin, setPin] = useState("");
  const [dados, setDados] = useState<AcessoResp | null>(null);
  const [erro, setErro] = useState("");

  const telDigitos = soDigitosTelefone(telefone);
  const telOk = telefoneEntradaValida(telefone);
  const pinOk = pin.trim().length >= 4;
  const podeEntrar = telOk && pinOk;

  async function onAcesso(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setDados(null);
    if (!podeEntrar) {
      setErro(
        !telOk
          ? "Telefone: use 10 a 15 dígitos (sem letras)"
          : "PIN deve ter pelo menos 4 caracteres",
      );
      return;
    }
    try {
      const body = await api<AcessoResp>("/tutor/acesso", {
        method: "POST",
        body: JSON.stringify({
          telefone: telDigitos,
          pin: pin.trim(),
        }),
      });
      setDados(body);
    } catch (err) {
      const status = (err as { status?: number }).status;
      setErro(
        status === 429
          ? "Muitas tentativas; aguarde um minuto"
          : "Telefone ou PIN inválidos",
      );
    }
  }

  return (
    <section className="tutor">
      <p className="tutor__marca">Fila Virtual</p>
      <header className="page__header">
        <h2>Meu animal</h2>
      </header>
      <p className="muted">Acesso com telefone e PIN</p>

      <form className="painel" onSubmit={(e) => void onAcesso(e)}>
        <label>
          Telefone
          <input
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
            inputMode="numeric"
            autoComplete="tel"
            maxLength={18}
          />
        </label>
        <label>
          PIN
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            required
            minLength={4}
            autoComplete="one-time-code"
          />
        </label>
        <button
          type="submit"
          disabled={!podeEntrar}
          aria-describedby={podeEntrar ? undefined : "meu-animal-hint"}
          title={
            podeEntrar
              ? undefined
              : "Preencha telefone válido (10 a 15 dígitos, sem letras) e PIN de 4+ caracteres"
          }
        >
          Entrar
        </button>
        {!podeEntrar ? (
          <p id="meu-animal-hint" className="muted form-hint">
            Informe telefone (10 a 15 dígitos, sem letras) e PIN com 4 ou mais caracteres.
          </p>
        ) : null}
      </form>

      {erro ? <p className="flash flash--erro">{erro}</p> : null}

      {dados ? (
        <div>
          <h3>{dados.nome}</h3>
          <p className="muted">{dados.telefone}</p>
          {dados.animais.length === 0 ? (
            <p className="muted">Nenhum animal cadastrado</p>
          ) : (
            <ul className="meu-animal__lista">
              {dados.animais.map((a) => (
                <li key={a.id} className="meu-animal__item">
                  <strong>{a.nome}</strong>
                  {rotuloEspecie(a.especieFila)}
                  {a.especieDetalhe ? ` / ${a.especieDetalhe}` : ""} ·{" "}
                  {rotuloPorte(a.porte)}
                  {a.raca ? ` · ${a.raca}` : ""}
                  {a.sexo ? ` · ${rotuloSexo(a.sexo)}` : ""}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </section>
  );
}
