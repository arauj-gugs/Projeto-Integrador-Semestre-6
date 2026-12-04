# Plano de riscos e custos — Fila Virtual

| Campo | Valor |
|---|---|
| Base | Backlog v0.1, SRS, ADR-004 e ADR-005 |
| Escopo | MVP web publicado e especificação da borda |
| Última atualização | 2026-12-03 |
| Premissa financeira | Orçamento inicial zero; custos de hardware ainda dependem de inventário/cotação |

## 1. Premissas e limites

- A restrição C-01 estabelece orçamento zero e uso de hospedagem gratuita.
- Render hospeda a API, Vercel hospeda as telas e Neon fornece PostgreSQL, conforme ADR-004 e documentação de deploy.
- A disponibilidade de planos gratuitos, limites, suspensão por inatividade e políticas dos provedores podem mudar. A equipe deve confirmar as condições no momento do uso; este documento não representa cotação comercial nem garantia de gratuidade permanente.
- O hardware é especificado nesta versão, mas montagem/firmware ficam para a v2 (C-03). Os preços das BOMs não foram cotados no repositório e, portanto, não são inventados aqui.

## 2. Registro de riscos

Escala qualitativa: probabilidade e impacto Baixa / Média / Alta. A classificação é inicial e deve ser revisada após testes e demonstração.

| ID | Risco | Prob. | Impacto | Prevenção / resposta | Responsável sugerido |
|---|---|---|---|---|---|
| R1 | Aviso ao tutor não ser recebido ou lido | Média | Alta | Monitorar entrega; manter a tela do tutor atualizável; aplicar segundo canal conforme RNF-03 quando implementado; orientar tutor a manter o link aberto | Squad 3 / Tutor |
| R2 | API ou banco indisponível | Média | Alta | Monitor externo `/health`; acompanhar logs; testar recuperação; seguir contingência operacional e registrar ingressos não confirmados | Squad 1 / Bancada |
| R3 | Integração entre telas, API e borda falhar | Média | Alta | Manter contratos Zod, fixtures e testes de integração; validar payload ≤ 256 bytes; manter MVP operável pelas telas sem hardware (A1/RNF-13) | Squads 1 e 4 |
| R4 | Internet instável na clínica | Alta | Média | Reconexão; fila local de até 20 eventos no totem futuro; painel indicar offline; operação da fila não depender do hardware | Squad 4 |
| R5 | Exposição de dados pessoais ou localização | Média | Alta | Minimização de dados; consentimento explícito; não persistir coordenadas; não compartilhar tokens; não commitar secrets; revisar permissões | Todos os squads |
| R6 | Estimativas pouco representativas por amostra insuficiente | Média | Média | Identificar estimativa degradada; coletar série de campo; não apresentar estimativa como garantia; revisar calibração p50–p90 | Squad 2 |
| R7 | Custo ou indisponibilidade de componente físico | Média | Média | Conferir inventário do laboratório antes de comprar; obter cotação e prazo; documentar substituto equivalente; manter protótipo físico fora do caminho crítico do MVP | Squad 4 |
| R8 | Limites ou mudanças nos planos gratuitos de hospedagem | Média | Média | Revisar cotas e políticas dos provedores; monitorar uso; manter procedimento de exportação/backup e plano de migração | Squad 1 |
| R9 | Erro operacional na classificação ou chamada | Baixa | Alta | Restringir classificação de emergência ao perfil veterinário; confirmar ações críticas; treinar equipe e manter histórico | Clínica / Squad 3 |
| R10 | Falha introduzida por alteração sem revisão | Média | Média | Branch por tarefa; CI, docs-lint, typecheck e testes; revisão via Pull Request antes de integrar à main | Todos os squads |

## 3. Custos de hospedagem e serviços

| Serviço | Uso no projeto | Custo previsto no cenário acadêmico | Observação / controle |
|---|---|---:|---|
| Render | API Fastify e endpoint `/health` | R$ 0/mês, condicionado à permanência no plano gratuito e ao respeito às cotas | Confirmar limites, hibernação e política vigente; eventual plano pago não está orçado |
| Vercel | Aplicação web React/Vite | R$ 0/mês, condicionado à permanência no plano gratuito e ao respeito às cotas | Confirmar limites e condições de uso do plano |
| Neon | PostgreSQL | R$ 0 na cota gratuita utilizada | Acompanhar armazenamento, compute e limites da cota |
| UptimeRobot ou equivalente | Monitor HTTP(S) a cada 5 min | R$ 0 na modalidade gratuita, se disponível na conta | Ativação e evidência ainda precisam ser confirmadas no painel da equipe |
| Domínio próprio | Não utilizado; URLs dos provedores | R$ 0 | Endereços `onrender.com` e `vercel.app` |

