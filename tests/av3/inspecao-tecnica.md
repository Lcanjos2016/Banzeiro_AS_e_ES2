# Inspeção técnica do código para a AV3

**Natureza:** inspeção estática da branch `main`, complementada pela suíte executada no GitHub Actions.  
**Limite:** as observações abaixo foram identificadas pela leitura dos arquivos-fonte. Não equivalem a uma execução manual no navegador nem a uma operação real no Firebase/OpenWeather.

## Achados relevantes para os casos da AV2

| Caso | Arquivo observado | Achado estático | Consequência para o teste |
|---|---|---|---|
| CT-005 | `frontend/src/components/Login.js` | O login chama `signInWithEmailAndPassword` e redireciona pelo e-mail, mas não verifica `user.emailVerified`. | O código não implementa o bloqueio descrito no CT-005. Requer teste com conta não verificada em ambiente de teste; não declarar aprovado. |
| CT-006 | `frontend/src/services/weatherService.js`; `frontend/src/components/Dashboard.js` | A consulta usa coordenadas fixas (latitude/longitude) e o dashboard não oferece seleção/pesquisa de localidade nesse fluxo. O serviço não registra horário da última atualização. | O cenário AV2 pede Manaus-AM selecionada e exibição do horário. O código não demonstra esse fluxo completo. |
| CT-007 | `frontend/src/services/weatherService.js`; `frontend/src/components/dashboard/HourlyForecastCard.js` | A chamada utiliza o endpoint de previsão de 5 dias da OpenWeather e limita o resultado a oito itens. A interface exibe os itens retornados, sem implementação de 24 posições horárias 00h–23h nem destaque explícito da hora atual. | Cobertura do requisito RF09 não demonstrada; CT-007 permanece pendente. |
| CT-008 | `frontend/src/services/weatherService.js` | A fonte configurada no serviço é OpenWeather. O repositório não evidencia configuração de API de órgão meteorológico oficial nem identificação da fonte na interface/logs. | A integração com a fonte definida no CT-008 não está comprovada. |
| CT-009 | `frontend/public/nivelPainel.html` | Há gravação de registros no Firestore. A entrada de data é fornecida pelo operador; não há evidência de registro automático de data/hora da atualização no formato solicitado pelo caso. | É necessário validar persistência, data/hora e consulta com usuário comum em ambiente Firebase de teste. |
| CT-010 | `frontend/public/nivelPainel.html`; `firestore.rules` | O HTML público do painel não contém controle de autenticação visível no código examinado. As regras versionadas permitem leitura e escrita em todos os documentos sem condição de usuário. | Risco crítico de autorização. Não testar gravação em produção. O CT-010 não deve ser aprovado sem corrigir e validar regras de segurança em ambiente isolado. |
| CT-011 | `frontend/src/components/Dashboard.js`; `frontend/src/services/weatherService.js` | Os dados são carregados no efeito inicial do dashboard. Não foi localizado listener de evento `online`, mecanismo de cache ou rotina explícita de sincronização automática após reconexão. | O comportamento esperado no CT-011 não está implementado/demonstrado. |
| CT-012 | `frontend/src/components/dashboard/WeatherCard.js`; estilos do dashboard | Há ícones e textos na interface, mas não há medição de contraste registrada nem evidência de verificação de compreensão sem depender de cor. | Exige inspeção com ferramenta WCAG e evidência visual; permanece pendente. |
| CT-013 | Serviços meteorológico/hidrológico | Não foi localizado conjunto de 50 registros oficiais pareados nem rotina de cálculo da taxa de precisão. | Exige dados de referência, tolerâncias definidas e memória de cálculo; permanece pendente. |
| CT-014 | Interface do dashboard | Não existe evidência de estudo com cinco participantes, medição de tempo ou questionário de avaliação. | Exige teste de usabilidade com participantes reais; permanece pendente. |
| CT-015 | `frontend/src/components/Register.js` | Nome não é obrigatório e não há campo de confirmação de senha. O código valida senha com pelo menos seis caracteres e exige cidade, além dos atributos HTML required em e-mail/senha. | O caso AV2 pede nome vazio, e-mail malformado, senha curta e confirmação diferente. A aplicação atual não permite executar exatamente a entrada de confirmação diferente; cobertura parcial. |
| CT-016 | `frontend/src/services/weatherService.js`; `frontend/src/components/Dashboard.js` | O serviço não verifica explicitamente `response.ok` e não há fallback/cache implementado. O dashboard trata rejeições com mensagem genérica. | Não comprova mensagem específica, exibição de cache e atualização após restabelecimento esperadas no CT-016. |
| CT-017 | `frontend/public/nivelPainel.html` | A validação do salvamento confere campos vazios e `isNaN(nivel)`, mas não rejeita explicitamente nível negativo. O campo number não define atributo `min`. | Possível defeito: valor negativo pode ser aceito pelo código do cliente. Deve ser reproduzido somente em ambiente de teste com Firebase isolado. |
| CT-019 | `frontend/src/services/weatherService.js`; `frontend/src/components/Dashboard.js` | O serviço trabalha com coordenadas fixas; não foi localizado campo de pesquisa de localidade no fluxo do dashboard analisado. | O cenário de localidade inexistente não tem fluxo correspondente; permanece pendente. |

## Observação de segurança prioritária

O arquivo `firestore.rules` versionado contém uma regra global que libera `read` e `write` para qualquer requisição. Isso representa risco de acesso e alteração não autorizados aos dados do Firestore caso essas regras estejam publicadas no projeto utilizado. A inspeção do repositório, sozinha, não comprova quais regras estão atualmente implantadas no Firebase. A confirmação deve ser feita no console do Firebase, e a validação deve ocorrer com dados de teste.

## Como interpretar estes achados

- **Inspeção estática:** conclusão obtida pela leitura do código.
- **Teste automatizado:** execução de uma asserção automatizada, geralmente com serviços simulados.
- **Teste integrado/manual:** validação com aplicação, conta, serviço externo e dados reais de homologação.
- Uma inspeção estática pode revelar lacunas e riscos, mas não deve ser registrada como execução aprovada de um CT.
