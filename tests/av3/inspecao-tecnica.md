# Inspeção técnica da implementação — AV3

**Tipo:** inspeção estática da branch testes/av3-banzeiro; não equivale a executar integralmente cada CT.

| CT | Evidência no código/branch | Resultado da inspeção |
|---|---|---|
| CT-001 | Register.js / CT-001.test.js | Cadastro exige nome, e-mail válido, senha e confirmação; teste usa Firebase simulado. Persistência real pendente. |
| CT-002 | Register.js / CT-002.test.js | Firebase duplicate email é apresentado com mensagem amigável; teste é simulado. |
| CT-003/004 | Login.js / CT-003/004.test.js | Login válido e rejeição de credenciais cobertos com mocks; sessão real não comprovada. |
| CT-005 | Login.js / CT-005.test.js | Conta com emailVerified=false sofre signOut e não navega. Envio e abertura do link e login posterior exigem Firebase/e-mail reais. |
| CT-006 | weatherService.js / Dashboard.js | Coordenadas fixas de Itacoatiara; não há seleção de Manaus, timestamp de atualização nem medição ≤5s. |
| CT-007 | weatherService.js / HourlyForecastCard.js | Endpoint de previsão retorna intervalo de três horas e serviço limita a oito itens; não demonstra 24 intervalos 00h–23h. |
| CT-008 | weatherService.js | Usa OpenWeather; AV1 cita Open-Meteo e CT-008 exige API oficial. Integração oficial não comprovada. |
| CT-009 | frontend/public/nivelPainel.html | Painel grava registradoEm/atualizadoEm com serverTimestamp e apresenta horário; sem teste integrado de gravação/consulta. |
| CT-010 | painel e firestore.rules | Painel exige conta administrativa verificada; regras restringem gravação ao admin verificado. Não foi implantado/testado no Emulator. |
| CT-011 | Dashboard.js / weatherService.js | Sem listener de reconexão, cache ou sincronização automática explícita. |
| CT-012 | componentes e estilos do dashboard | Ícones/textos existem; não há laudo WCAG 4,5:1 ou inspeção de dependência de cor. |
| CT-013 | serviços meteorológico/hidrológico | Sem amostra independente de 50 pares, tolerâncias e cálculo. |
| CT-014 | interface web | Sem evidência de sessões com cinco participantes, tempo ou questionário. |
| CT-015 | Register.js / CT-015.test.js | Testes cobrem nome vazio, e-mail inválido, senha curta e confirmação divergente. Falta confirmar ausência de gravação real. |
| CT-016 | weatherService.js / Dashboard.js | Sem cache/fallback/retry automático comprovado; serviço não trata explicitamente response.ok. |
| CT-017 | painel / firestore.rules | Formulário define min=0 e rejeita valores não numéricos/negativos; regras exigem nivel numérico ≥0. Falta teste no Emulator e preservação do registro anterior. |
| CT-018 | Firebase Authentication | Sem cenário de link expirado e já utilizado. |
| CT-019 | Dashboard.js / weatherService.js | Coordenadas fixas, sem campo de pesquisa de localidade. |

## Segurança do painel e Firestore

A versão anterior das regras Firestore liberava leitura e escrita globais. A branch atual substitui essa política por:
- leitura de perfil somente pelo próprio usuário autenticado;
- leitura de níveis por usuário autenticado;
- gravação de medições somente por administrador autenticado e com e-mail verificado;
- validação de nível numérico e maior ou igual a zero;
- negação explícita de acesso às demais coleções.

O painel exige login e só exibe seu conteúdo após validar a conta administrativa. As regras não foram implantadas no Firebase nem validadas no Emulator. Portanto, a configuração publicada permanece a confirmar. Não executar testes em produção.

## Outros achados técnicos
- A chave OpenWeather está em código cliente e pode ser extraída do bundle; restringir por domínio/quota e avaliar proxy server-side. Não registrar a chave em documentação.
- frontend/.env está versionado; variáveis REACT_APP_* são embutidas no bundle e não devem conter credenciais privadas.
- Lockfile frontend está dessincronizado: npm ci reportou ausência de yaml@2.9.1; CI usa npm install para frontend, enquanto backend usa npm ci.
- AV1 cita Realtime Database/Open-Meteo; código observado usa Cloud Firestore/OpenWeather. Confirmar e atualizar documentação arquitetural.

Os itens acima são achados estáticos e correções de branch. Não foram tratados como bugs reproduzidos em CT integrado.
