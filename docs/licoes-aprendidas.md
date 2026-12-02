# Lições aprendidas — Fila Virtual (Empresa 02)

| Campo | Valor |
|---|---|
| Issue | [#15](https://github.com/arauj-gugs/Projeto-Integrador-Semestre-6/issues/15) |
| Entrega | Versão final — 03/12/2026 |
| Repositório oficial | `https://github.com/arauj-gugs/Projeto-Integrador-Semestre-6` |
| Referência | [Devolutiva da avaliação final (30/11)](avaliacao/devolutiva-avaliacao-final-2026-11-30.md) |

---

## 1. O que funcionou bem

- **ADRs com trade-offs e consequências aceitas:** registrar explicitamente as opções descartadas e o custo aceito (como em [ADR-001](adr/001-posicao-do-tutor.md) sobre minimização LGPD na localização e [ADR-003](adr/003-alocacao-de-recurso-compartilhado.md) sobre a sala única de isolamento) evitou retrabalho de arquitetura e deu lastro técnico direto à arguição.
- **Contratos tipados e congelamento verificado em CI:** centralizar schemas Zod em `packages/contratos`, congelar `docs/contratos/openapi.json` e validar com testes automatizados de contrato (`apps/api/tests/contract/`) manteve Domínio, Canais e Borda alinhados sem quebras silenciosas.
- **Separação entre esquema de hardware e contrato de borda:** dividir os esquemas físicos ([totem](hardware/esquema-totem.md), [painel](hardware/esquema-painel.md)) das fixtures e validações de payload de ≤ 256 bytes (`packages/contratos/fixtures/borda/`) permitiu testar a integração da Borda antes mesmo da montagem física.
- **Registro de IA contínuo:** manter [registro-ia.md](registro-ia.md) atualizado no mesmo PR de cada entrega deu transparência sobre o que a equipe revisou, corrigiu ou descartou das ferramentas de apoio.
- **Resposta estruturada à bancada cruzada:** classificar os 41 itens recebidos da Empresa Mocha em [respostas-b01-b41.md](bancada/respostas-b01-b41.md) (23 acatados, 5 contestados e 13 fora do escopo) com rastreabilidade direta aos requisitos e ADRs permitiu priorizar correções de alto impacto (CORS no SSE, bloqueio de walk-in grande, teto de outlier na F1, fuso horário local no histórico e QR gerado no cliente).

---

## 2. O que falhou e o que aprendemos

### 2.1 Divisão de repositório (fork versus repositório oficial)

- **O que aconteceu:** o endereço encaminhado inicialmente à coordenação apontava para um fork (`epilihP/Projeto-Integrador-Semestre-6`) que ficou congelado em 16/11/2026, enquanto o trabalho da empresa seguiu no repositório principal (`arauj-gugs/Projeto-Integrador-Semestre-6`).
- **Impacto:** na conferência de 30/11, parte das entregas posteriores a 16/11 (deploy de bancada, respostas B01–B41 e PRs de outros integrantes) não apareceu no recorte avaliado, agravando a percepção de histórico concentrado.
- **Aprendizado:** fixar desde a semana 1 uma única URL canônica de repositório no `README.md`, no `docs/scm-plan.md` e nas comunicações formais com a coordenação, e evitar trabalhar em paralelo em forks de longa duração quando toda a equipe já tem permissão de colaboração no repositório principal.

### 2.2 Concentração de commits, squash merge e falta de atas semanais

- **O que aconteceu:** grande parte dos merges usou *squash merge* agrupando commits de vários integrantes sob o autor do PR, e apenas uma ata semanal ([2026-11-23.md](atas/2026-11-23.md)) havia sido versionada até a apresentação.
- **Impacto:** o gráfico de commits subestimou a participação real da equipe (revisões de PR, ajustes de bancada, trabalho de campo e testes manuais) e expôs integrantes sem commit direto em `main` ao risco de ajuste individual.
- **Aprendizado:** exigir PRs menores com autoria individual direta em `main`, preservar `Co-authored-by:` quando houver trabalho em par, e commitar a ata de segunda-feira no próprio dia da reunião como rotina inegociável.

### 2.3 Transcrição tardia da coleta de campo e descompasso no ADR-002

- **O que aconteceu:** embora a entrevista e as visitas de campo tenham ocorrido, os registros estruturados das janelas não foram digitados e consolidados no CSV versionado a tempo do marco de 30/11; ao mesmo tempo, o [ADR-002](adr/002-faixa-da-estimativa.md) permanecia com status `proposto` e sem reconciliar a operação transitória com as ordens de grandeza da entrevista.
- **Impacto:** C1 (Dado de campo) e C4 (Sistema — estimativa calibrada) ficaram travados em níveis abaixo da qualidade do código entregue, e C3 perdeu o nível 4 por falta de revisão formal de ADR.
- **Aprendizado:** tratar transcrição e validação de dados de campo com o mesmo critério de Definition of Done que código (PR dedicado logo após cada visita) e revisar ADRs imediatamente sempre que uma premissa operacional muda (como o teto contra outliers do CT-B05 e a operação transitória de F1).

### 2.4 Execução e versionamento da bancada cruzada (C6)

- **O que aconteceu:** a infraestrutura de bancada (manual, seed, dados de teste, deploy Render/Vercel) foi montada, mas tanto as respostas aos defeitos recebidos (PR #94) quanto o relatório escrito contra o sistema da outra empresa não estavam versionados em `main` na data da apresentação de 30/11.
- **Impacto:** C6 (Qualidade) recebeu nível 0 na avaliação preliminar, sendo a maior perda isolada de nota da entrega.
- **Aprendizado:** em atividades avaliadas por evidência em repositório, um artefato que existe apenas em documento externo ou branch não mergeada equivale a artefato não entregue; o relatório e as respostas precisam entrar em `main` antes da data de corte.

### 2.5 Divergências de ambiente em produção (Render free tier e fuso horário)

- **O que aconteceu:** no deploy real no Render, `NODE_ENV=production` omitiu ferramentas de build/migração (`exit 127`), o SSE com `reply.hijack()` não recebia headers de CORS do plugin Fastify, e o filtro de data do `/historico` operava em UTC em vez do fuso da clínica (`America/Sao_Paulo`).
- **Aprendizado:** publicar um ambiente de homologação cedo (antes do congelamento) e automatizar um script de fumaça contra a URL real (`scripts/verify-bancada-api.mjs`) evita descobrir falhas de infraestrutura apenas durante a bancada externa.

---

## 3. O que faríamos diferente em uma v2

1. **Coleta de campo com entrega por janela:** cada visita gera PR de CSV validado (`campo/scripts/validar-serie.mjs`) em até 48 horas, fechando a calibração real da F1 antes da fatia vertical.
2. **Ritual semanal fechado em `main`:** ata commitada toda segunda-feira, quadro de issues sincronizado com cada merge (`Closes #N`) e checagem semanal da métrica M4 (distribuição de autoria).
3. **Revisão contínua de ADRs:** toda correção estrutural que altere premissa (como proteção contra outliers ou reconfiguração de equipe) atualiza o ADR correspondente no mesmo PR.
4. **Persistência completa de fila e capacidades no PostgreSQL:** eliminar o estado em memória restante para que reinícios do plano gratuito do Render não exijam novo seed.
5. **Prototipagem física do hardware de borda:** evoluir o esquema e o contrato já validados ([ADR-005](adr/005-escolha-do-hardware.md)) para firmware ESP32 funcional em painel e totem na clínica.