**Total recorrente previsto no cenário gratuito: R$ 0/mês.** Esse total é uma premissa do ambiente acadêmico atual, não uma promessa de custo futuro. Exceder cotas ou optar por planos pagos exige nova aprovação e orçamento.

## 4. Custos de hardware — BOM do Squad 4

As tabelas abaixo transcrevem os itens previstos nos esquemas de painel e totem. O repositório ainda marca preço e prazo como pendentes; os valores devem ser preenchidos após inventário físico do laboratório e cotação formal.

### Painel de chamada (RF-18)

| Qtd. | Componente | Origem registrada | Preço unitário | Subtotal |
|---:|---|---|---:|---:|
| 1 | ESP32-WROOM-32 devkit | laboratório provável | Pendente | Pendente |
| 1 | OLED 0,96" 128×64 I2C (SSD1306) | laboratório provável | Pendente | Pendente |
| 1 | Cabo USB ou fonte 5 V dedicada | orçamento pendente | Pendente | Pendente |
| 1 | Fonte chaveada 5 V / 1,5 A | orçamento pendente | Pendente | Pendente |
| n | Jumpers, suporte e gabinete aberto | laboratório provável | Pendente | Pendente |

### Totem de check-in (RF-19)

| Qtd. | Componente | Origem registrada | Preço unitário | Subtotal |
|---:|---|---|---:|---:|
| 1 | ESP32-WROOM-32 devkit | laboratório provável | Pendente | Pendente |
| 1 | Leitor RFID 13,56 MHz (MFRC522 ou similar) | orçamento pendente | Pendente | Pendente |
| 1 conjunto | LEDs verde/vermelho e resistor | laboratório provável | Pendente | Pendente |
| 1 | OLED 0,96" I2C (opcional) | laboratório provável | Pendente | Pendente |
| 1 | Fonte chaveada 5 V / 2 A | orçamento pendente | Pendente | Pendente |
| 1 | Antena/passivo conforme módulo RFID | orçamento pendente | Pendente | Pendente |

### Dimensionamento elétrico já documentado

| Dispositivo | Pico de projeto | Corrente mínima com margem de 30% | Fonte de referência |
|---|---:|---:|---|
| Painel | 340 mA @ 5 V | 442 mA | 5 V / 1,5 A |
| Totem | 460 mA @ 5 V | 598 mA | 5 V / 2 A |

Os números são estimativas de projeto descritas no ADR-005 e nos esquemas; devem ser medidos no protótipo da v2. Não são preços nem medições físicas concluídas.

## 5. Fórmula para fechar o orçamento

Para cada item comprado:

`Subtotal = quantidade × preço unitário cotado`

`Total de hardware = soma dos subtotais do painel + soma dos subtotais do totem + frete`

Peças confirmadas no inventário do campus devem ser registradas como fornecidas pelo laboratório, sem atribuir custo de compra fictício. Para cada compra, anexar fornecedor, URL ou documento da cotação, data, prazo e responsável pela aprovação.

## 6. Gatilhos de revisão

Revisar este plano quando ocorrer qualquer uma destas situações:

- plano gratuito atingir ou alterar seus limites;
- provedor mudar preço, política ou disponibilidade;
- inventário do laboratório for conferido;
- cotação de componente for aprovada;
- firmware/protótipo físico entrar no escopo;
- risco alto ocorrer ou mudar de probabilidade/impacto.

## 7. Referências

- [Backlog e restrições C-01 a C-09](../requirements/backlog.md)
- [SRS e RNFs](../requirements/srs.md)
- [ADR-004 — escolha da stack](../adr/004-escolha-da-stack.md)
- [ADR-005 — escolha do hardware](../adr/005-escolha-do-hardware.md)
- [BOM do painel](../hardware/esquema-painel.md)
- [BOM do totem](../hardware/esquema-totem.md)
- [Deploy da bancada](../bancada/deploy.md)
- [Monitor RNF-10](../bancada/monitor-rnf10.md)
