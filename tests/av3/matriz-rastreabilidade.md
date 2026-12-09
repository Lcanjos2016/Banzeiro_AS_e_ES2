# Matriz de rastreabilidade — AV3 BANZEIRO

A matriz utiliza os identificadores oficiais do documento de Requisitos e preserva os 19 IDs CT-001 a CT-019 da AV2. Cada caso está especificado individualmente em `tests/av3/casos/`. A existência de automação parcial não significa aprovação do caso completo.

| CT | Requisito(s) | Código automatizado individual | Cobertura observada | Status do CT completo |
|---|---|---|---|---|
| CT-001 | RF01 | `frontend/src/tests/av3/CT-001.test.js` | Cadastro, perfil, envio de verificação e gravação simulada do perfil. Não comprova persistência real no Firestore. | Parcial — não executado integralmente |
| CT-002 | RF01 | `frontend/src/tests/av3/CT-002.test.js` | Erro `auth/email-already-in-use` simulado, mensagem amigável e ausência de gravação. Não comprova conta duplicada real nem consulta ao banco. | Parcial — não executado integralmente |
| CT-003 | RF02 | `frontend/src/tests/av3/CT-003.test.js` | Login simulado com conta verificada, criação mockada de perfil e navegação. Não comprova sessão Firebase real. | Parcial — não executado integralmente |
| CT-004 | RF02 | `frontend/src/tests/av3/CT-004.test.js` | Rejeição simulada de credenciais e ausência de navegação. Não comprova sessão/segurança integrada. | Parcial — não executado integralmente |
| CT-005 | RNF01 / RF02 | `frontend/src/tests/av3/CT-005.test.js` | Login de conta simulada não verificada; verifica signOut, mensagem e ausência de navegação. Envio/abertura do link válido e login pós-verificação exigem Firebase/e-mail reais. | Parcial — não executado integralmente |
| CT-006 | RF03 | `frontend/src/tests/av3/CT-006.test.js` | Normalização de resposta simulada. Não testa seleção de Manaus-AM, fonte oficial, timestamp de atualização ou limite de cinco segundos. | Parcial — não executado integralmente |
| CT-007 | RF09 | `frontend/src/tests/av3/CT-007.test.js` | Mapeamento de um item de previsão simulado. Não verifica 24 intervalos de 00h a 23h ou destaque do horário atual. | Parcial — não executado integralmente |
| CT-008 | RF06 | — | Não foi executada integração real com órgão meteorológico oficial. AV1 cita Open-Meteo; código atual usa OpenWeather. | Não executado |
| CT-009 | RF08 | — | Painel exige autenticação administrativa e grava `registradoEm`/`atualizadoEm` via `serverTimestamp()`; ainda falta executar gravação, data/hora e consulta em homologação. | Não executado |
| CT-010 | RF08 | — | Painel exige login administrativo verificado; regras Firestore restringem gravação ao administrador verificado. Falta validar regras no Emulator/homologação e tentativa com usuário comum. | Bloqueado — validação integrada de autorização pendente |
| CT-011 | RF05 | — | Não foi executado ciclo offline/online; código não demonstra cache e sincronização automática. | Não executado |
| CT-012 | RF04 / RNF03 | — | Não há laudo de contraste WCAG 4,5:1 nem inspeção da compreensão sem depender de cor. | Não executado |
| CT-013 | RNF02 | — | Não há amostra pareada de pelo menos 50 registros, tolerâncias aprovadas ou memória de cálculo. | Bloqueado — falta dado de referência |
| CT-014 | RF07 / RNF03 | — | Não há registro de sessão com cinco participantes sem treinamento, cronometragem e questionário. | Bloqueado — participantes pendentes |
| CT-015 | RF01 | `frontend/src/tests/av3/CT-015.test.js` | Quatro entradas independentes: nome vazio, e-mail inválido, senha curta e confirmação divergente. Testa bloqueio no componente; falta conferir ausência de registro real no Firebase. | Parcial — não executado integralmente |
| CT-016 | RF06 / RF03 | — | Não foi executado cenário HTTP 500/timeout com cache, mensagem prevista, horário e recuperação automática. | Não executado |
| CT-017 | RF08 / RNF02 | — | Formulário rejeita nível negativo e regras Firestore exigem valor numérico ≥0. Falta validar regra e persistência em Emulator/homologação. | Bloqueado — validação integrada pendente |
| CT-018 | RNF01 / RF02 | — | Não foram preparados links separados de verificação expirado e já utilizado. | Bloqueado — conta e links de homologação pendentes |
| CT-019 | RF03 / RNF03 | — | Dashboard usa coordenadas fixas e não apresenta fluxo de pesquisa de localidade. | Não executado |

## Distribuição dos status dos 19 casos completos

| Status | Quantidade |
|---|---:|
| Aprovado integralmente | 0 |
| Reprovado integralmente | 0 |
| Cobertura automatizada parcial | 8 |
| Não executado | 6 |
| Bloqueado | 5 |
| **Total** | **19** |

Os oito casos com cobertura parcial têm automação aprovada para comportamentos específicos, mas não satisfazem todos os passos e resultados esperados da AV2. Seis casos não tiveram cenário completo executado. Cinco dependem de segurança, dados de referência ou participantes. Nenhum dos 19 CTs deve ser declarado integralmente aprovado neste momento.

## Mapeamento oficial que prevalece

- RNF01 = verificação de conta (CT-005 e CT-018).
- RNF02 = precisão superior a 98% (CT-013).
- RNF03 = interface acessível, linguagem simples e ícones (CT-012, CT-014 e CT-019).
- CT-012 também se relaciona a RF04; CT-014 a RF07; CT-016 a RF06/RF03; CT-017 a RF08/RNF02; CT-018 a RNF01/RF02; CT-019 a RF03/RNF03.

A matriz antiga do Plano AV1 continha mapeamento anterior (inclusive RF10 para verificação de conta e troca de RNF01/RNF02). Essa divergência está documentada em `analise-consistencia-fontes.md`, mas não substitui os IDs do documento oficial de requisitos nem os CTs da AV2.
