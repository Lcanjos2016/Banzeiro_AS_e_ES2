# Matriz de rastreabilidade - AV3 BANZEIRO

Cada CT da AV2 possui especificação individual em `tests/av3/casos/CT-XXX.md`. Os cenários com automação parcial têm também um arquivo Jest por CT.

| CT / requisito AV2 | Código automatizado individual | Cobertura observada | Status do CT completo |
|---|---|---|---|
| CT-001 — RF01 / REQ-001 | `frontend/src/tests/av3/CT-001.test.js` | Cadastro, perfil e solicitação de verificação simulados; não comprova persistência real. | Não executado integralmente |
| CT-002 — RF01 / REQ-002 | `frontend/src/tests/av3/CT-002.test.js` | Rejeição de e-mail duplicado simulada; não comprova Firestore real ou mensagem exata. | Não executado integralmente |
| CT-003 — RF02 / REQ-003 | `frontend/src/tests/av3/CT-003.test.js` | Login e navegação com Firebase simulado; sem sessão integrada comprovada. | Não executado integralmente |
| CT-004 — RF02 (AV2 também menciona RF004) | `frontend/src/tests/av3/CT-004.test.js` | Rejeição de credenciais simulada; sem comprovação de sessão real. | Não executado integralmente |
| CT-005 — RNF01 | — | Requer conta não verificada, bloqueio no login e ativação por link. Login não verifica `emailVerified` antes de redirecionar. | Não executado integralmente |
| CT-006 — RF03 | `frontend/src/tests/av3/CT-006.test.js` | Normalização de resposta simulada; coordenadas fixas, sem medição de 5 s e sem hora de atualização. | Não executado integralmente |
| CT-007 — RF09 | `frontend/src/tests/av3/CT-007.test.js` | Mapeamento de um item simulado; não comprova 24 intervalos de 00h a 23h. | Não executado integralmente |
| CT-008 — RF06 | — | Integração real com API oficial não comprovada; teste com OpenWeather simulado não basta. | Não executado |
| CT-009 — RF08 | — | Teste auxiliar de leitura do histórico não comprova gravação administrativa. | Não executado |
| CT-010 — RF08 | — | Sem teste integrado de autorização; regras versionadas permitem leitura e escrita globais. | Bloqueado |
| CT-011 — RF05 | — | Requer ciclo offline/online e comprovação de sincronização automática. | Não executado |
| CT-012 — RF04 / RNF03 | — | Requer medição WCAG 4,5:1 e inspeção sem dependência exclusiva de cor. | Não executado |
| CT-013 — RNF02 | — | Requer 50 registros pareados, tolerâncias definidas e cálculo de precisão >98%. | Bloqueado |
| CT-014 — RF07 / RNF03 | — | Requer cinco participantes sem treinamento; até um minuto e ≥80% de avaliação positiva. | Bloqueado |
| CT-015 — RF01 | `frontend/src/tests/av3/CT-015.test.js` | Testa cidade ausente e senha curta; não cobre nome vazio, e-mail inválido e confirmação divergente. | Não executado integralmente |
| CT-016 — RF06 / RF03 | — | Requer HTTP 500/timeout, cache e recuperação em cenário integrado. | Não executado |
| CT-017 — RF08 / RNF02 | — | Inspeção indica que valor negativo não é rejeitado explicitamente; reprodução exige ambiente seguro. | Bloqueado |
| CT-018 — RNF01 / RF02 | — | Requer links separados expirado e já utilizado em homologação. | Bloqueado |
| CT-019 — RF03 / RNF03 | — | Dashboard usa coordenadas fixas e não apresenta fluxo de busca de localidade. | Não executado |

## Interpretação

- **Não executado integralmente:** existe automação parcial, mas os passos e resultados esperados da AV2 não foram todos comprovados.
- **Não executado:** não há evidência de execução completa.
- **Bloqueado:** exige dados oficiais, participantes ou uma configuração de segurança que ainda precisa ser preparada.

O CI anterior aprovou 14 testes frontend e quatro backend usando mocks. Esse total não significa que 18 casos da AV2 estejam aprovados.
