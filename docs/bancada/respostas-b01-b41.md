# Respostas à bancada cruzada — itens B01–B41

**Origem do relatório:** Empresa Mocha, 27/11/2026 — [Google Doc](https://docs.google.com/document/d/1zSd69M6S7xiH1fv_SsYiXU7tcs6AP3SNvAhZdi9BMvw/edit?usp=sharing)  
**Sistema avaliado:** `fila-virtual-lemon.vercel.app`  
**Critérios:** [SRS](../requirements/srs.md), [backlog v0.1](../requirements/backlog.md), [casos de uso](../requirements/casos-de-uso.md), [manual de bancada](../manual-bancada.md)

**Resumo:** 23 acatados · 5 contestados · 13 fora do escopo declarado

---

## Legenda

| Classificação | Significado |
|---|---|
| **Acatado** | Defeito válido face ao nosso escopo/Must; correção prevista ou feita no código |
| **Contestado** | Comportamento conforme requisito, limitação documentada ou interpretação divergente sem violação do SRS |
| **Fora do escopo** | Pertence a módulo não prometido na v0.1 (W-04, prontuário, PIN, refinamento estético Could) |

---

## SEVERIDADE ALTA

### B01 — SSE bloqueado por CORS

- **Relato:** `/fila/stream` sem `Access-Control-Allow-Origin`; polling a cada 5 s e “Atualizando…” piscando.
- **Classificação:** **Acatado**
- **Fundamento:** RNF-02 exige reflexo da fila em ≤ 5 s; o contrato inclui SSE ([`fila-stream.ts`](../../apps/api/src/routes/fila-stream.ts)). Com `reply.hijack()`, os headers do plugin CORS não entram na resposta.
- **Ação:** Incluir origem permitida no `writeHead` do stream, alinhado a [`cors-origins.ts`](../../apps/api/src/cors-origins.ts).

### B02 — Autenticação só `x-perfil`

- **Relato:** Qualquer cliente com header `recepcao`/`veterinario` controla a API; `/historico` e `/fila/estado` abertos.
- **Classificação:** **Contestado**
- **Fundamento:** Na v0.1 a bancada documenta identidade por [`x-perfil`](../manual-bancada.md). RNF-07 exige 401/403 por perfil, não JWT com senha. `GET /fila/estado` é necessário para tutor e painel sem credencial (link com token na rota do tutor).

### B03 — Porte Grande no walk-in

- **Relato:** Cão grande entrou pela fila walk-in; contradiz RF-03.
- **Classificação:** **Acatado**
- **Fundamento:** RF-03: grandes só por agenda/check-in, não walk-in. UI do diálogo já omitia `grande`; formulário “Ingresso sem cadastro” e `POST /atendimentos` aceitavam.
- **Ação:** Bloquear `porte: grande` na API e remover opção no formulário inferior.

### B04 — Isolamento “sem cadastro” vira sempre Cão

- **Relato:** Botão “+” em Isolamento não pergunta espécie.
- **Classificação:** **Acatado**
- **Fundamento:** RF-01 exige espécie no ingresso. `especieDaColuna("isolamento")` retornava `"cao"` fixo.
- **Ação:** Campo espécie no diálogo de isolamento walk-in.

### B05 — Estimativa errada / absurda

- **Relato:** Faixa idêntica para todos; depois de atendimento longo, minutos de milhares.
- **Classificação:** **Acatado**
- **Fundamento:** Fallback 45–70 com série vazia; atendimento aberto acumula minutos decorridos sem teto no recálculo; UC-05 E1/E2 — duração suspeita deve ser filtrada antes de contaminar F1.
- **Ação:** Teto de minutos decorridos na simulação; marcar suspeita e não incorporar à série quando não há referência de p90.

### B06 — Isolamento duplicado em Cães/Gatos e coluna Isolamento

- **Relato:** `startsWith('gato:')` inclui `gato:isolamento`.
- **Classificação:** **Acatado**
- **Fundamento:** RF-02: caso isolado não deve aparecer na fila comum da espécie.
- **Ação:** Filtrar subfilas `*:isolamento` das colunas por espécie.

### B07 — Posição repetida na coluna

- **Relato:** Várias posições “1” na mesma coluna.
- **Classificação:** **Acatado**
- **Fundamento:** Posição por subfila está correta; a UI achata listas sem rótulo.
- **Ação:** Exibir chave da subfila ou agrupar visualmente.

### B08 — Encerrar com fim +1 min

- **Relato:** `horario_fim = now + 60s`.
- **Classificação:** **Acatado**
- **Fundamento:** Distorce RF-07/UC-05; evidência em [`VeterinarioPage.tsx`](../../apps/web/src/VeterinarioPage.tsx).
- **Ação:** Enviar `horario_fim` real (`now`).

### B09 — Emergência em duas chamadas na recepção

- **Relato:** Checkbox emergência no “+”; 403 na 2ª chamada gera falsa falha e duplicata.
- **Classificação:** **Acatado**
- **Fundamento:** RF-05 e UC-03 E1: só veterinário classifica emergência.
- **Ação:** Remover emergência do diálogo da recepção.

---

## SEVERIDADE MÉDIA

### B10 — Erro “HTTP 409”

- **Classificação:** **Acatado** — `api.ts` ignora `mensagem` do corpo; estilo de erro no veterinário.
- **Ação:** Parser de erro + classes distintas para sucesso/erro.

### B11 — Botões chamar com vaga cheia

- **Classificação:** **Acatado** — Recepção já desabilita; veterinário não.
- **Ação:** Desabilitar “Chamar …” quando `ocupados >= capacidade`.

### B12 — PATCH vagas a cada tecla

- **Classificação:** **Acatado** (parcial) — race condition real; teto de 31 vagas fora do SRS.
- **Ação:** PATCH ao confirmar (blur/Enter), não por tecla.

### B13 — Erro de validação atrás do modal

- **Classificação:** **Acatado** — mensagem fora do `<dialog>`.
- **Ação:** Erros dentro do diálogo “+”.

### B14 — Confirmação só no topo

- **Classificação:** **Contestado** — feedback existe (`msg`/`ultimo`); SRS não exige toast junto ao rodapé.

### B15 — PIN esconde sucesso nas outras abas

- **Classificação:** **Fora do escopo** — módulo cadastro/PIN não é piso Must; tutor acessa por link (RNF-07).

### B16 — Animal no tutor errado

- **Classificação:** **Fora do escopo** — cadastro auxiliar de bancada, não RF-01.

### B17 — Termo sem animal impossível

- **Classificação:** **Fora do escopo** — aba Termo fora do roteiro Must.

### B18 — Nome só espaços → mensagem de telefone

- **Classificação:** **Fora do escopo** — validação de cadastro tutor.

### B19 — Telefone com letras / sem limite

- **Classificação:** **Fora do escopo** — idem.

### B20 — Login telefone formatado vs dígitos

- **Classificação:** **Fora do escopo** — “Meu animal” não é canal oficial do tutor na v0.1.

### B21 — Peso só inteiro

- **Classificação:** **Fora do escopo** — cadastro prontuário.

### B22 — Data futura / sexo livre no animal

- **Classificação:** **Fora do escopo** — idem.

### B23 — Agenda passado / duração absurda

- **Classificação:** **Fora do escopo** — W-04; check-in de agenda cobre RF-03 para grandes, não ERP de agenda.

### B24 — Texto 20 min após recusar localização

- **Classificação:** **Contestado** — passo 2 explícito do critério de aceitação de RF-09 no [backlog](../requirements/backlog.md).

### B25 — Notificação repetida a cada poll

- **Classificação:** **Acatado** — `Notification` a cada 15 s viola intenção de RNF-03 (reenvio em 3 min por segundo canal).
- **Ação:** Uma notificação por ciclo de acionamento.

### B26 — Erros silenciosos no tutor

- **Classificação:** **Acatado**
- **Ação:** `catch` com mensagem ao usuário em recusar / estou a caminho.

### B27 — `#/tutor/` em branco

- **Classificação:** **Acatado**
- **Ação:** Página orientando uso do link da recepção.

### B28 — Histórico: dia UTC / dia inválido 200

- **Classificação:** **Acatado** — RF-10 histórico **do dia**; filtro inválido deve 422.
- **Ação:** Data local padrão; validar `dia`.

### B29 — Só hora, sem data

- **Classificação:** **Acatado**
- **Ação:** `DD/MM HH:MM` quando não for hoje.

### B30 — Estimativa em “em atendimento”

- **Classificação:** **Acatado**
- **Ação:** Rótulo “Em atendimento” sem faixa de espera.

---

## SEVERIDADE BAIXA / VISUAL / PRIVACIDADE

### B31 — Fonte gigante “Nenhum atendimento”

- **Classificação:** **Fora do escopo** — RF-18 Painel TV é Could; ajuste tipográfico não é Must.

### B32 — Scroll no Painel TV

- **Classificação:** **Fora do escopo** — idem.

### B33 — Nome do tutor no painel público

- **Classificação:** **Acatado** — LGPD e boa prática de sala de espera; RF-01 não exige nome.
- **Ação:** Painel mostra código (e animal se houver), sem tutor.

### B34 — QR via api.qrserver.com

- **Classificação:** **Acatado** — token do tutor em terceiro (RNF-07).
- **Ação:** QR gerado no cliente.

### B35 — PIN sem rate limit / type=text

- **Classificação:** **Fora do escopo** — fluxo Meu animal / PIN.

### B36 — Sem confirmação e sem remover emergência

- **Classificação:** **Acatado** — UC-03 passo 2 (confirmação) e A2 (reclassificar); contrato já aceita `emergencia: false`.
- **Ação:** Confirmação em ações destrutivas; botão remover emergência.

### B37 — “Atualizando…” empurra layout

- **Classificação:** **Acatado**
- **Ação:** Área reservada no cabeçalho.

### B38 — Título “Sua vez na fila”

- **Classificação:** **Contestado** — RF-13 pede posição e faixa; ambos aparecem; título da página ≠ afirmação de vez imediata.

### B39 — Tempo inconsistente no veterinário

- **Classificação:** **Acatado** — estado local “0 min” vs servidor após reload.
- **Ação:** Usar `inicio_real` do snapshot.

### B40 — Botão desabilitado sem explicação

- **Classificação:** **Fora do escopo** — botão já impede envio; texto auxiliar não está no SRS.

### B41 — Minutos grandes sem formatar em horas

- **Classificação:** **Contestado** — RF-10 publica valores em minutos; formatação opcional não é critério Must.

---

## Rastreabilidade

Correções de código na janela de congelamento devem referenciar **CT-Bxx** no título do PR, conforme [scm-plan](../scm-plan.md).

> **Atualização pós-PR #94:** os itens B15–B23, B31–B32, B35 e B40 foram reclassificados como higiene de cadastro/prontuário simulado e polish opcional do painel em [reclassificacao-higiene.md](reclassificacao-higiene.md). B02, B24 e o ERP completo (W-04) permanecem inalterados.
