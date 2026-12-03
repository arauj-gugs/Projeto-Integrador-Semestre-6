# Roteiro de demonstração — Anexo H

| Campo | Valor |
|---|---|
| Projeto | Fila Virtual |
| Ambiente | Produção |
| Web | <https://fila-virtual-lemon.vercel.app> |
| API / saúde | <https://fila-virtual-api-hfio.onrender.com/health> |
| Duração sugerida | 8–12 minutos |
| Escopo | F1, F2, F3 e contrato de hardware/borda |

## 1. Preparação antes da apresentação

- Abrir a aplicação em duas abas: Recepção e Veterinário.
- Abrir também Painel TV e Histórico, preferencialmente em uma tela separada.
- Confirmar que a API responde em `/health`.
- Usar apenas dados de demonstração autorizados; não exibir dados pessoais reais.
- Deixar um ingresso de teste pronto ou cadastrar um caso durante a demonstração.
- Se o ambiente de produção estiver indisponível, não simular uma confirmação: registrar a falha e usar evidência previamente capturada, identificada como evidência.

## 2. Abertura — problema e proposta (30–45 s)

Apresentar o problema: o tutor aguarda sem saber quando deve voltar, enquanto a clínica precisa organizar diferentes filas e recursos. Explicar que o Fila Virtual reúne estimativa, acionamento e gestão da fila em telas web; o hardware físico está especificado para evolução futura.

## 3. F3 — ingresso e filas segregadas (2–3 min)

**URL:** <https://fila-virtual-lemon.vercel.app/#/recepcao>

1. Mostrar a tela da Recepção e as filas separadas.
2. Registrar um ingresso de demonstração com espécie, porte, tipo e marcadores adequados.
3. Mostrar o código, posição, faixa estimada e link individual do tutor.
4. Se possível, demonstrar um caso com marcador de risco/comportamento e mostrar sua separação da fila comum.
5. Abrir a tela do Veterinário: <https://fila-virtual-lemon.vercel.app/#/veterinario>.
6. Mostrar a ação de chamar próximo e a classificação de emergência, ressaltando que esta última pertence ao perfil veterinário.
7. Abrir o Painel TV: <https://fila-virtual-lemon.vercel.app/#/painel> e mostrar a visualização das filas.

**Ponto a explicar:** a regra organiza a ordem e os recursos, mas não realiza triagem nem decide gravidade.

## 4. F1 — estimativa e histórico (1–2 min)

**URL:** <https://fila-virtual-lemon.vercel.app/#/historico>

1. Voltar à Recepção e apontar a faixa p50–p90 apresentada no ingresso.
2. Mostrar que, após encerrar um atendimento, o sistema registra espera prevista e realizada.
3. Abrir Histórico, selecionar o dia e atualizar.
4. Apontar as colunas p50, p90, espera realizada, erro e erro absoluto, além do erro médio absoluto.

**Ponto a explicar:** p50–p90 é uma faixa estimada com base na série disponível; não é promessa de horário exato. Se não houver atendimentos encerrados no dia/filtro, informar isso sem inventar resultados.

## 5. F2 — link e acionamento do tutor (1–2 min)

**URL individual:** copiar da resposta de ingresso na Recepção. O formato é `https://fila-virtual-lemon.vercel.app/#/tutor/<token>`.

1. Abrir o link em uma aba anônima ou dispositivo de demonstração.
2. Mostrar código, posição e faixa de espera.
3. Mostrar o pedido de consentimento de localização, se apresentado.
4. Demonstrar a opção de recusar e explicar que o fluxo segue por tempo fixo.
5. Se o ambiente de demonstração permitir, mostrar o estado de acionamento e o botão **Estou a caminho**.

**Privacidade:** o link contém token individual; não projetar nem distribuir link real de um tutor. Usar atendimento sintético e autorizado.

## 6. Contrato de hardware/borda (2 min)

**Referências:** [ADR-005](adr/005-escolha-do-hardware.md), [esquema do totem](hardware/esquema-totem.md), [esquema do painel](hardware/esquema-painel.md) e [contrato Borda](hardware/contrato-borda-registro.md).

1. Explicar a arquitetura de referência: totem de check-in e painel de chamada, ambos com ESP32 e Wi-Fi 2.4 GHz.
2. Mostrar que o totem lê tag RFID e envia evento de check-in assinado; a recepção ainda confirma o ingresso.
3. Mostrar que o painel consulta a API para exibir a chamada e o estado offline.
4. Destacar o limite de payload de 256 bytes (RNF-12), a alimentação de 5 V e a margem de fonte ≥ 30% (RNF-11).
5. Explicar que firmware e montagem física pertencem à v2; o MVP continua operável pelas telas se o hardware estiver offline (RNF-13).

**Demonstração do contrato:** abrir `packages/contratos/test/borda.test.ts` e mostrar os casos de payload válido, limite exato de 256 bytes, payload acima do limite e payload inválido/campos ausentes. Executar `npm test -w packages/contratos` se o ambiente local estiver preparado.

## 7. Encerramento (30 s)

Retomar os três resultados: estimativa da espera (F1), acionamento do tutor (F2) e organização da fila (F3). Reforçar que a borda está especificada e contratada, sem afirmar que o protótipo físico/firmware foi implementado nesta versão.

## 8. Plano alternativo

Se a produção estiver indisponível:

- registrar horário e mensagem observada;
- não apresentar dado fictício como resultado real;
- usar capturas ou logs versionados, identificando-os como evidência anterior;
- explicar que a demonstração funcional ao vivo depende da disponibilidade da API e do banco.

## 9. Checklist do apresentador

- [ ] Health check verificado antes da apresentação.
- [ ] Telas Recepção, Veterinário, Painel TV e Histórico abertas.
- [ ] Atendimento de demonstração sem dados pessoais reais.
- [ ] Link do Tutor protegido e token não exposto.
- [ ] Caso de fila segregada preparado.
- [ ] Testes de contrato disponíveis para mostrar.
- [ ] Limites do MVP e do hardware futuro explicados.
