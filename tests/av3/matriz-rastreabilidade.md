# Matriz de rastreabilidade - AV3 BANZEIRO

Esta matriz preserva os identificadores CT-001 a CT-019 e os requisitos associados conforme aparecem na AV2. Onde a documentação original apresenta divergência de códigos, a observação foi mantida sem padronização presumida. A coluna de cobertura resume o que foi localizado no repositório e o que foi efetivamente comprovado pela execução automatizada. O status refere-se ao CT completo da AV2, não apenas a um teste unitário com mock.

| CT / requisito AV2 | Implementação / artefato | Cobertura observada na AV3 | Status do CT completo |
|---|---|---|---|
| CT-001 — RF01 / REQ-001 | `Register.js`; `Register.test.js`; Firebase Auth e Firestore | Teste automatizado de cadastro, perfil e solicitação de verificação passou com Firebase simulado. Persistência real e todos os passos do caso não foram comprovados. | Não executado integralmente |
| CT-002 — RF01 / REQ-002 | `Register.js`; `Register.test.js`; Firebase Auth | Teste acrescentado para rejeição de e-mail já utilizado passou com erro simulado. Não comprova o texto exato da mensagem nem consulta a uma conta real já cadastrada. | Não executado integralmente |
| CT-003 — RF02 / REQ-003 | `Login.js`; `Login.test.js`; Firebase Auth | Teste de login e navegação passou com usuário simulado. Não comprova sessão real, conta ativa nem acesso integrado ao dashboard. | Não executado integralmente |
| CT-004 — RF02 (AV2 menciona RF004) | `Login.js`; `Login.test.js`; Firebase Auth | Teste de rejeição de credenciais passou com erro simulado. A mensagem e a ausência de sessão real não foram verificadas no ambiente integrado. | Não executado integralmente |
| CT-005 — RNF01 | `Register.js`; `Login.js`; Firebase Auth | O cadastro solicita o envio do link de verificação. `Login.js` não verifica `emailVerified` antes de redirecionar; o bloqueio pré-verificação e o fluxo posterior não foram testados integralmente. | Não executado integralmente |
| CT-006 — RF03 | `weatherService.js`; `Dashboard.js`; `weatherService.test.js` | Normalização de resposta simulada passou. O serviço usa coordenadas fixas; não há seleção de Manaus-AM, apresentação do horário da última atualização ou medição do limite de 5 s. | Não executado integralmente |
| CT-007 — RF09 | `weatherService.js`; `HourlyForecastCard.js`; `weatherService.test.js` | Mapeamento de resposta simulada passou. O serviço limita o retorno a até oito itens do endpoint de previsão; não comprova 24 intervalos de 00h a 23h nem destaque da hora atual. | Não executado integralmente |
| CT-008 — RF06 | `weatherService.js`; OpenWeather; `weatherService.test.js` | O teste utiliza resposta simulada da OpenWeather. Não foi comprovada comunicação real com API de órgão meteorológico oficial, identificação da fonte ou comparação dos dados. | Não executado |
| CT-009 — RF08 | `nivelPainel.html`; `riverService.js`; `riverService.test.js` | Há teste de leitura/normalização do histórico. A gravação administrativa, a data/hora do registro e a consulta posterior por usuário comum não foram executadas de forma integrada. | Não executado |
| CT-010 — RF08 | `AdminRoute.js`; `nivelPainel.html`; `firestore.rules` | Não houve tentativa integrada de acesso. As regras versionadas permitem leitura e escrita globais; o teste fica bloqueado até validar regras seguras em ambiente isolado. | Bloqueado |
| CT-011 — RF05 | `Dashboard.js`; `weatherService.js` | Não foi localizado teste de ciclo offline/online. O código examinado não demonstra listener de reconexão, cache ou sincronização automática explícita. | Não executado |
| CT-012 — RF04 / RNF03 | `WeatherCard.js`; estilos do dashboard | Existem ícones e textos, mas não foi realizada medição WCAG de contraste 4,5:1 nem inspeção para verificar compreensão sem depender de cor. | Não executado |
| CT-013 — RNF02 | Serviços meteorológico e hidrológico | Não há amostra pareada de pelo menos 50 registros oficiais, tolerâncias definidas ou memória de cálculo para demonstrar precisão superior a 98%. | Bloqueado |
| CT-014 — RF07 / RNF03 | Interface do dashboard | Não foi conduzida sessão com cinco participantes sem treinamento, com medição de tempo, conclusão sem ajuda e questionário de avaliação. | Bloqueado |
| CT-015 — RF01 | `Register.js`; `Register.test.js` | Testes automatizados cobrem cidade ausente e senha curta. O caso AV2 exige também nome vazio, e-mail malformado e confirmação divergente; o formulário não possui campo de confirmação e nome não é obrigatório. | Não executado integralmente |
| CT-016 — RF06 / RF03 | `weatherService.js`; `Dashboard.js` | Não foi executado cenário HTTP 500/timeout com cache, mensagem específica e recuperação. O serviço não verifica explicitamente `response.ok` e o dashboard apresenta mensagem genérica quando a promessa rejeita. | Não executado |
| CT-017 — RF08 / RNF02 | `frontend/public/nivelPainel.html` | A inspeção estática indica que a validação não rejeita explicitamente nível negativo e o campo não define `min`. A reprodução foi bloqueada para evitar gravação com regras inseguras. | Bloqueado |
| CT-018 — RNF01 / RF02 | Firebase Authentication; `Register.js` | Não foram criadas contas e links separados em homologação para comprovar o tratamento de link expirado e já utilizado. | Bloqueado |
| CT-019 — RF03 / RNF03 | `weatherService.js`; `Dashboard.js` | Não foi executada pesquisa por localidade inexistente. O dashboard usa coordenadas fixas e não foi localizado fluxo de busca de cidade. | Não executado |

## Interpretação dos status

- **Não executado integralmente:** existe teste automatizado relacionado, mas os pré-requisitos, passos e resultados do CT da AV2 não foram todos comprovados.
- **Não executado:** não houve execução do cenário completo com evidências suficientes.
- **Bloqueado:** a execução depende de uma condição de segurança, dados oficiais ou participantes que não estavam disponíveis/preparados.
- **Aprovado/Reprovado:** somente devem ser atribuídos após execução integral do caso e comparação de todos os resultados esperados.

A execução automatizada do CI em 07/12/2026 obteve 14 testes frontend e quatro testes backend aprovados. Esses 18 testes automatizados não equivalem a 18 casos da AV2 aprovados, pois os testes usam mocks e cobrem apenas partes dos cenários.
