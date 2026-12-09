# Inspeção técnica do código para a AV3

**Tipo:** inspeção estática da implementação na branch testes/av3-banzeiro. Esta inspeção identifica código e riscos; não equivale à execução manual/integrada de cada CT.

| CT | Evidência no código/branch | Conclusão da inspeção |
|---|---|---|
| CT-001 | Register.js e CT-001.test.js | Cadastro exige nome, e-mail válido, senha e confirmação iguais; automação usa Firebase simulado. Persistência real pendente. |
| CT-002 | Register.js e CT-002.test.js | Erro auth/email-already-in-use apresenta mensagem amigável; automação simula Firebase. |
| CT-003/004 | Login.js e testes CT-003/004 | Login válido e rejeição de credenciais cobertos com mocks; sessão integrada não comprovada. |
| CT-005 | Login.js e CT-005.test.js | Conta com emailVerified=false sofre signOut e não navega. Envio/abertura de link e login posterior ainda requerem Firebase/e-mail real. |
| CT-006 | weatherService.js e Dashboard.js | Coordenadas fixas de Itacoatiara; sem seleção de Manaus, horário de última atualização ou medição ≤5 s. |
| CT-007 | weatherService.js e HourlyForecastCard.js | Serviço limita retorno a oito itens de previsão em intervalos de três horas; não demonstra 24 horários 00h–23h. |
| CT-008 | weatherService.js | Integração usa OpenWeather; AV1 cita Open-Meteo e CT-008 exige API oficial identificada. CT-008 não está comprovado. |
| CT-009 | frontend/public/nivelPainel.html | Painel grava registradoEm/atualizadoEm por timestamp do servidor e mostra horário na tabela. Falta teste integrado de gravação e leitura por usuário comum. |
| CT-010 | frontend/public/nivelPainel.html e firestore.rules | Painel exige login e e-mail verificado da conta administrativa. Regras Firestore restringem gravação ao administrador verificado. Não houve validação no Emulator nem implantação; CT permanece bloqueado. |
| CT-011 | Dashboard.js e weatherService.js | Não há listener de reconexão, cache ou sincronização automática explícita. |
| CT-012 | Componentes e estilos do dashboard | Existem ícones/textos; não há medição WCAG 4,5:1 ou inspeção de dependência de cor. |
| CT-013 | Serviços meteorológico/hidrológico | Não há amostra independente de 50 pares, tolerâncias e cálculo de precisão. |
| CT-014 | Interface web | Sem evidência de sessões com cinco participantes, tempo ou questionário. |
| CT-015 | Register.js e CT-015.test.js | Quatro entradas inválidas são testadas no componente. Falta verificar ausência de gravação em Firebase real. |
| CT-016 | weatherService.js e Dashboard.js | Sem cache/fallback e retry automático comprovados; serviço não trata explicitamente response.ok. |
| CT-017 | nivelPainel.html e firestore.rules | Formulário define min=0 e rejeita valores não numéricos/negativos; regras exigem nivel numérico e ≥0. Falta testar as regras no Emulator/homologação e preservar registro anterior. |
| CT-018 | Firebase Authentication | Sem cenário de link expirado e já utilizado. |
| CT-019 | Dashboard.js e weatherService.js | Coordenadas fixas e sem campo de pesquisa de localidade. |

## Segurança do painel e Firestore

A versão anterior das regras Firestore liberava leitura e escrita globais. A branch atual substitui essa política por:
- leitura do perfil apenas pelo próprio usuário autenticado;
- leitura dos níveis por usuário autenticado;
- gravação de medições somente pelo administrador autenticado e com e-mail verificado;
- validação de nível numérico e maior ou igual a zero;
- negação explícita para outras coleções.

O painel servido por frontend/public/nivelPainel.html exige login e só mostra conteúdo após confirmar a conta administrativa. As regras ainda não foram implantadas no Firebase nem testadas no Emulator. Assim, a configuração atualmente publicada permanece não confirmada; validar no Firebase Console/Emulator antes de liberar.

## Outros pontos técnicos

- frontend/src/App.js: rota /admin foi ajustada para redirecionar ao HTML do painel após AdminRoute.
- A chave OpenWeather está incluída em código cliente e pode ser recuperada pelo navegador; restringir/rotacionar a chave e avaliar proxy server-side. Não tratar chave cliente como segredo.
- frontend/.env está versionado; variáveis REACT_APP_* são embutidas no bundle. Não colocar credenciais privadas ali.
- Lockfile do frontend está dessincronizado: npm ci reportou ausência de yaml@2.9.1. O workflow usa npm install no frontend até corrigir o lockfile. Backend permanece em npm ci.

Nenhum bug runtime foi confirmado nos CTs manuais porque os cenários integrados ainda não foram executados. Os itens acima são achados de inspeção estática/correções em branch.
