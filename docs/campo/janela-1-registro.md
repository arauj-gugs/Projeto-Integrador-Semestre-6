# Janela de observação 1 — registro

| Campo | Valor |
|---|---|
| Issue | #58 |
| Status | `observacao_realizada_pendente_transcricao` |
| Protocolo | [protocolo-coleta.md](protocolo-coleta.md) |
| Ficha | [ficha-observacao.md](ficha-observacao.md) |
| Autorização | [autorizacao-clinica.md](autorizacao-clinica.md) — acordo presencial com a clínica parceira (formalização escrita pendente) |
| Última atualização | 2026-12-02 |

A visita inicial/entrevista ocorreu em **22/10/2026** ([entrevista-2026-10.md](entrevista-2026-10.md)). Por recomendação operacional da clínica parceira, o plano de quatro janelas foi ajustado para **duas visitas de observação** em terças-feiras de maior movimento (**03/11/2026** e **17/11/2026**), com duração máxima de 2 h cada. Esta janela foi executada em **03/11/2026**, permanecendo pendente apenas a transcrição estruturada linha a linha para CSV (#58).

---

## Metadados da janela

| Campo | Valor |
|---|---|
| Data da observação | `2026-11-03` (terça-feira — início do mês) |
| Duração da visita | ≤ 2 horas (observação presencial) |
| Horário início / fim exato | _(pendente de transcrição das anotações de campo)_ |
| Fonte predominante | `observacao_direta` |
| Critério de agendamento | Recomendação da clínica parceira: terças-feiras — especialmente no início do mês — concentram maior movimento |
| Arquivo de série | _(pendente de transcrição — `campo/janela-1-2026-11-03.csv`)_ |
| Atendimentos registrados | _(pendente de transcrição — não inventado)_ |
| Motivos distintos (`motivo`) | _(pendente de transcrição)_ |

---

## Critérios da issue #58

| Critério | Estado |
|---|---|
| 1 h de observação com fichas preenchidas | Pendente — preencher [ficha](ficha-observacao.md) na clínica e transcrever para CSV |
| Dia e horário registrados | Pendente — atualizar tabela acima e o nome do arquivo em `campo/` |

---

## Como fechar a #58

1. Formalizar autorização escrita ([#55](autorizacao-clinica.md)) se ainda pendente.
2. Realizar 1 h de observação não participante na clínica parceira.
3. Preencher a ficha, gerar `campo/janela-1-<AAAA-MM-DD>.csv` (ver [README da pasta](../../campo/README.md)).
4. Atualizar **este** registro com data, horários, contagem e link para o CSV.
5. Commit com `campo(janela-1): ...` e `Closes #58`.

A [janela 2](janela-2-registro.md) (#59) exige dia e horário **distintos** desta janela — fixar data/hora aqui antes de agendar a segunda observação.

---

## Notas operacionais (após a janela)

- Visita realizada em terça-feira de início de mês (`2026-11-03`), conforme recomendação da clínica parceira de que terças-feiras no começo do mês concentram maior demanda.
- De fato confirmou-se movimento mais frequente no início de novembro em comparação a períodos mais calmos relatados na entrevista de 22/10.
- Duração da visita limitada a no máximo 2 horas para não interferir na rotina da recepção.
- Transcrição individual de cada atendimento para CSV estruturado permanece pendente; nenhum dado sintético foi inserido para substituir os registros reais.
