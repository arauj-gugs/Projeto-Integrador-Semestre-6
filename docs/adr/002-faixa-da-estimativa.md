# ADR-002 — Forma da faixa de erro da estimativa

Data: 2026-10-20
Última revisão: 2026-12-02
Status: aceito (revisado em 2026-12-02)
Decidem: Gustavo Vieira (arquiteto), Squad 2 — Estimativa

## Contexto

A F1 exige estimativa por tipo de atendimento acompanhada de faixa, calibrada com a série medida em campo (mínimo de 40 atendimentos, 4 tipos). Duração de atendimento veterinário é assimétrica: a maioria das vacinas é curta, mas algumas consultas se estendem muito. A série terá poucas dezenas de amostras por tipo.

## Opções consideradas

1. **Média ± desvio padrão**
   - \+ simples de calcular e explicar
   - \- pressupõe distribuição simétrica; com cauda longa, o limite inferior pode ficar negativo e o superior subestima atrasos
2. **Percentis empíricos p50 e p90 por tipo**
   - \+ não assume distribuição; p90 comunica "na pior parte dos casos normais"; o próprio caderno indica como preferível
   - \- instável com poucas amostras; exige regra para tipos com série pequena
3. **Modelo de filas (M/M/c) ou regressão**
   - \+ pode capturar efeito de horário e número de profissionais
   - \- precisa de mais dados do que a coleta produz; difícil de explicar na arguição

## Decisão

Opção 2. O tempo restante é a soma das durações dos atendimentos à frente, estimada por reamostragem das durações empíricas de cada tipo com semente fixa (resultado reprodutível na planilha de referência de RF-06); a faixa exibida é p50–p90. Tipos com menos de 8 amostras usam a distribuição agregada e são marcados como estimativa degradada (UC-01, E2).

## Consequências aceitas

- Faixa larga nos primeiros dias, até a série crescer com os atendimentos reais.
- O limiar de 8 amostras é arbitrário e será revisto no relatório de calibração (S5).
- Em troca, a faixa nunca é negativa, é calculável à mão para conferência (RF-06) e o erro medido (RNF-04) tem interpretação direta.

## Revisão (2026-12-02)

### Por que a decisão original de 20/10 precisou ser revista

1. **Outliers e atendimento aberto prolongado (defeito CT-B05 da bancada cruzada):** a especificação inicial não limitava o tempo decorrido de atendimentos abertos nem filtrava durações extremas quando ainda não havia referência de p90. Na bancada cruzada executada pela Empresa Mocha (item B05), um atendimento longo contaminou a estimativa com valores da ordem de milhares de minutos, mostrando que a regra original não se sustentava em operação real.
2. **Descompasso entre a premissa de calibração e o estado versionado da série de campo:** o texto original de 20/10 assumia calibração imediata exclusivamente pela série consolidada em `campo/` a partir de 4 janelas de observação (issue #65). Na prática, além da visita inicial/entrevista em **22/10/2026**, o plano de observação foi ajustado por recomendação operacional da clínica parceira de 4 para **2 visitas presenciais** (terças-feiras **03/11/2026** e **17/11/2026**, duração ≤ 2 h cada, por ser o dia de maior movimento no início do mês), e a série consolidada em CSV ainda não foi transcrita; manter a redação original sem declarar esse ajuste criava contradição entre o ADR e o estado do sistema.

### O que mudou na decisão

- **Proteção contra outliers e teto na simulação (CT-B05, PR #94):** mantém-se a Opção 2 (percentis empíricos p50–p90 por reamostragem com semente fixa `mulberry32` e limiar de 8 amostras), acrescida de teto para minutos decorridos de atendimento em curso e marcação/descarte de durações suspeitas quando não existe p90 de referência (`apps/api/src/estimativa/faixa.ts` e `apps/api/src/services/estimativa-servico.ts`).
- **Operação transitória com ordens de grandeza da entrevista:** diante da redução para 2 visitas de observação recomendadas pela clínica (`03/11` e `17/11`) e da ausência de CSV consolidado digitado em `campo/` (issue #65), o sistema opera explicitamente com as ordens de grandeza levantadas na entrevista de 22/10 ([`apps/api/tests/fixtures/serie-entrevista.csv`](../../apps/api/tests/fixtures/serie-entrevista.csv)) e fallback agregado, sinalizando estimativa degradada na API e nas telas. Assim que a série consolidada real for versionada e importada via RF-11, a calibração definitiva passa a substituir o fallback sem alteração de contrato.
