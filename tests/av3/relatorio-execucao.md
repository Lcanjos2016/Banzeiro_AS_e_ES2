# Relatório de execução - AV3 BANZEIRO

**Projeto:** BANZEIRO – Sistema de Monitoramento Climático  
**Atividade:** AV3 – Teste e Verificação  
**Data da execução automatizada:** 07/12/2026  
**Repositório:** `Lcanjos2016/Banzeiro_AS_e_ES2`  
**Branch:** `testes/av3-banzeiro`  
**Commit testado:** `ea4efd21a6acac6f63dd9ef24c00de0798e9630b`  
**Workflow CI:** [Execução 47891349687](https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2/actions/runs/47891349687)  
**Pull request:** [PR #20 – AV3](https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2/pull/20)

## 1. Objetivo

Registrar a execução da suíte automatizada disponível no repositório e distinguir os resultados automatizados dos 19 casos de teste completos definidos na AV2. O relatório não considera um teste unitário com mock como comprovação de integração real ou como execução integral de um caso manual.

## 2. Ambiente utilizado

| Item | Ambiente observado no CI |
|---|---|
| Executor | GitHub Actions |
| Sistema operacional | Ubuntu 26.04.1 LTS |
| Node.js | 20.20.2 |
| npm | 10.8.2 |
| Frontend | React 18 / React Scripts 5 |
| Testes frontend | Jest e React Testing Library |
| Backend | Node.js / Express |
| Testes backend | Jest e Supertest |
| Persistência | Firebase / Cloud Firestore (mock nos testes automatizados) |
| Serviço meteorológico | OpenWeather (respostas simuladas nos testes automatizados) |

Os testes executados pelo CI utilizam mocks em chamadas aos serviços Firebase e meteorológico. Nenhuma credencial real ou dado de produção foi utilizado como parte desta execução automatizada.

## 3. Comandos executados

O workflow existente no repositório executou:

**Frontend**
```bash
cd frontend
npm install
npm test -- --watchAll=false --passWithNoTests
npm run build
```

**Backend**
```bash
cd backend
npm ci
npm test -- --passWithNoTests
```

## 4. Resultado da suíte automatizada

<badge>Execução CI concluída com sucesso</badge>

| Área | Suítes | Testes | Aprovados | Reprovados |
|---|---:|---:|---:|---:|
| Frontend | 5 | 14 | 14 | 0 |
| Backend | 1 | 4 | 4 | 0 |
| **Total** | **6** | **18** | **18** | **0** |

**Build do frontend:** concluído com sucesso.

### 4.1 Arquivos de teste executados

| Arquivo | Resultado observado |
|---|---|
| `frontend/src/tests/regressao/Home.test.js` | 2 testes aprovados |
| `frontend/src/tests/av3/CT-001.test.js`, `CT-002.test.js` e `CT-015.test.js` | 4 testes aprovados |
| `frontend/src/tests/av3/CT-003.test.js` e `CT-004.test.js`; visibilidade da senha em `frontend/src/tests/regressao/LoginVisibility.test.js` | 3 testes aprovados |
| `frontend/src/tests/regressao/RiverService.test.js` | 2 testes aprovados |
| `frontend/src/tests/av3/CT-006.test.js` e `CT-007.test.js`; teste complementar em `frontend/src/tests/regressao/WeatherServiceRain.test.js` | 3 testes aprovados |
| arquivos individuais em `backend/tests/` | 4 testes aprovados |

Os logs do workflow são a evidência da execução. O link da execução acima permite consultar as saídas do GitHub Actions para os jobs `frontend` e `backend`.

## 5. Situação dos 19 casos definidos na AV2

**Regra de classificação:** o status abaixo considera a execução integral do CT, com seus pré-requisitos, entradas, passos e todos os resultados esperados. Um teste automatizado parcial aprovado não aprova automaticamente o caso completo.

| ID | Status do CT completo | Evidência automatizada parcial / justificativa |
|---|---|---|
| CT-001 | Não executado integralmente | Teste de cadastro, criação de perfil e solicitação do e-mail de verificação passou com Firebase simulado; não comprova persistência real. |
| CT-002 | Não executado integralmente | Teste de rejeição de e-mail duplicado passou com erro de autenticação simulado; não valida mensagem exatamente como especificada nem banco real. |
| CT-003 | Não executado integralmente | Teste de login com usuário simulado e `emailVerified: true` passou; não comprova sessão real e acesso às funcionalidades em ambiente integrado. |
| CT-004 | Não executado integralmente | Teste de credenciais rejeitadas passou com erro simulado; não foi validada a mensagem exata nem a ausência de sessão real. |
| CT-005 | Não executado integralmente | O teste de cadastro verifica a chamada de envio do link; não testa bloqueio do login antes da verificação, clique no link e login posterior. |
| CT-006 | Não executado integralmente | Teste de normalização de dados meteorológicos simulados passou; não houve seleção de Manaus-AM nem medição do limite de 5 segundos. |
| CT-007 | Não executado integralmente | Teste de mapeamento de previsão simulada passou com um item; não comprova 24 intervalos de 00h a 23h ou destaque da hora atual. |
| CT-008 | Não executado | Não foi testada comunicação real com API de órgão meteorológico oficial, nem comparação com a fonte identificada. |
| CT-009 | Não executado | Os testes existentes de níveis do rio cobrem leitura/normalização do histórico; não executam a gravação administrativa e a consulta posterior por usuário comum. |
| CT-010 | Bloqueado | Não foi realizada tentativa real de acesso/gravação. A regra versionada do Firestore permite leitura e escrita globais; é necessário ambiente isolado e regra de autorização segura antes de validar. |
| CT-011 | Não executado | Não foi realizado o ciclo físico de desconexão e reconexão com observação da sincronização automática. |
| CT-012 | Não executado | Não foi feita medição de contraste WCAG 4,5:1 nem inspeção da compreensão sem dependência de cor. |
| CT-013 | Bloqueado | Não havia amostra pareada de pelo menos 50 registros oficiais com mesma localidade/período e tolerâncias definidas para calcular a precisão. |
| CT-014 | Bloqueado | Não foi conduzida sessão com cinco participantes sem treinamento, com cronometragem e questionário. |
| CT-015 | Não executado integralmente | Dois testes automatizados verificam cidade ausente e senha curta; não cobrem todos os dados da AV2 (nome vazio, e-mail sem @ e confirmação divergente). O formulário atual não contém campo de confirmação de senha. |
| CT-016 | Não executado | Não foi executado cenário integrado de HTTP 500/timeout, exibição de cache, mensagem específica e recuperação automática. |
| CT-017 | Bloqueado | A inspeção do código indica ausência de validação explícita para nível negativo. Não foi tentada gravação real, pois as regras atuais versionadas não demonstram isolamento seguro. |
| CT-018 | Bloqueado | Não foram criadas contas e links de verificação de teste separados para cenário expirado e já utilizado. |
| CT-019 | Não executado | Não foi realizada pesquisa por localidade inexistente; o fluxo de dashboard analisado utiliza coordenadas fixas e não mostra campo de pesquisa. |

### 5.1 Síntese por status dos CTs completos

| Status | Quantidade |
|---|---:|
| Aprovado | 0 |
| Reprovado | 0 |
| Bloqueado | 5 |
| Não executado integralmente | 14 |
| **Total** | **19** |

A contagem acima é dos casos completos da AV2. Separadamente, a suíte automatizada executou 18 testes unitários/de componentes com resultado aprovado. Não se deve interpretar os 18 testes automatizados como 18 CTs da AV2 aprovados.

## 6. Análise de defeitos e riscos identificados

Não foi registrado defeito como confirmado por execução manual, pois os CTs completos ainda não foram executados com ambiente integrado e evidência observável. A inspeção estática identificou, entretanto, pontos que exigem correção ou reprodução:

| Referência | Achado | Impacto potencial | Próxima ação |
|---|---|---|---|
| CT-010 / segurança | `firestore.rules` versionado libera leitura e escrita para qualquer requisição. O painel público analisado não contém autenticação visível. | Crítico: risco de acesso e alteração não autorizados, caso essas regras estejam implantadas. | Verificar regras ativas no Firebase; restringir por identidade/perfil; testar no projeto de homologação. |
| CT-005 | O fluxo de login não consulta `emailVerified` antes de redirecionar. | Alto: conta não verificada pode não ser bloqueada conforme o caso. | Implementar/validar a regra de bloqueio e testar os dois estados da conta. |
| CT-007 | Previsão do serviço retorna até oito itens do endpoint de previsão, em vez de demonstrar 24 períodos horários. | Alto: requisito RF09 não demonstrado. | Definir fonte/contrato de dados horários e validar 00h–23h. |
| CT-008 | Código meteorológico consultado usa OpenWeather; não há comprovação de API de órgão oficial. | Alto: integração descrita no RF06 não comprovada. | Definir fonte oficial e registrar endpoint, parâmetros, status e origem. |
| CT-011 / CT-016 | Não foi localizado mecanismo explícito de cache/sincronização automática após reconexão. | Alto: continuidade de informação durante falhas não demonstrada. | Definir comportamento offline e testar perda/retorno de conexão. |
| CT-017 | Validação do painel não rejeita explicitamente valor negativo. | Alto: dado hidrológico inválido pode ser persistido. | Adicionar limite de domínio e testar em banco isolado. |
| Dependências | O `npm install` do frontend reportou 110 avisos na árvore de dependências (6 baixos, 58 moderados, 41 altos e 5 críticos). O `npm ci` do backend reportou 50 (1 baixo, 23 moderados, 21 altos e 5 críticos). | Risco de segurança e manutenção; são resultados de auditoria de dependências diretas/transitivas e não provam, por si só, explorabilidade no sistema. | Executar `npm audit`, avaliar cada dependência afetada e planejar atualizações compatíveis. |

Os achados acima são resultados de inspeção de código, não defeitos confirmados por execução. O detalhe técnico está em `tests/av3/inspecao-tecnica.md`.

## 7. Conclusão

A execução no GitHub Actions confirmou que a suíte automatizada atualmente presente compila e executa com sucesso: 14 testes de frontend, quatro testes de backend e build do frontend concluído. A suíte oferece cobertura parcial dos fluxos de cadastro, autenticação e transformação de dados, mas ainda não implementa nem executa integralmente os 19 CTs da AV2.

Os principais impedimentos para declarar os CTs completos como aprovados são a ausência de execução integrada com Firebase e API meteorológica, os cenários de segurança e sincronização, a falta de amostra oficial para precisão, a avaliação com participantes e a ausência de evidências de contraste. O trabalho da AV3 deve ser considerado parcialmente concluído até que esses cenários sejam executados e documentados.

## 8. Referências

- UNIVERSIDADE FEDERAL DO AMAZONAS. Instituto de Ciências Exatas e Tecnologias. **Documentação de Testes – Sistema BANZEIRO: AV2 – Base de testes, casos, procedimentos e avaliação da testabilidade**. Documento revisado fornecido para a atividade.
- UNIVERSIDADE FEDERAL DO AMAZONAS. Instituto de Ciências Exatas e Tecnologias. **Critérios de Correção – AV3**. Documento fornecido para a atividade.
- BANZEIRO. Repositório de código-fonte e execução automatizada. [GitHub – Banzeiro_AS_e_ES2](https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2).


## 9. Organização individual dos casos de teste

Os 19 casos da AV2 estão separados em arquivos individuais em `tests/av3/casos/`, identificados de `CT-001.md` a `CT-019.md`. Os sete cenários que possuem automação parcial foram separados em arquivos Jest independentes em `frontend/src/tests/av3/`. Testes auxiliares de regressão e do backend também foram divididos por cenário. Casos sem automação permanecem documentados como pendentes ou bloqueados, sem criação de testes vazios.
