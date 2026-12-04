# EAP e escopo — Fila Virtual

| Campo | Valor |
|---|---|
| Projeto | Fila Virtual — sistema de fila e chamada para clínicas veterinárias |
| Versão de referência | MVP v0.1 |
| Base | Termo de abertura, backlog, SRS, casos de uso, RFC-001 e ADRs |
| Última atualização | 2026-12-03 |

## 1. Objetivo e resultado

Entregar um sistema web que permita registrar chegadas, organizar filas veterinárias por espécie e risco/comportamento, estimar a espera em faixa p50–p90 e orientar o acionamento do tutor. A solução possui três pontas: nuvem/API, aplicação web e borda física especificada.

## 2. Escopo incluído

- **F1 — Estimativa e histórico:** estimar espera em faixa p50–p90, registrar previsto e realizado, apresentar erro médio e histórico.
- **F2 — Acionamento do tutor:** decidir o momento de chamar com base em faixa de distância/tempo; oferecer alternativa de tempo fixo quando a localização não é concedida.
- **F3 — Gestão da fila:** registrar ingressos, separar filas por espécie e risco/comportamento, desempatar por chegada, tratar recursos compartilhados e permitir que o veterinário classifique emergência.
- **Canais web:** telas da Recepção, Veterinário, Painel TV, Cadastro, Histórico e link individual do Tutor.
- **Borda:** especificação de totem e painel, BOM, dimensionamento de alimentação e contrato de eventos ≤ 256 bytes. Firmware e montagem física ficam para a v2.

## 3. Fora do escopo

- Triagem, score ou decisão automática de gravidade.
- Rastreamento contínuo de localização ou persistência de coordenadas.
- Aplicativo mobile nativo.
- Agendamento online, pagamento e integração com ERP SimpleVet.
- Implementação física/firmware do totem e painel nesta versão.
- Sensores de ocupação e pager/vibrador do tutor.
- Fluxo walk-in para grandes animais e procedimentos cirúrgicos agendados, mantidos no ERP da clínica.

## 4. Estrutura Analítica do Projeto (EAP)

| Código | Pacote de trabalho | Principais entregáveis / evidências |
|---|---|---|
| 1.0 | Gestão e integração | Backlog, atas, plano de SCM, Issues, PRs, CI e documentação consolidada |
| 1.1 | Requisitos e campo | Entrevista, observações, stakeholders, SRS, backlog, casos de uso e critérios de aceite |
| 1.2 | Arquitetura e decisões | RFC-001, ADRs, contratos entre nuvem, app e borda |
| 2.0 | F1 — Estimativa e histórico | Importação da série, cálculo p50–p90, previsto/realizado, indicadores e histórico |
| 2.1 | Dados de campo | Série versionada, validação CSV e documentação de origem/limitações |
| 2.2 | Motor de estimativa | Regras por tipo, fallback para amostra insuficiente e testes |
| 2.3 | Histórico e indicadores | Persistência, endpoints, tabela de atendimentos e erro médio |
| 3.0 | F2 — Acionamento do tutor | Consentimento, regra por localização/faixa e alternativa por tempo fixo |
| 3.1 | Consentimento e privacidade | Pedido de localização, recusa/revogação e minimização de dados |
| 3.2 | Decisão e notificação | Critério de acionamento, confirmação e canal de aviso |
| 3.3 | Tela do tutor | Link individual, posição, estimativa, consentimento e confirmação de deslocamento |
| 4.0 | F3 — Gestão da fila | Ingresso, filas segregadas, recursos compartilhados e emergência |
| 4.1 | Ingresso e classificação operacional | Campos de entrada, validação e código sequencial |
| 4.2 | Motor de fila | Eixos espécie/risco, FIFO, sala de isolamento e capacidade |
| 4.3 | Operação veterinária | Chamar próximo, classificar emergência, cancelar e encerrar |
| 5.0 | Canais web | Recepção, Veterinário, Painel TV, Cadastro, Histórico e Tutor |
| 5.1 | Recepção | Formulário de ingresso, filas, QR/link e atualização |
| 5.2 | Veterinário | Chamadas e ações exclusivas do perfil |
| 5.3 | Painel TV | Visualização das filas e estados operacionais |
| 5.4 | Cadastro e histórico | Cadastro de tutor/animal, peso, termo, agenda e relatórios |
| 6.0 | Borda — hardware | Esquemas, BOM, consumo, contrato Zod e fixtures |
| 6.1 | Totem | ESP32, RFID, feedback, buffer de eventos e fonte 5 V (especificação) |
| 6.2 | Painel físico | ESP32, display, consulta à API e indicação offline (especificação) |
| 6.3 | Contrato de borda | Eventos check-in/chamada/diagnóstico, assinatura e limite de 256 bytes |
| 7.0 | Publicação e qualidade | Deploy Render/Vercel/Neon, health check, monitoramento e testes |
| 7.1 | API e banco | Deploy, migrações, variáveis e endpoint `/health` |
| 7.2 | Aplicação web | Build e publicação Vercel com rotas de produção |
| 7.3 | Verificação | Testes de contrato, integração, docs-lint, typecheck e evidências |
| 8.0 | Demonstração e encerramento | Roteiro Anexo H, manual, riscos/custos, evidências e revisão final |

