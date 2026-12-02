# Relatório de bancada cruzada — Sistema Empresa 01 (Mocha)

| Campo | Valor |
|---|---|
| Issue | [#69](https://github.com/arauj-gugs/Projeto-Integrador-Semestre-6/issues/69) |
| Empresa avaliadora | Empresa 02 — Fila Virtual (Lemon) |
| Sistema avaliado | Empresa 01 (Mocha) — `https://clinica-veterinaria-mocha.vercel.app` |
| API avaliada | `https://clinica-veterinaria-api-seven.vercel.app/api` |
| Período da bateria | 28–29/11/2026 |
| Executores | Gustavo Vieira (API, browser, espelho B01–B41) e Cleive dos Santos Costa (análise de usabilidade/UX nas telas de recepção, admin e tutor, 29/11/2026) |
| Relatório recíproco recebido | [Relatório Empresa Mocha sobre Empresa 02 (27/11/2026, 41 itens B01–B41)](https://docs.google.com/document/d/1zSd69M6S7xiH1fv_SsYiXU7tcs6AP3SNvAhZdi9BMvw/edit?usp=sharing) · [Nossas respostas B01–B41](respostas-b01-b41.md) |
| Resumo | **18 casos/achados** (**4 altos**, **9 médios**, **5 baixos**) + **4 cenários de borda** exercitados |

---

## 1. Abas, perfis e fluxos exercitados

- **Recepção / Fila:** Fila, Cadastro (agendamento, encaixe, check-in), Recursos, Avisos e Indicadores.
- **Detalhe do caso (`/recepcao/caso/:id`):** histórico de revisões de estimativa F1.
- **Perfil admin:** mesma shell da recepção (`admin@teste.fila`).
- **Tutor:** link público `/t/<token>`, consentimento de localização F2 e fluxo de autoentrada na fila (`tutor@teste.fila`).
- **Veterinário:** classificação de emergência, chamada de atendimento e reordenação via API (`veterinario@teste.fila`; arrastar fila na UI não foi exercitado).
- **Testes complementares na API:** autenticação/JWT, encaixe (`POST /walk-ins`), notificações e ordenação da fila.

**Dados de teste utilizados:** contas de bancada fornecidas pela outra equipe (`recepcao@teste.fila`, `veterinario@teste.fila`, `admin@teste.fila`, `tutor@teste.fila`, sem registro de senhas no repositório). Foram criadas entradas sintéticas na fila publicada durante os testes (duplicatas walk-in, emergência, chamada e autoentrada do tutor `#9`).

---

## 2. Casos de borda exercitados (4 cenários — mínimo exigido: 3)

| # | Categoria de borda | Caso(s) | Entrada / Condição exercitada | Resultado observado |
|---|---|---|---|---|
| **Borda 1** | Estado impossível / duplicidade ativa | **D04** | Envio repetido de `POST /walk-ins` para o mesmo `animal_id=7` já ativo na fila | API permitiu múltiplas entradas ativas (`#7` e `#8`) exibindo dois "Animal nº 7"; apenas a autoentrada do tutor bloqueou com `409`. |
| **Borda 2** | Permissão negada / segurança e recusa em estado avançado | **JWT** + **D08** | (a) Chamada à API publicada com JWT forjado usando o segredo padrão `change-me-in-production` visto no repositório; (b) clique em "Agora não" na localização quando o tutor já estava em status `CHAMADO` | (a) API respondeu corretamente `401` (produção usa segredo próprio); (b) tela do tutor exibiu estado contraditório `"você segue na fila"` até recarregar manualmente para `"É a sua vez!"`. |
| **Borda 3** | Entrada / duração extrema (outlier) | **D01**, **D02** | Atendimento com 7 dias entre check-in (`17/11`) e início (`24/11`, ~10.102 min) impactando F1 e fila ativa | Outlier contaminou indicadores (MAE `10.103 min`, `0%` na faixa p50–p90); pacientes em espera receberam `0,0 min` / `"até 1 min"` junto com `"Avisar agora?: Sim"`. |
| **Borda 4** | Entrada inválida / validação de formulário | **D16**, **D17** | Submissão de autoentrada do tutor sem redigitar pet vinculado e cadastro com códigos manuais `T-*` / `AN-*` | Validação nativa do browser (`"Preencha este campo"`) disparou de forma ambígua próxima ao seletor de espécie; cadastro não oferece busca por nome. |

---

## 3. Quadro resumo dos 18 casos/achados (D01–D18)

| ID | Severidade | Área / Feature | Resumo do achado | Origem |
|---|---|---|---|---|
| **D01** | Alta | Indicadores / F1 | MAE `10.103 min` e `0%` na faixa p50–p90 por falta de filtro de outlier; números sem legenda operacional | Gustavo + Cleive (2.6) |
| **D02** | Alta | Fila / F1 | Faixa `"até 1 min"` / `0,0 min` enquanto há atendimento aberto há dias + contradição `"Avisar agora?: Sim"` | Gustavo + Cleive (2.3) |
| **D03** | Alta | Fila / UI | Check-in e início mostram apenas `HH:MM` sem data, misturando casos de `17/11` e `24/11` como "de hoje" | Gustavo + Cleive |
| **D04** | Alta | API / Encaixe | `POST /walk-ins` permite várias entradas ativas para o mesmo `animal_id` (`#7` e `#8`) | Gustavo + Cleive |
| **D05** | Média | Recursos | Tela Recursos exibe veterinários e sala de isolamento como "Livres" mesmo com paciente em atendimento | Gustavo |
| **D06** | Média | F3 / Isolamento | Marcador "requer isolamento" não separa o animal da fila comum em coluna própria | Gustavo |
| **D07** | Média | Escopo / F3 | Fila única por design (apenas cão e gato; sem silvestre, cio ou porte) | Gustavo |
| **D08** | Média | Tutor / F2 | Recusar localização ("Agora não") já com status `CHAMADO` exibe `"você segue na fila"` até dar refresh | Gustavo |
| **D09** | Média | F2 / Avisos | Aviso ao tutor restrito ao canal `SIMULATOR` (sem segundo canal/push); texto `"20 min antes"` fixo no front | Gustavo |
| **D14** | Média | Fila / UX | Três fileiras de filtros em "pill" consomem quase toda a altura útil antes da lista (principalmente mobile) | Cleive (2.1) |
| **D15** | Média | Detalhe caso / UX | Histórico de estimativas expõe gatilhos em inglês (`WALK_IN`, `QUEUE_REORDERED`, `SERVICE_STARTED`), p50/p90 zerados e faixa "PREVISTO x REALIZADO" antes do início | Cleive (2.2) |
| **D16** | Média | Cadastro / UX | Agendamento, encaixe e check-in aparecem simultaneamente; exige códigos manuais (`T-*`, `AN-*`) sem busca | Cleive (2.4) |
| **D17** | Média | Tutor / UX | Autoentrada exige redigitar nome/espécie em vez de listar pets vinculados; validação nativa ambígua | Cleive (2.5) |
| **D10** | Baixa | API | Documentação OpenAPI exposta publicamente em `/docs` e `/openapi.json` | Gustavo |
| **D11** | Baixa | Fila / UI | Selo `"NORMAL"` em todas as linhas aparenta triagem clínica, sendo apenas ordem manual (`0–100`) | Gustavo |
| **D12** | Baixa | Fila / Privacidade | Sintomas digitados aparecem diretamente na fila da equipe (ex.: `"vômito, dor"`, `"teste duplicado"`) | Gustavo |
| **D13** | Baixa | Tempo real | Atualização por polling a cada `20 s`, sem SSE (acima da meta de ≤ 5 s do RNF-02) | Gustavo |
| **D18** | Baixa | Avisos / UX | Menu "Avisos" abre fila de falhas de notificação (`"0 ações pendentes"`), rótulo pouco claro | Cleive (2.6) |

---

## 4. Detalhamento por severidade

### Severidade Alta

#### D01 — [Indicadores / F1] Erro de estimativa fora da curva e métricas sem legenda

- **Descrição:** MAE de `10.103 min`, erro assinado de `+10.103 min` e `0%` dentro da faixa p50–p90 na tela de Indicadores. Um atendimento ficou dias entre o check-in (`17/11`) e o início (`24/11`), e a espera real (~`10.102 min`) entrou na métrica sem tratamento de outlier.
- **Usabilidade (Cleive, 2.6):** os indicadores são exibidos sem legenda operacional, dificultando interpretar que ação tomar no dia a dia da clínica.

#### D02 — [Fila / F1] Faixa zerada (`0,0 min` / `"até 1 min"`) contradizendo `"Avisar agora?: Sim"`

- **Descrição:** Com dois veterinários ativos e outro paciente em atendimento há dias, o motor zera o tempo restante do atendimento aberto após ultrapassar p50 (lógica `max(0, p50 − decorrido)`), exibindo `"até 1 min"` ou `0,0 min` para quem ainda aguarda.
- **Usabilidade (Cleive, 2.3):** em algumas linhas a fila mostra `"Avisar agora?: Sim"` junto com espera zerada — mensagem contraditória para a operação (alinhada ao defeito `E2E-03` da própria equipe).

#### D03 — [Fila / UI] Horários exibidos sem data (`HH:MM`)

- **Descrição:** Check-in e início de atendimento mostram apenas hora (`HH:MM`), sem data. Casos de `17/11` e `24/11` misturados aparentam ser "de hoje", dificultando distinguir a fila operacional de resíduos de teste no painel admin (mesmo padrão apontado contra nosso sistema no item B29).

#### D04 — [API / Encaixe] `POST /walk-ins` permite duplicatas ativas para o mesmo animal

- **Descrição:** Reproduzido repetidamente enviando `POST /walk-ins` para o mesmo `animal_id=7`, criando entradas ativas `#7` e `#8` simultâneas na fila (dois registros "Animal nº 7"). A autoentrada do tutor bloqueia duplicata com `409`, mas o walk-in da recepção não aplica a mesma trava.

---

### Severidade Média

#### D05 — [Recursos] Veterinários e sala de isolamento exibidos como "Livres" durante atendimento

- **Descrição:** Mesmo com paciente em atendimento ativo, a tela Recursos continua mostrando veterinários e sala de isolamento como "Livres", pois a entrada não trazia veterinário alocado e o início não vincula efetivamente a ocupação aos recursos.

#### D06 — [F3 / Isolamento] Isolamento não separa o animal da fila comum

- **Descrição:** O marcador `"requer isolamento"` apenas exige sala alocada antes do início do atendimento, mas mantém o animal na fila comum, sem segregação visual por coluna conforme especificado no caderno do PI.

#### D07 — [Escopo / F3] Fila única por design e cobertura reduzida de eixos

- **Descrição:** Por decisão de ADR da equipe avaliada, a fila é única e cobre apenas cão e gato (sem silvestres/exóticos, cio ou porte). Os filtros alteram apenas a visualização, mantendo ordenação única — abaixo da segregação walk-in pedida pelo projeto integrador.

#### D08 — [Tutor / F2] Estado contraditório após recusar localização já estando `CHAMADO`

- **Descrição:** Ao clicar em `"Agora não"` na permissão de localização quando o atendimento já se encontra em status `CHAMADO`, a tela passa a mostrar `"você segue na fila"` e aviso fixo. Somente após recarregar a página passa a exibir corretamente `"É a sua vez!"`.

#### D09 — [F2 / Avisos] Canal único (`SIMULATOR`) e margem fixa no front

- **Descrição:** O aviso ao tutor opera apenas em canal `SIMULATOR` na API, sem segundo canal ou push. O texto `"20 min antes"` vem fixo do front-end (valor de teste), sem garantia de alinhamento com parâmetro da API.

#### D14 — [Fila / UX] Excesso de altura ocupada por filtros em "pill" (Cleive, 2.1)

- **Descrição:** Filtros de espécie, tipo e status dispostos em três fileiras de botões "pill" ocupam grande parte da altura útil acima da lista — em desktop já exige scroll e em mobile quase não sobra área visível para o primeiro paciente.

#### D15 — [Detalhe do caso / UX] Termos técnicos em inglês e quadro prematuro (Cleive, 2.2)

- **Descrição:** Em `/recepcao/caso/:id`, o histórico de estimativas expõe gatilhos em inglês (`WALK_IN`, `QUEUE_REORDERED`, `SERVICE_STARTED`, etc.), revisões com p50/p90 zerados e faixa verde `"PREVISTO x REALIZADO"` antes mesmo de o atendimento iniciar — pouco legível para a recepção.

#### D16 — [Cadastro / UX] Fluxos sobrepostos e busca apenas por código manual (Cleive, 2.4)

- **Descrição:** Em `/recepcao/cadastro`, os formulários de agendamento, encaixe e check-in aparecem simultaneamente apesar dos botões de seleção no topo. Além disso, o fluxo exige códigos manuais (`T-*`, `AN-*`) sem busca por nome (limitação admitida no manual da equipe).

#### D17 — [Tutor / UX] Redigitação de pet vinculado e validação nativa ambígua (Cleive, 2.5)

- **Descrição:** Na autoentrada do tutor, o usuário precisa redigitar nome e espécie do animal em vez de selecionar pets já vinculados à conta. A validação nativa do navegador (`"Preencha este campo"`) surge de forma ambígua próxima ao seletor de espécie.

---

### Severidade Baixa / Privacidade / Escopo

#### D10 — [API] OpenAPI público

- **Descrição:** Documentação OpenAPI (`/docs` e `/openapi.json`) acessível publicamente no host da API.

#### D11 — [Fila / UI] Selo `"NORMAL"` sugere classificação clínica

- **Descrição:** O selo `"NORMAL"` exibido em todas as linhas parece indicar triagem clínica, embora represente apenas prioridade manual (`0–100`).

#### D12 — [Fila / Privacidade] Exposição de sintomas na listagem da fila

- **Descrição:** Sintomas digitados pelo tutor ou recepção (ex.: `"vômito, dor"`, `"teste duplicado"`) aparecem diretamente na fila da equipe — ponto de atenção de minimização de dados na bancada.

#### D13 — [Tempo real] Polling de 20 s sem SSE

- **Descrição:** A fila atualiza por polling a cada `20 s`, sem SSE — acima da referência de ≤ 5 s do RNF-02 do projeto.

#### D18 — [Avisos / UX] Rótulo de menu pouco claro (Cleive, 2.6)

- **Descrição:** O item de menu `"Avisos"` abre uma tela de falhas de notificação (`"0 ações pendentes"`), enquanto o rótulo sugere um mural de avisos gerais em vez de fila de erros de acionamento F2 (RF10 na documentação deles).

---

## 5. Notas finais e síntese comparativa

- **Espelho do relatório recebido (B01–B41):** no sistema da Empresa Mocha, os mesmos tipos de falha apontados contra nosso sistema aparecem com clareza em estimativa fora da curva / faixa zerada (`D01`/`D02` ↔ nosso `B05`) e hora sem data (`D03` ↔ nosso `B29`). Por outro lado, na data dos testes, a implementação deles estava à frente em pontos como autenticação JWT com perfil, ausência de QR em serviço externo, bloqueio de aviso duplicado, encerramento sem horário no futuro e mensagens de erro traduzidas.
- **Convergência independente (Gustavo + Cleive, 29/11):** a revisão paralela de usabilidade feita por Cleive dos Santos Costa confirmou de forma independente os achados de outlier/faixa (`D01`/`D02`), hora sem data (`D03`), duplicatas na fila (`D04`) e contradição espera zerada × `"Avisar agora?: Sim"`, além de acrescentar os achados de layout e linguagem (`D14–D18`).
- **Teste de segurança JWT:** o repositório da outra equipe citava segredo padrão `change-me-in-production`; a tentativa de autenticação com token forjado na API publicada retornou `401` (produção utiliza segredo próprio).
- **Artefatos deixados no ambiente de bancada:** ao término da bateria, a API de testes continha 9+ entradas sintéticas (incluindo duplicatas `#7`/`#8`, autoentrada `#9` do tutor e emergência em `#4`), todas restritas ao ambiente de bancada.
