# Manual do usuário — Fila Virtual

| Campo | Valor |
|---|---|
| Aplicação | Fila Virtual — clínica veterinária |
| Ambiente | Produção |
| Endereço principal | <https://fila-virtual-lemon.vercel.app> |
| API | <https://fila-virtual-api-hfio.onrender.com> |
| Última atualização | 2026-12-03 |

Este manual descreve o uso das telas disponíveis no ambiente publicado. A aplicação é acessada pelo navegador; não é necessário instalar um aplicativo.

## 1. Acesso às telas

Use os endereços abaixo. As rotas são definidas por hash (`#/...`), portanto mantenha o trecho depois de `#` ao copiar o endereço.

| Tela | Endereço |
|---|---|
| Recepção / Fila | <https://fila-virtual-lemon.vercel.app/#/recepcao> |
| Veterinário | <https://fila-virtual-lemon.vercel.app/#/veterinario> |
| Painel TV | <https://fila-virtual-lemon.vercel.app/#/painel> |
| Cadastro | <https://fila-virtual-lemon.vercel.app/#/cadastro> |
| Histórico | <https://fila-virtual-lemon.vercel.app/#/historico> |
| Tutor | Link individual gerado pela Recepção: `https://fila-virtual-lemon.vercel.app/#/tutor/<token>` |

As telas internas da clínica ficam disponíveis pela navegação lateral. O acesso operacional deve respeitar os perfis e as credenciais definidos pela equipe; não compartilhe credenciais ou links individuais publicamente.

## 2. Recepção

Acesse **Recepção / Fila** (`#/recepcao`).

1. Consulte as colunas de fila e os atendimentos em andamento.
2. Para registrar uma chegada, abra a ação de novo ingresso.
3. Informe espécie, porte, tipo de atendimento e os marcadores aplicáveis (por exemplo, reativo, cio ou isolamento).
4. Confirme o ingresso. O sistema apresenta o código, a posição e a faixa de espera estimada.
5. Copie ou apresente ao tutor o link individual/QR Code gerado para acompanhar o atendimento.
6. Selecione a fila/coluna adequada ao caso; os casos de isolamento permanecem segregados da fila comum.

A estimativa é apresentada como faixa p50–p90. O sistema organiza a espera e não substitui avaliação ou decisão clínica do médico-veterinário.

## 3. Veterinário

Acesse **Veterinário** (`#/veterinario`).

1. Consulte os casos aguardando e os atendimentos em andamento.
2. Use **Chamar próximo** para iniciar o próximo atendimento disponível (quando houver filas distintas, selecione a fila correspondente).
3. A classificação de emergência é uma ação exclusiva do perfil veterinário. Confira o caso e confirme a ação quando solicitado.
4. Ao terminar, encerre o atendimento para registrar o realizado e alimentar o histórico.
5. Se necessário, utilize as ações disponíveis na tela para remover uma classificação ou cancelar um caso, observando as confirmações apresentadas.

O sistema não calcula gravidade nem recomenda triagem; a classificação de emergência é feita pelo profissional.

## 4. Painel TV

Acesse **Painel TV** (`#/painel`) em uma tela dedicada da recepção.

- Exibe as filas separadas por cães, gatos, silvestres e isolamento.
- Mostra os atendimentos em andamento e a situação da sala de isolamento.
- Atualiza os dados da fila automaticamente.
- Pode ser aberto em uma nova aba pelo link **Painel TV** na navegação da clínica.

O painel é uma tela de consulta. Não registra ingressos nem substitui as ações da Recepção ou do Veterinário. O painel físico baseado em ESP32 é especificação de hardware para uma versão futura; esta rota é o painel web.

## 5. Cadastro

Acesse **Cadastro** (`#/cadastro`).

A tela possui abas para:

- **Tutor:** cadastrar nome e telefone do responsável.
- **Animal:** associar o animal a um tutor e informar seus dados cadastrais.
- **Peso:** registrar uma medição de peso para um animal.
- **Termo:** registrar o termo associado ao tutor e ao animal.
- **Agenda:** consultar/criar agendamentos conforme os campos disponíveis.

Preencha os campos obrigatórios e aguarde a confirmação da tela. Confira se o tutor/animal selecionado é o correto antes de salvar. Dados pessoais e PINs de acesso devem ser tratados como informações restritas da clínica.

## 6. Histórico

Acesse **Histórico** (`#/historico`).

1. Escolha o dia desejado.
2. Opcionalmente, filtre por tipo de atendimento.
3. Clique em **Atualizar**.
4. Consulte os atendimentos encerrados, as esperas previstas p50/p90, a espera realizada, o erro e o erro absoluto.
5. Consulte o erro médio absoluto geral e os indicadores por tipo.

O histórico é alimentado pelos atendimentos encerrados. Se não houver registros no filtro selecionado, a tela informa que não há atendimentos encerrados.

## 7. Link do Tutor

O link do tutor é individual e contém um token. A Recepção deve copiar o endereço gerado no ingresso e enviá-lo somente ao responsável daquele atendimento.

Ao abrir o link, o tutor pode:

- acompanhar o código e a posição na fila;
- consultar a faixa estimada de espera e o critério de acionamento;
- decidir se permite ou recusa o pedido de localização, quando apresentado;
- confirmar que está a caminho após receber o acionamento.

A localização é opcional. Se o tutor recusar, o fluxo continua com o critério de tempo fixo. O link não deve ser publicado em grupos ou compartilhado com terceiros.

## 8. Indisponibilidade e suporte

- Se uma tela indicar falha de conexão, atualize a página e tente novamente.
- Se o ingresso não for confirmado, não presuma que foi registrado; verifique a fila antes de criar outro.
- Se o link individual estiver inválido, solicite à Recepção que confira o atendimento.
- Se a API estiver indisponível, siga o procedimento operacional de contingência da clínica e registre o ocorrido para a equipe técnica.

A API possui endpoint de saúde em <https://fila-virtual-api-hfio.onrender.com/health>. Esse endereço é destinado à verificação técnica, não ao uso cotidiano do tutor.
