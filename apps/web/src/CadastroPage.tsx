import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { api } from "./api";
import { soDigitosTelefone, telefoneEntradaValida } from "./telefone";
import {
  OPCOES_ESPECIE,
  OPCOES_PORTE,
  TIPOS_ATENDIMENTO,
  rotuloEspecie,
  rotuloPorte,
  rotuloTipo,
} from "./rotulos";

type Aba = "tutor" | "animal" | "peso" | "termo" | "agenda";

type Tutor = {
  id: string;
  nome: string;
  telefone: string;
  pinAcesso?: string;
};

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

type Agendamento = {
  id: string;
  animalId: string;
  tipo: string;
  inicioEm: string;
  duracaoMinutos: number;
  estado: string;
};

type Peso = {
  id: string;
  animalId: string;
  kg: number;
  medidoEm: string;
};

const perfilEquipe = { perfil: "recepcao" as const };

const ABAS: { id: Aba; rotulo: string }[] = [
  { id: "tutor", rotulo: "Tutor" },
  { id: "animal", rotulo: "Animal" },
  { id: "peso", rotulo: "Peso" },
  { id: "termo", rotulo: "Termo" },
  { id: "agenda", rotulo: "Agenda" },
];

function hojeLocalIso(): string {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function CadastroPage() {
  const [aba, setAba] = useState<Aba>("tutor");
  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [animais, setAnimais] = useState<Animal[]>([]);
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [pesos, setPesos] = useState<Peso[]>([]);
  const [msg, setMsg] = useState("");
  const [erro, setErro] = useState("");
  const [pinCriado, setPinCriado] = useState<string | null>(null);

  const [tutorNome, setTutorNome] = useState("");
  const [tutorTel, setTutorTel] = useState("");

  const [animalTutorId, setAnimalTutorId] = useState("");
  const [animalNome, setAnimalNome] = useState("");
  const [especieFila, setEspecieFila] = useState("cao");
  const [especieDetalhe, setEspecieDetalhe] = useState("");
  const [porte, setPorte] = useState("medio");
  const [sexo, setSexo] = useState("");
  const [castrado, setCastrado] = useState(false);
  const [raca, setRaca] = useState("");
  const [nascidoEm, setNascidoEm] = useState("");

  const [pesoAnimalId, setPesoAnimalId] = useState("");
  const [pesoKg, setPesoKg] = useState("10");

  const [termoTutorId, setTermoTutorId] = useState("");
  const [termoAnimalId, setTermoAnimalId] = useState("");
  const [termoFinalidade, setTermoFinalidade] = useState(
    "consulta e procedimentos ambulatoriais",
  );

  const [agendaAnimalId, setAgendaAnimalId] = useState("");
  const [agendaTipo, setAgendaTipo] = useState<string>("cirurgia");
  const [agendaInicio, setAgendaInicio] = useState("");
  const [agendaDuracao, setAgendaDuracao] = useState("60");

  const carregar = useCallback(async () => {
    const [t, a, g] = await Promise.all([
      api<Tutor[]>("/tutores", perfilEquipe),
      api<Animal[]>("/animais", perfilEquipe),
      api<Agendamento[]>("/agendamentos", perfilEquipe),
    ]);
    setTutores(t);
    setAnimais(a);
    setAgendamentos(g);
  }, []);

  useEffect(() => {
    void carregar().catch(() => setErro("Falha ao carregar cadastros"));
  }, [carregar]);

  useEffect(() => {
    if (!animalTutorId && tutores[0]) setAnimalTutorId(tutores[0].id);
    if (!termoTutorId && tutores[0]) setTermoTutorId(tutores[0].id);
  }, [tutores, animalTutorId, termoTutorId]);

  useEffect(() => {
    if (!pesoAnimalId && animais[0]) setPesoAnimalId(animais[0].id);
    if (!agendaAnimalId && animais[0]) setAgendaAnimalId(animais[0].id);
  }, [animais, pesoAnimalId, agendaAnimalId]);

  const animaisDoTutorTermo = useMemo(
    () => animais.filter((a) => a.tutorId === termoTutorId),
    [animais, termoTutorId],
  );

  useEffect(() => {
    if (!termoTutorId) return;
    if (
      termoAnimalId &&
      !animaisDoTutorTermo.some((a) => a.id === termoAnimalId)
    ) {
      setTermoAnimalId(animaisDoTutorTermo[0]?.id ?? "");
      return;
    }
    if (!termoAnimalId && animaisDoTutorTermo[0]) {
      setTermoAnimalId(animaisDoTutorTermo[0].id);
    }
  }, [termoTutorId, animaisDoTutorTermo, termoAnimalId]);

  const hojeIso = hojeLocalIso();

  useEffect(() => {
    if (!pesoAnimalId) {
      setPesos([]);
      return;
    }
    void api<Peso[]>(`/animais/${pesoAnimalId}/pesos`, perfilEquipe)
      .then(setPesos)
      .catch(() => setPesos([]));
  }, [pesoAnimalId]);

  function nomeTutor(id: string): string {
    return tutores.find((t) => t.id === id)?.nome ?? id.slice(0, 8);
  }

  function nomeAnimal(id: string): string {
    return animais.find((a) => a.id === id)?.nome ?? id.slice(0, 8);
  }

  function atalhoGrande() {
    setPorte("grande");
    setEspecieFila("silvestre");
    if (!especieDetalhe.trim()) setEspecieDetalhe("cavalo");
  }

  async function onTutor(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setMsg("");
    setPinCriado(null);
    const nome = tutorNome.trim();
    if (!nome) {
      setErro("Informe o nome do tutor");
      return;
    }
    if (!telefoneEntradaValida(tutorTel)) {
      setErro("Telefone: use 10 a 15 dígitos (sem letras)");
      return;
    }
    const tel = soDigitosTelefone(tutorTel);
    try {
      const tutor = await api<Tutor>("/tutores", {
        method: "POST",
        ...perfilEquipe,
        body: JSON.stringify({
          nome,
          telefone: tel,
        }),
      });
      setTutorNome("");
      setTutorTel("");
      setAnimalTutorId(tutor.id);
      setTermoTutorId(tutor.id);
      setPinCriado(tutor.pinAcesso ?? null);
      setMsg(
        tutor.pinAcesso
          ? `Tutor cadastrado. PIN de acesso: ${tutor.pinAcesso}`
          : "Tutor cadastrado",
      );
      await carregar();
    } catch (err) {
      setErro(
        err instanceof Error
          ? err.message
          : "Falha ao cadastrar tutor (telefone obrigatório)",
      );
    }
  }

  async function onAnimal(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setMsg("");
    const nome = animalNome.trim();
    if (!nome) {
      setErro("Informe o nome do animal");
      return;
    }
    try {
      const animal = await api<Animal>("/animais", {
        method: "POST",
        ...perfilEquipe,
        body: JSON.stringify({
          tutor_id: animalTutorId,
          nome,
          especie_fila: especieFila,
          especie_detalhe: especieDetalhe.trim() || null,
          porte: porte.trim(),
          sexo: sexo || null,
          castrado,
          raca: raca.trim() || null,
          nascido_em: nascidoEm ? new Date(nascidoEm).toISOString() : null,
        }),
      });
      setAnimalNome("");
      setEspecieDetalhe("");
      setRaca("");
      setNascidoEm("");
      setPesoAnimalId(animal.id);
      setAgendaAnimalId(animal.id);
      if (animal.tutorId === termoTutorId) {
        setTermoAnimalId(animal.id);
      }
      setMsg(
        porte === "grande"
          ? "Grande cadastrado (entrada só por agenda)"
          : "Animal cadastrado",
      );
      await carregar();
    } catch (err) {
      setErro(
        err instanceof Error
          ? err.message
          : "Falha ao cadastrar animal (grande exige silvestre + detalhe)",
      );
    }
  }

  async function onPeso(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setMsg("");
    try {
      await api(`/animais/${pesoAnimalId}/pesos`, {
        method: "POST",
        ...perfilEquipe,
        body: JSON.stringify({ kg: Number(pesoKg) }),
      });
      setMsg("Peso registrado");
      const lista = await api<Peso[]>(
        `/animais/${pesoAnimalId}/pesos`,
        perfilEquipe,
      );
      setPesos(lista);
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : "Falha ao registrar peso",
      );
    }
  }

  async function onTermo(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setMsg("");
    const finalidade = termoFinalidade.trim();
    if (!finalidade) {
      setErro("Informe a finalidade do termo");
      return;
    }
    try {
      if (!termoAnimalId) {
        setErro("Selecione o animal do tutor");
        return;
      }
      await api("/termos", {
        method: "POST",
        ...perfilEquipe,
        body: JSON.stringify({
          tutor_id: termoTutorId,
          animal_id: termoAnimalId,
          finalidade,
        }),
      });
      setMsg("Termo registrado");
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : "Falha ao registrar termo",
      );
    }
  }

  async function onAgenda(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setMsg("");
    const inicioData = new Date(agendaInicio);
    if (
      Number.isNaN(inicioData.getTime()) ||
      inicioData.getTime() < Date.now() - 15 * 60 * 1000
    ) {
      setErro("Início não pode ser mais de 15 min no passado");
      return;
    }
    try {
      await api("/agendamentos", {
        method: "POST",
        ...perfilEquipe,
        body: JSON.stringify({
          animal_id: agendaAnimalId,
          tipo: agendaTipo,
          inicio_em: inicioData.toISOString(),
          duracao_minutos: Number(agendaDuracao),
        }),
      });
      setMsg("Agendamento criado");
      await carregar();
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : "Falha ao criar agendamento",
      );
    }
  }

  const grandes = animais.filter((a) => a.porte === "grande");

  return (
    <section className="page">
      <header className="page__header">
        <h2>Cadastro</h2>
        <p className="muted">Prontuário simulado</p>
      </header>

      {pinCriado ? (
        <div className="flash flash--pin" role="status">
          <span>
            Guarde o PIN do tutor: <strong>{pinCriado}</strong> (só aparece agora)
          </span>
          <button
            type="button"
            className="ghost flash--pin__fechar"
            aria-label="Fechar aviso do PIN"
            onClick={() => setPinCriado(null)}
          >
            ×
          </button>
        </div>
      ) : null}
      {msg ? <p className="flash flash--ok">{msg}</p> : null}
      {erro ? <p className="flash flash--erro">{erro}</p> : null}

      <div className="abas" role="tablist" aria-label="Seções do cadastro">
        {ABAS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={aba === item.id}
            onClick={() => setAba(item.id)}
          >
            {item.rotulo}
          </button>
        ))}
      </div>

      <div className="cadastro-layout">
        <div>
          {aba === "tutor" ? (
            <form className="painel" onSubmit={(e) => void onTutor(e)}>
              <h3>Tutor</h3>
              <label>
                Nome
                <input
                  value={tutorNome}
                  onChange={(e) => setTutorNome(e.target.value)}
                  required
                />
              </label>
              <label>
                Telefone (obrigatório)
                <input
                  value={tutorTel}
                  onChange={(e) => setTutorTel(e.target.value)}
                  required
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={18}
                />
              </label>
              <button type="submit">Salvar tutor</button>
            </form>
          ) : null}

          {aba === "animal" ? (
            <form className="painel" onSubmit={(e) => void onAnimal(e)}>
              <h3>Animal</h3>
              <p>
                <button type="button" className="ghost" onClick={atalhoGrande}>
                  Atalho: grande (silvestre + detalhe)
                </button>
              </p>
              <label>
                Tutor
                <select
                  value={animalTutorId}
                  onChange={(e) => setAnimalTutorId(e.target.value)}
                  required
                >
                  {tutores.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Nome
                <input
                  value={animalNome}
                  onChange={(e) => setAnimalNome(e.target.value)}
                  required
                />
              </label>
              <label>
                Espécie (fila)
                <select
                  value={especieFila}
                  onChange={(e) => setEspecieFila(e.target.value)}
                >
                  {OPCOES_ESPECIE.map((e) => (
                    <option key={e} value={e}>
                      {rotuloEspecie(e)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Detalhe (obrigatório se grande: cavalo, boi…)
                <input
                  value={especieDetalhe}
                  onChange={(e) => setEspecieDetalhe(e.target.value)}
                  required={porte === "grande"}
                />
              </label>
              <label>
                Porte
                <select
                  value={porte}
                  onChange={(e) => setPorte(e.target.value)}
                >
                  {OPCOES_PORTE.map((p) => (
                    <option key={p} value={p}>
                      {rotuloPorte(p)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Sexo
                <select value={sexo} onChange={(e) => setSexo(e.target.value)}>
                  <option value="">—</option>
                  <option value="macho">Macho</option>
                  <option value="femea">Fêmea</option>
                  <option value="nao_informado">Não informado</option>
                </select>
              </label>
              <label className="check">
                <input
                  type="checkbox"
                  checked={castrado}
                  onChange={(e) => setCastrado(e.target.checked)}
                />
                Castrado
              </label>
              <label>
                Raça
                <input
                  value={raca}
                  onChange={(e) => setRaca(e.target.value)}
                />
              </label>
              <label>
                Nascido em
                <input
                  type="date"
                  value={nascidoEm}
                  max={hojeIso}
                  onChange={(e) => setNascidoEm(e.target.value)}
                />
              </label>
              <button
                type="submit"
                disabled={!animalTutorId}
                aria-describedby={animalTutorId ? undefined : "animal-submit-hint"}
                title={animalTutorId ? undefined : "Cadastre ou selecione um tutor"}
              >
                Salvar animal
              </button>
              {!animalTutorId ? (
                <p id="animal-submit-hint" className="muted form-hint">
                  Cadastre ou selecione um tutor para habilitar o envio.
                </p>
              ) : null}
            </form>
          ) : null}

          {aba === "peso" ? (
            <form className="painel" onSubmit={(e) => void onPeso(e)}>
              <h3>Peso</h3>
              <label>
                Animal
                <select
                  value={pesoAnimalId}
                  onChange={(e) => setPesoAnimalId(e.target.value)}
                  required
                >
                  {animais.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nome} ({nomeTutor(a.tutorId)})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Kg
                <input
                  type="number"
                  min={0.01}
                  step={0.01}
                  value={pesoKg}
                  onChange={(e) => setPesoKg(e.target.value)}
                  required
                />
              </label>
              <button
                type="submit"
                disabled={!pesoAnimalId}
                aria-describedby={pesoAnimalId ? undefined : "peso-submit-hint"}
                title={pesoAnimalId ? undefined : "Cadastre ou selecione um animal"}
              >
                Registrar peso
              </button>
              {!pesoAnimalId ? (
                <p id="peso-submit-hint" className="muted form-hint">
                  Cadastre ou selecione um animal para registrar peso.
                </p>
              ) : null}
              {pesos.length > 0 ? (
                <ul className="agenda-lista">
                  {pesos.map((p) => (
                    <li key={p.id}>
                      {p.kg} kg · {new Date(p.medidoEm).toLocaleString()}
                    </li>
                  ))}
                </ul>
              ) : null}
            </form>
          ) : null}

          {aba === "termo" ? (
            <form className="painel" onSubmit={(e) => void onTermo(e)}>
              <h3>Termo de consentimento</h3>
              <label>
                Tutor
                <select
                  value={termoTutorId}
                  onChange={(e) => setTermoTutorId(e.target.value)}
                  required
                >
                  {tutores.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Animal
                <select
                  value={termoAnimalId}
                  onChange={(e) => setTermoAnimalId(e.target.value)}
                  required
                >
                  {animaisDoTutorTermo.length === 0 ? (
                    <option value="">Cadastre um animal deste tutor</option>
                  ) : null}
                  {animaisDoTutorTermo.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nome}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Finalidade
                <input
                  value={termoFinalidade}
                  onChange={(e) => setTermoFinalidade(e.target.value)}
                  required
                />
              </label>
              <button
                type="submit"
                disabled={!termoTutorId || !termoAnimalId}
                aria-describedby={
                  termoTutorId && termoAnimalId ? undefined : "termo-submit-hint"
                }
                title={
                  termoTutorId && termoAnimalId
                    ? undefined
                    : "Selecione tutor e animal deste tutor"
                }
              >
                Registrar termo
              </button>
              {!termoTutorId || !termoAnimalId ? (
                <p id="termo-submit-hint" className="muted form-hint">
                  Selecione um tutor com animal cadastrado para registrar termo.
                </p>
              ) : null}
            </form>
          ) : null}

          {aba === "agenda" ? (
            <form className="painel" onSubmit={(e) => void onAgenda(e)}>
              <h3>Agendamento (grandes / cirurgia)</h3>
              {grandes.length > 0 ? (
                <p className="aviso">
                  Grandes na agenda: {grandes.map((a) => a.nome).join(", ")}
                </p>
              ) : null}
              <label>
                Animal
                <select
                  value={agendaAnimalId}
                  onChange={(e) => setAgendaAnimalId(e.target.value)}
                  required
                >
                  {animais.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.porte === "grande" ? "★ " : ""}
                      {a.nome} · {rotuloEspecie(a.especieFila)}
                      {a.especieDetalhe ? `/${a.especieDetalhe}` : ""} ·{" "}
                      {rotuloPorte(a.porte)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Tipo
                <select
                  value={agendaTipo}
                  onChange={(e) => setAgendaTipo(e.target.value)}
                >
                  {TIPOS_ATENDIMENTO.map((t) => (
                    <option key={t} value={t}>
                      {rotuloTipo(t)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Início
                <input
                  type="datetime-local"
                  value={agendaInicio}
                  onChange={(e) => setAgendaInicio(e.target.value)}
                  required
                />
              </label>
              <label>
                Duração (min)
                <input
                  type="number"
                  min={1}
                  max={480}
                  value={agendaDuracao}
                  onChange={(e) => setAgendaDuracao(e.target.value)}
                  required
                />
              </label>
              <button
                type="submit"
                disabled={!agendaAnimalId}
                aria-describedby={agendaAnimalId ? undefined : "agenda-submit-hint"}
                title={agendaAnimalId ? undefined : "Cadastre ou selecione um animal"}
              >
                Criar agendamento
              </button>
              {!agendaAnimalId ? (
                <p id="agenda-submit-hint" className="muted form-hint">
                  Cadastre ou selecione um animal para agendar.
                </p>
              ) : null}
            </form>
          ) : null}
        </div>

        <aside className="lista-lateral">
          {aba === "tutor" || aba === "termo" ? (
            <>
              <h3>Tutores ({tutores.length})</h3>
              <ul>
                {tutores.map((t) => (
                  <li key={t.id}>
                    {t.nome} · {t.telefone}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {aba === "animal" || aba === "peso" ? (
            <>
              <h3>Animais ({animais.length})</h3>
              <ul>
                {animais.map((a) => (
                  <li key={a.id}>
                    {a.porte === "grande" ? "★ " : ""}
                    {a.nome} · {rotuloEspecie(a.especieFila)}
                    {a.especieDetalhe ? `/${a.especieDetalhe}` : ""} ·{" "}
                    {rotuloPorte(a.porte)} · {nomeTutor(a.tutorId)}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {aba === "agenda" ? (
            <>
              <h3>Agendamentos ({agendamentos.length})</h3>
              <ul>
                {agendamentos.map((g) => {
                  const animal = animais.find((a) => a.id === g.animalId);
                  const ehGrande = animal?.porte === "grande";
                  return (
                    <li key={g.id}>
                      {ehGrande ? "★ " : ""}
                      {nomeAnimal(g.animalId)} · {rotuloTipo(g.tipo)} ·{" "}
                      {new Date(g.inicioEm).toLocaleString()} ·{" "}
                      {g.duracaoMinutos} min · {g.estado}
                    </li>
                  );
                })}
              </ul>
            </>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
