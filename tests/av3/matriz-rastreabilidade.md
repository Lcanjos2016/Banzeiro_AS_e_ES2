# Matriz de rastreabilidade — AV3 BANZEIRO

A matriz utiliza os IDs oficiais de requisitos e preserva os 19 CTs da AV2. A existência de automação parcial não significa aprovação do caso completo.

| CT | Requisito(s) | Código automatizado individual | Cobertura observada | Status do CT completo |
|---|---|---|---|---|
| CT-001 | RF01 | frontend/src/tests/av3/CT-001.test.js | Cadastro/perfil/e-mail de verificação simulados; sem persistência real. | Parcial |
| CT-002 | RF01 | frontend/src/tests/av3/CT-002.test.js | E-mail duplicado simulado, mensagem amigável, sem gravação; falta conta real/consulta ao banco. | Parcial |
| CT-003 | RF02 | frontend/src/tests/av3/CT-003.test.js | Login verificado com e-mail e senha exemplares da AV2, por Firebase simulado; sem sessão Firebase real. | Parcial |
| CT-004 | RF02 | frontend/src/tests/av3/CT-004.test.js | Rejeição simulada usando e-mail e senha incorreta exemplares da AV2; sem sessão integrada. | Parcial |
| CT-005 | RNF01/RF02 | frontend/src/tests/av3/CT-005.test.js | Bloqueio pré-verificação e login liberado no estado verificado, ambos simulados; falta enviar/abrir link real e validar pós-verificação integrada. | Parcial |
| CT-006 | RF03 | frontend/src/tests/av3/CT-006.test.js | Normalização de resposta simulada; sem seleção Manaus, timestamp ou medida de 5 s. | Parcial |
| CT-007 | RF09 | frontend/src/tests/av3/CT-007.test.js | Mapeamento de um item simulado; não verifica 24 intervalos 00h–23h. | Parcial |
| CT-008 | RF06 | — | Integração com órgão oficial não executada; AV1 cita Open-Meteo, código usa OpenWeather. | Não executado |
| CT-009 | RF08 | — | Painel grava timestamp e exibe horário; falta gravação/consulta integrada em homologação. | Não executado |
| CT-010 | RF08 | — | Painel exige admin verificado e regras Firestore restringem escrita; falta validação Emulator/homologação. | Bloqueado |
| CT-011 | RF05 | — | Sem ciclo offline/online e comprovação de sincronização automática. | Não executado |
| CT-012 | RF04/RNF03 | — | Sem medição WCAG 4,5:1 e inspeção de dependência de cor. | Não executado |
| CT-013 | RNF02 | — | Falta amostra de 50 pares independentes, tolerâncias e cálculo. | Bloqueado |
| CT-014 | RF07/RNF03 | — | Falta sessão com cinco participantes, tempo e questionário. | Bloqueado |
| CT-015 | RF01 | frontend/src/tests/av3/CT-015.test.js | Quatro entradas inválidas testadas no componente; falta consulta ao Firebase real. | Parcial |
| CT-016 | RF06/RF03 | — | Sem HTTP 500/timeout com cache, mensagem e recuperação automática. | Não executado |
| CT-017 | RF08/RNF02 | — | Formulário e regras rejeitam nível negativo; falta validação no Emulator e preservação do registro. | Bloqueado |
| CT-018 | RNF01/RF02 | — | Links de verificação expirado e já utilizado não executados. | Bloqueado |
| CT-019 | RF03/RNF03 | — | Dashboard usa coordenadas fixas e não possui busca de localidade. | Não executado |

## Distribuição dos status dos CTs completos

| Status | Quantidade |
|---|---:|
| Aprovado integralmente | 0 |
| Reprovado integralmente | 0 |
| Parcial | 8 |
| Não executado | 6 |
| Bloqueado | 5 |
| **Total** | **19** |

Os oito casos parciais possuem testes automatizados para comportamentos específicos; nenhum deles está integralmente aprovado conforme todos os passos/resultados esperados da AV2. Seis não foram executados e cinco estão bloqueados.

## Mapeamento oficial
RNF01 = verificação de conta (CT-005/018); RNF02 = precisão >98% (CT-013); RNF03 = acessibilidade/linguagem simples (CT-012/014/019). A matriz antiga da AV1 tinha RF10 e trocas de RNF; essa divergência é registrada em analise-consistencia-fontes.md e não substitui a especificação oficial.
