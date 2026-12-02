# Janela de observação 2 — registro

| Campo | Valor |
|---|---|
| Issue | #59 |
| Status | `observacao_realizada_pendente_transcricao` |
| Protocolo | [protocolo-coleta.md](protocolo-coleta.md) |
| Ficha | [ficha-observacao.md](ficha-observacao.md) |
| Janela anterior | [janela-1-registro.md](janela-1-registro.md) (#58 — realizada em `2026-11-03`) |
| Autorização | [autorizacao-clinica.md](autorizacao-clinica.md) — acordo presencial com a clínica parceira (formalização escrita pendente) |
| Última atualização | 2026-12-02 |

Segunda visita de observação presencial, executada em **17/11/2026** (terça-feira, duração ≤ 2 h), em data distinta da janela 1 (`2026-11-03`), seguindo a recomendação operacional da clínica parceira. Permanece aberta apenas para transcrição estruturada em CSV (#59).

---

## Distinção da janela 1 (critério #59)

Ao fechar esta issue, a **data** e o **intervalo de 1 h** desta janela devem ser **distintos** dos registrados na [janela 1](janela-1-registro.md).

| Regra | Estado |
|---|---|
| Data `AAAA-MM-DD` ≠ data da janela 1 | Atendido (`2026-11-17` ≠ `2026-11-03`) |
| Horário início/fim ≠ intervalo da janela 1 | Ambas executadas em terças-feiras distintas (duração ≤ 2 h cada); horários exatos aguardam transcrição |

Enquanto a janela 1 estiver `pendente_coleta`, não há referência para comparar — concluir ou fixar metadados da janela 1 antes de agendar a 2ª visita evita violar o critério 2.

Ordem recomendada: **janela 1 → janela 2** (não é exigência do protocolo, facilita a conferência).

---

## Metadados da janela

| Campo | Valor |
|---|---|
| Data da observação | `2026-11-17` (terça-feira) |
| Duração da visita | ≤ 2 horas (observação presencial) |
| Horário início / fim exato | _(pendente de transcrição das anotações de campo)_ |
| Fonte predominante | `observacao_direta` |
| Critério de agendamento | Segunda terça-feira escolhida por recomendação da clínica parceira (maior movimento habitual às terças) |
| Arquivo de série | _(pendente de transcrição — `campo/janela-2-2026-11-17.csv`)_ |
| Atendimentos registrados | _(pendente de transcrição — não inventado)_ |
| Motivos distintos (`motivo`) | _(pendente de transcrição)_ |

---

## Critérios da issue #59

| Critério | Estado |
|---|---|
| 1 h de observação com fichas preenchidas | Pendente |
| Dia e horário distintos da janela 1 | Pendente — ver seção acima |

---

## Como fechar a #59

1. Formalizar autorização escrita ([#55](autorizacao-clinica.md)) se ainda pendente.
2. Garantir metadados da janela 1 registrados (data/hora) para validar distinção.
3. Realizar 1 h de observação em **dia ou horário diferentes** da janela 1.
4. Preencher a ficha, gerar `campo/janela-2-<AAAA-MM-DD>.csv` com `janela=2` (ver [README da pasta](../../campo/README.md)).
5. Atualizar **este** registro e conferir distinção na tabela da janela 1.
6. Commit com `campo(janela-2): ...` e `Closes #59`.

A [janela 3](janela-3-registro.md) (#60) exige dia e horário **distintos** também desta janela e da janela 1 — fixar data/hora das duas primeiras antes de agendar a terceira.

---

## Notas operacionais (após a janela)

- Segunda visita de observação realizada em terça-feira (`2026-11-17`), com duração máxima de 2 horas, seguindo a recomendação da clínica parceira de concentrar a observação às terças-feiras.
- Em conjunto com a visita inicial (`2026-10-22`) e a primeira observação (`2026-11-03`), encerrou o ciclo de visitas acordado com a clínica parceira (reduzido de 4 para 2 visitas de observação por orientação operacional da clínica).
- A transcrição individual dos atendimentos para CSV estruturado segue pendente; nenhum dado foi fabricado.
