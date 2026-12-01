# Ambiente de bancada — registro (issue #67)

| Campo | Valor |
|---|---|
| Issue | [#67](https://github.com/arauj-gugs/Projeto-Integrador-Semestre-6/issues/67) |
| Marco | S6 — Três features (09/11) · congelamento S7 (16/11) |
| Status | `validacao_parcial` — telas públicas; conferência automatizada da API bloqueada por desafio Cloudflare |
| Manual | [manual-bancada.md](../manual-bancada.md) |
| Dados de teste | [dados-teste.md](dados-teste.md) |
| Deploy | [deploy.md](deploy.md) · [render.yaml](../../render.yaml) |
| Monitor RNF-10 | [monitor-rnf10.md](monitor-rnf10.md) |
| Última atualização | 2026-12-01 |

A empresa concorrente testa a partir de **16/11** ([stakeholders](../requirements/stakeholders.md)). A página web está acessível. A conferência automatizada da API recebeu um desafio anti-bot da Cloudflare (HTTP 403), então o estado real da aplicação ainda precisa ser confirmado em um navegador ou pela equipe que administra a hospedagem. A **#67 permanece aberta** até a API e o roteiro de teste estarem validados.

---

## Critérios da issue #67

| Critério | Estado | Evidência |
|---|---|---|
| Ambiente publicado | Validação parcial | Vercel responde HTTP 200 na raiz; conferência automatizada de `/health` recebeu desafio Cloudflare (HTTP 403), sem confirmar a resposta da aplicação (2026-12-01) |
| Dados de teste | Parcial | [`scripts/seed-bancada.mjs`](../../scripts/seed-bancada.mjs) + [dados-teste.md](dados-teste.md) |
| Usuários recepção e veterinário | Parcial | Header `x-perfil` documentado no [manual](../manual-bancada.md) |
| Instruções no manual | Parcial | [manual-bancada.md](../manual-bancada.md) (URLs das telas preenchidas; API ainda não validada) |

---

## URLs (preencher após deploy)

| Serviço | URL | Health |
|---|---|---|
| API (Render) | `https://fila-virtual-api.onrender.com` | Conferência automatizada de `GET /health` recebeu desafio Cloudflare (HTTP 403; 2026-12-01); testar em navegador/equipe de hospedagem |
| Telas (Vercel) — recepção | `https://fila-virtual.vercel.app/#/recepcao` | HTTP 200 na raiz do site |
| Telas (Vercel) — veterinário | `https://fila-virtual.vercel.app/#/veterinario` | HTTP 200 na raiz do site |
| Telas (Vercel) — tutor | `https://fila-virtual.vercel.app/#/tutor/<token>` | Requer token válido |
| OpenAPI | _(pendente — /docs quando habilitado)_ | — |

---

## Pré-requisitos (bloqueadores)

| Dependência | Dono | Estado |
|---|---|---|
| `apps/api` com `npm run start` + `/health` | Squad 1 | Entregue no repo |
| Deploy Render + Neon | Gerente / Squad 1 | `render.yaml` + migrate no build |
| `apps/web` + `vercel.json` | Squad 3 | Config no repo; URL após deploy |
| Monitor 5 min (RNF-10) | Gerente | [monitor-rnf10.md](monitor-rnf10.md) — configurar após URL |
| Seed pós-deploy | Qualquer integrante | `node scripts/seed-bancada.mjs` |

---

## Como fechar a #67

1. Publicar API (e telas) conforme [deploy.md](deploy.md).
2. Configurar monitor e colar referência em [monitor-rnf10.md](monitor-rnf10.md).
3. Executar seed na URL pública; atualizar tabela de URLs acima.
4. Revisar [manual-bancada.md](../manual-bancada.md) com URLs reais; entregar PDF/link à empresa B.
5. Evidência no PR: log do seed + screenshot health 200.
6. Commit `docs(bancada): ...` com **`Closes #67`**.

---

## Estado em memória (v0.1)

A API atual **não persiste** fila no PostgreSQL. Reinício do Render **apaga** a fila — repopular com o seed após cada deploy ou restart documentado no manual.
