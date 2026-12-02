# Fila Virtual — devolutiva da avaliação final

**Empresa 02 · `arauj-gugs/Projeto-Integrador-Semestre-6`**

**Projeto Integrador · Engenharia de Computação, 6º período (GBECOM63A) · 2026/2**  
**Coordenação:** Prof. Eduardo Mendes Oliveira · Apresentação final em 30/11/2026

---

## 1. O que foi conferido

A avaliação incide sobre o estado público do repositório na data da apresentação: árvore de arquivos, histórico de commits, documentação versionada, testes e contratos. Cada nível atribuído abaixo tem evidência localizável em arquivo — não há juízo sem lastro.

Foi verificado um monorepo em TypeScript com três pacotes: `apps/api` em Fastify, com Drizzle e migrações versionadas; `apps/web` em React com Vite e sete telas; e `packages/contratos`, com os tipos compartilhados entre as frentes e fixtures de borda. O contrato OpenAPI está congelado e há teste automatizado que verifica esse congelamento. A suíte cobre contrato, unidade e integração, com logs de evidência datados de 16/11, e a integração contínua roda em dois workflows. A documentação reúne seis ADRs, requisitos em SRS e casos de uso, plano de configuração, métricas, quatro documentos de esquema de hardware e um Registro de IA de 17 KB.

## 2. Resultado por critério

A nota de cada critério é `nível ÷ 4 × pontos`.

| Código | Critério | Pontos | Nível | Nota |
|---|---|---:|---:|---:|
| C1 | Dado de campo | 1,00 | 1 | 0,25 |
| C2 | Gestão | 1,50 | 2 | 0,75 |
| C3 | Arquitetura e ADRs | 1,50 | 3 | 1,12 |
| C4 | Sistema | 2,00 | 2 | 1,00 |
| C5 | Hardware | 1,00 | 3 | 0,75 |
| C6 | Qualidade | 1,00 | 0 | 0,00 |
| C7 | Apresentação e arguição | 1,50 | — | *atribuída na apresentação* |
| C8 | Processo | 0,50 | 1 | 0,12 |
| — | **Subtotal dos sete critérios conferidos** | **8,50** | — | **4,00** |

## 3. O que sustenta a avaliação

### C3 — Arquitetura e ADRs (nível 3)

É o melhor material produzido no projeto, nas duas empresas. Os seis ADRs seguem o formato que o projeto pede e que raramente se cumpre: contexto declarado, **opções efetivamente consideradas com o motivo do descarte**, decisão e consequência aceita.

O ADR-001, sobre a posição do tutor, descarta o rastreamento contínuo com argumento técnico correto — interrupção ao fechar a aba, consumo de bateria, exposição máxima sob a LGPD — e decide por captura em momentos-chave, com armazenamento em faixa de distância e descarte da coordenada na mesma requisição. O ADR-003, sobre alocação de recurso compartilhado, descarta N filas independentes com o cenário concreto que as derruba: dois casos de isolamento chamados ao mesmo tempo para uma sala só. E registra a consequência incômoda que decorre da escolha — o caso de isolamento pode esperar mais do que a posição sugere.

Registrar a consequência que atrapalha é o que separa ADR de justificativa.

O que impediu o nível 4 é a ausência de um ADR revisto: nenhuma decisão foi mudada durante o projeto com o registro de por que a anterior não se sustentou. Há ainda uma pendência formal: o ADR-002 permanece com status *proposto*, datado de 20/10, com o campo do arquiteto sem preencher, enquanto os demais foram aceitos em 16/11.

### C5 — Hardware (nível 3)

Quatro documentos de esquema — totem, painel, registro e contrato de borda — mais o ADR-005 sobre a escolha dos componentes. A separação entre o contrato de borda e os esquemas específicos mostra que o acoplamento com a arquitetura de software foi pensado, e não apenas desenhado.

### C4 — Sistema (nível 2)

A arquitetura é sólida: contratos tipados num pacote próprio, OpenAPI congelado com teste que o verifica, migrações versionadas, fixtures de borda separadas. É infraestrutura de projeto que normalmente não aparece nesta etapa do curso.

