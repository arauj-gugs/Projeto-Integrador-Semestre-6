# Portfólio — Fila Virtual

> **Repositório oficial da Empresa 02:** `https://github.com/arauj-gugs/Projeto-Integrador-Semestre-6` (mantido por `arauj-gugs`). Este é o **único repositório oficial** da equipe para fins de avaliação; forks pessoais/históricos (como `epilihP/Projeto-Integrador-Semestre-6`) não devem ser considerados.

## Equipe

Empresa **02** do 6º período de Engenharia de Computação (UNASP-EC, 2026/2). Divisão em três frentes e quatro squads registrada no [ADR-000](adr/000-divisao-e-frentes.md) (revisado em 2026-12-02).

| Papel / squad | Integrantes |
|---|---|
| Gerente de projeto | Gustavo Vieira |
| Arquiteto | Gustavo Vieira |
| Squad 1 — Fila (F3), frente Domínio | Luís Gabriel |
| Squad 2 — Estimativa (F1), frente Domínio | Gustavo Vieira, Guilherme Pires _(Gabriel Ciloé e Kevilly Vitória deixaram a equipe)_ |
| Squad 3 — Tutor (F2), frente Canais | Jenifer Gomes |
| Squad 4 — Campo e hardware, frente Borda | Philipe Gonçalves, Bruno Avelino |

Demais colaboradores ativos em PRs, revisões, testes e correções da bancada (Cleive Costa, Kristian Apaza, Leonardo Portugal, Lucas Freitas Dias Gonçalves e Pedro Brito) têm autoria registrada no histórico do repositório oficial e consolidada na ata de encerramento.

## Tema

Sistema de fila e chamada para clínicas veterinárias: o tutor espera fora da recepção e é chamado na hora certa.

## Escopo

- **F1** — estimativa de espera por tipo de atendimento, em faixa p50–p90, calibrada com dados coletados na clínica parceira.
- **F2** — acionamento do tutor pela distância (posição pedida só em momentos-chave), com alternativa por tempo fixo para quem recusa a localização.
- **F3** — filas segregadas em pelo menos dois eixos, com regra de desempate, recurso compartilhado tratado e emergência classificada pelo veterinário.
- Esquema de hardware (totem de check-in ou painel de chamada); implementação na v2.

Fora do escopo: decisão clínica, rastreamento contínuo, app nativo.

## Como rodar / verificar

Stack: Node.js 24 + Fastify + Zod, React + Vite, PostgreSQL ([ADR-004](adr/004-escolha-da-stack.md)). Os comandos de instalação, execução e testes estão no [README da raiz](../README.md#como-rodar). CI: [`docs-lint`](../.github/workflows/docs-lint.yml) + [`ci`](../.github/workflows/ci.yml) (`typecheck`, `test`, `integration`); detalhes em [scm-plan.md](scm-plan.md) e [ci-registro.md](ci-registro.md).

## Links

- [Manual do usuário](manual-usuario.md)
- [Gestão — riscos e custos](gestao/riscos-e-custos.md) · [EAP e escopo](gestao/eap-e-escopo.md)
- [Roteiro de demonstração — Anexo H](roteiro-demonstracao.md)

- [Processo](process.md)
- [Métricas](metrics.md)
- [Requisitos](requirements/)
- [Campo — entrevista, decisões e autorização (R2)](campo/) — [autorização](campo/autorizacao-clinica.md) · [protocolo](campo/protocolo-coleta.md) · [janelas 1–4](campo/janela-1-registro.md) ([2](campo/janela-2-registro.md), [3](campo/janela-3-registro.md), [4 meta 40/4](campo/janela-4-registro.md)) · [série consolidada #65](campo/serie-registro.md)
- [RFC de arquitetura](rfc/rfc-001-arquitetura-mvp.md)
- [ADR-005 — hardware de borda](adr/005-escolha-do-hardware.md) (totem, painel, HTTP, 5 V)
- [Hardware — esquemas C5](hardware/esquema-registro.md) ([painel](hardware/esquema-painel.md), [totem](hardware/esquema-totem.md)) · [contrato Borda #64](hardware/contrato-borda-registro.md)
- [Bancada cruzada #67](bancada/ambiente-registro.md) · [manual de acesso](manual-bancada.md) · [relatório contra Empresa Mocha (#69, D01–D18)](bancada/relatorio-bancada-cruzada-mocha.md) · [respostas B01–B41 (#70)](bancada/respostas-b01-b41.md) · [reclassificação higiene cadastro](bancada/reclassificacao-higiene.md)
- [Plano de SCM](scm-plan.md)
- [Estratégia de testes](test-strategy.md)
- [Lições aprendidas (#15)](licoes-aprendidas.md)
- [Devolutiva da avaliação final (30/11)](avaliacao/devolutiva-avaliacao-final-2026-11-30.md) ([PDF](avaliacao/devolutiva-avaliacao-final-2026-11-30.pdf))