A EAP organiza os pacotes de trabalho e seus produtos; não altera a atribuição formal de Issues ou a divisão de squads aprovada pela equipe.

## 5. Marcos e critérios de aceite

| Marco | Resultado verificável | Critério de aceite |
|---|---|---|
| M1 — Requisitos | SRS, backlog e casos de uso alinhados ao campo | Requisitos Must possuem critérios verificáveis e rastreabilidade |
| M2 — Arquitetura | RFC e ADRs aceitos | Interfaces entre nuvem, app e borda documentadas |
| M3 — F1 | Estimativa e histórico demonstráveis | p50/p90, previsto/realizado e erro apresentados com dados identificados |
| M4 — F2 | Acionamento demonstrável | Tutor recebe critério e pode recusar localização sem bloquear o fluxo |
| M5 — F3 | Filas e operação demonstráveis | Filas segregadas, FIFO, recurso compartilhado e emergência veterinária |
| M6 — Borda | Esquemas e contrato verificáveis | BOM e consumo documentados; payload de evento dentro de 256 bytes |
| M7 — Publicação | Ambiente web/API disponível | Rotas de produção e endpoint de saúde respondem conforme checklist |
| M8 — Entrega | Documentos, testes e demonstração | CI e docs-lint aprovados; roteiro cobre F1, F2, F3 e borda |

## 6. Restrições e premissas

- C-01: orçamento zero e hospedagem gratuita no cenário acadêmico.
- C-02: componentes do inventário do laboratório ou cotação documentada.
- C-03: interface física especificada nesta versão; firmware/montagem na v2.
- C-04: alimentação 5 V e Wi-Fi 2.4 GHz.
- C-05: sistema funciona sem consentimento de geolocalização.
- C-06: sem decisão clínica automatizada.
- C-07: não identificar tutor, funcionário ou animal na série de campo.
- C-08: repositório Git único e histórico completo.
- C-09: calibração com série coletada pela própria empresa.

## 7. Rastreabilidade

| Feature / pacote | Requisitos principais | Casos de uso |
|---|---|---|
| F1 — Estimativa e histórico | RF-06, RF-07, RF-10, RF-11, RF-13 | UC-01, UC-05 |
| F2 — Acionamento do tutor | RF-08, RF-09, RF-13, RF-16, RNF-01 a RNF-03 | UC-04 |
| F3 — Gestão da fila | RF-01 a RF-05, RF-12, RF-14, RF-15 | UC-01, UC-02, UC-03 |
| Borda — hardware | RF-18, RF-19, RNF-11 a RNF-13 | UC-06 |

## 8. Referências

- [Backlog](../requirements/backlog.md)
- [SRS](../requirements/srs.md)
- [Casos de uso](../requirements/casos-de-uso.md)
- [RFC-001](../rfc/rfc-001-arquitetura-mvp.md)
- [ADR-000 — divisão e frentes](../adr/000-divisao-e-frentes.md)
- [ADR-005 — hardware](../adr/005-escolha-do-hardware.md)
- [Estratégia de testes](../test-strategy.md)
