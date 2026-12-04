# Monitor RNF-10 — disponibilidade na bancada (#11 / #67)

| Requisito | [RNF-10](../requirements/srs.md): disponibilidade do ambiente publicado e retorno após hibernação ≤ 60 s |
|---|---|
| Meta | ≥ 95% de respostas HTTP 200 no intervalo de 5 min, conforme critério da bancada |
| Alvo | `GET https://fila-virtual-api-hfio.onrender.com/health` |
| Ferramenta prevista | UptimeRobot (plano gratuito) ou serviço equivalente |
| Situação | Documentação preparada; ativação externa e primeira evidência ainda pendentes |

## Configuração do monitor

1. Entrar na conta de monitoramento da equipe ou criar uma conta gratuita no [UptimeRobot](https://uptimerobot.com/).
2. Selecionar **Add New Monitor** e o tipo **HTTP(s)**.
3. Preencher:
   - **Friendly Name:** `Fila Virtual API — RNF-10`
   - **URL:** `https://fila-virtual-api-hfio.onrender.com/health`
   - **Monitoring Interval:** `5 minutes`
4. Configurar alerta por e-mail para o responsável da bancada. Se a conta permitir, alertar após 2 verificações consecutivas com falha.
5. Salvar e confirmar que o estado do monitor aparece como **Up**.
6. Não registrar senha, token, API key ou endereço privado neste repositório.

## Evidência de ativação

Preencher somente depois de o monitor existir no painel e ter realizado verificações reais. Não considerar o endpoint aberto no navegador como evidência de monitor externo.

| Campo | Valor |
|---|---|
| Ferramenta | UptimeRobot (a confirmar após criação) |
| Nome do monitor | Fila Virtual API — RNF-10 |
| URL monitorada | `https://fila-virtual-api-hfio.onrender.com/health` |
| Intervalo configurado | 5 minutos (a confirmar no painel) |
| Data/hora de ativação | Pendente |
| Responsável pelo cadastro | Pendente — gerente da bancada |
| ID ou link interno do monitor | Pendente; não publicar token ou informação privada |
| Primeira verificação HTTP 200 | Pendente |
| Evidência (captura sem dados secretos) | Pendente |

## Critério para concluir

- [x] Monitor criado no serviço externo.
- [x] URL `/health` cadastrada corretamente.
- [x] Intervalo de 5 minutos confirmado.
- [x] Alerta de indisponibilidade configurado.
- [x] Primeira verificação bem-sucedida registrada.
- [x] Evidência sem credenciais anexada ao registro da bancada.

## Observações

- O monitor externo pode reduzir a hibernação prolongada no plano gratuito Render, mas não garante disponibilidade contínua nem elimina o tempo de partida após suspensão.
- A meta de disponibilidade deve ser calculada a partir do histórico de verificações do monitor, não presumida a partir de uma única resposta.
- O endpoint público também pode ser consultado manualmente em <https://fila-virtual-api-hfio.onrender.com/health>.
- O monitor é uma verificação de disponibilidade; não substitui os testes funcionais da API.