O nível 3 não foi alcançado pelo descritor literal do nível 2 — "estimativa não calibrada no dado de campo". O método da F1 está bem definido no ADR-002, com reamostragem de semente fixa e limiar de oito amostras para marcar estimativa degradada. Falta o insumo.

## 4. O que ficou devendo

### C1 — Dado de campo (nível 1)

A empresa fez a parte mais difícil e parou antes da mais trabalhosa. Houve **visita e entrevista reais** com a recepção e a equipe clínica de uma clínica parceira, em outubro, registradas em arquivo e com proteção de identificação. Dessa entrevista saíram os eixos de segregação da F3 e as ordens de grandeza de duração por tipo — material legítimo, e é o que sustenta o nível 1 em vez de zero.

Mas **as quatro janelas de observação não foram realizadas**. Os registros das janelas 1 a 4 estão todos com status `pendente_coleta`, sem data, sem horário e sem contagem. Não há série consolidada, e o próprio arquivo adverte que o CSV de exemplo não fecha a pendência. A autorização formal da clínica continua pendente, apoiada em acordo informal de visita.

Há uma consequência que vale enfrentar: **o ADR-002 afirma que a faixa p50–p90 é calibrada com a série medida em campo, e essa série não existe**. Não é desonestidade — o próprio repositório documenta a pendência com clareza incomum. É um descompasso entre o que o registro de decisão declara e o que o estado do projeto comporta, e identificar esse tipo de descompasso faz parte da disciplina de arquitetura.

### C6 — Qualidade (nível 0)

Não há relatório de bancada cruzada nem respostas a defeitos recebidos. Existe infraestrutura para a atividade — manual de bancada, registro de ambiente, dados de teste, documento de estratégia de testes —, **mas o produto que o critério avalia não foi entregue**.

É o critério mais custoso da entrega, porque a infraestrutura estava pronta: faltou executar.

### C8 — Processo (nível 1)

O repositório registra **dois contribuidores**, com 25 e 1 commit, numa empresa de doze integrantes. O critério exige autoria própria de todos, e admite comprovação por outro meio — desde que registrada em ata. Há **uma ata**, de 23/11, em nove semanas de projeto.

O Registro de IA, de 17 KB, é o mais completo das duas empresas e puxa o critério para cima. Sem ele, o nível seria zero.

Esse ponto tem consequência individual: integrante sem contribuição comprovável fica exposto ao ajuste individual previsto no caderno. Se houver rastro em revisões de pull request, em issues ou em trabalho de campo, ele precisa ser apresentado — ainda é possível registrá-lo.

## 5. Recomendações para a entrega de 03/12

- **A bancada cruzada ainda cabe no prazo.** O sistema da outra empresa está publicado e acessível. Quinze casos escritos contra ele, com três de borda, movem C6 de zero. **É a ação de maior retorno disponível.**
- **Fechar o ADR-002.** Preencher o responsável, mudar o status para aceito e datar — ou, se a decisão mudou desde outubro, registrar a revisão. Um ADR revisto, com o motivo pelo qual a decisão anterior não se sustentou, é precisamente o que falta para C3 alcançar o nível 4.
- **Reconciliar o ADR-002 com o estado da coleta.** Uma nota no próprio arquivo, declarando que a calibração está pendente e que o sistema opera com as ordens de grandeza da entrevista, resolve o descompasso e demonstra exatamente o tipo de honestidade técnica que o critério de arquitetura valoriza.
- **Documentar a contribuição de quem não tem commits.** Revisões, issues, trabalho de campo e documentação contam, e ainda podem ser registrados em ata datada de hoje, declarando que o registro é posterior.
- **Confirmar qual é o repositório oficial.** O endereço que chegou à coordenação foi o de um fork, parado em 16/11, enquanto o trabalho segue no repositório original. Repositório dividido costuma ser a explicação para histórico concentrado em poucos autores.

## 6. Sobre a nota individual

A nota deste relatório é **da empresa**. O ajuste individual de até −2,0 aplica-se apenas ao integrante que, sorteado no status semanal ou na arguição final, não sustentou o trabalho subscrito pela equipe. Não há ajuste positivo, e o ajuste, quando houver, é comunicado individualmente na devolutiva.

*O critério C7, de apresentação e arguição, é atribuído com base no que ocorreu em 30/11 e compõe a nota final junto com os sete critérios acima.*
