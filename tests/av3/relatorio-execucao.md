# Relatório de revisão e execução — AV3 BANZEIRO

**Projeto:** BANZEIRO — Sistema de Monitoramento Climático  
**Disciplina:** Teste, Verificação e Validação de Software — UFAM/ICET  
**Professor:** Carlos Alberto da Costa Barata  
**Data:** 09/12/2026  
**Repositório:** https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2  
**Branch avaliada:** testes/av3-banzeiro  
**Commit de código validado no CI:** 1675c7e2d8a37a5fb55eda5be5f1fe4bc71ca16e  
**Workflow:** https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2/actions/runs/48401787682  
**Pull request:** https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2/pull/20 (rascunho; não integrado à main).

## 1. Introdução e objetivo

Este relatório consolida a revisão cruzada dos documentos de Requisitos do BANZEIRO, Plano de Teste da AV1, Casos de Teste da AV2 e Critérios de Correção da AV3, além da inspeção do repositório e da execução automatizada disponível.

O objetivo é demonstrar o que foi implementado e executado, verificar a rastreabilidade entre requisitos e casos, registrar divergências entre documentação e código e distinguir evidências automatizadas de cenários integrados/manuais ainda pendentes.

Um CT da AV2 não é considerado aprovado apenas porque um teste unitário com mocks passou. A aprovação integral exige todas as pré-condições, entradas, passos e resultados esperados do caso original, acompanhados de evidências.

## 2. Documentos e fontes de referência

| Fonte | Uso nesta revisão |
|---|---|
| Documento de Requisitos — BANZEIRO (2 páginas) | Identificadores e descrições oficiais RF01–RF09 e RNF01–RNF03. |
| Plano de Teste de Software — AV1, versão 2.0 (42 páginas) | Estratégia, escopo, ambiente planejado, critérios de entrada/saída, riscos, indicadores e encerramento. |
| Casos de Teste da AV2 (67 páginas) | Base dos 19 casos CT-001 a CT-019, procedimentos, critérios quantitativos, matriz e modelo de execução/defeitos. |
| Critérios de Correção — AV3 (3 páginas) | Critérios de fidelidade, execução com evidências, relatório, rastreabilidade e qualidade formal. |
| Repositório BANZEIRO | Implementação, testes automatizados, configurações e workflow de integração contínua. |

**Precedência adotada:** o Documento de Requisitos define os IDs oficiais RF/RNF; a AV2 define os 19 CTs e seus procedimentos; a AV1 orienta a estratégia e os critérios de gestão; os Critérios AV3 definem a avaliação da entrega. Divergências da matriz antiga da AV1 são registradas como achados históricos e não substituem os identificadores oficiais.

## 3. Requisitos oficiais e rastreabilidade

| ID | Descrição oficial |
|---|---|
| RF01 | Permitir cadastro de usuários. |
| RF02 | Autenticar usuários via e-mail. |
| RF03 | Permitir consulta às previsões meteorológicas em tempo real. |
| RF04 | Exibir informações com ícones e cores acessíveis. |
| RF05 | Atualização automática dos dados quando houver conexão. |
| RF06 | Integração com órgãos meteorológicos oficiais. |
| RF07 | Navegação intuitiva para todos os perfis. |
| RF08 | Permitir ao administrador atualizar o nível dos rios. |
| RF09 | Permitir consultar a previsão do tempo para cada hora do dia. |
| RNF01 | Verificação de conta. |
| RNF02 | Precisão superior a 98% para dados meteorológicos/hidrológicos. |
| RNF03 | Interface acessível, com linguagem simples e ícones. |

A AV1 contém uma matriz anterior que criou RF10 para verificação de conta e trocou a identificação de RNF01/RNF02 em uma tabela agregada. A AV3 não perpetua esse erro: usa RNF01 para verificação, RNF02 para precisão e RNF03 para interface, conforme o Documento de Requisitos.

A matriz integral está em tests/av3/matriz-rastreabilidade.md; os 19 casos possuem arquivos individuais em tests/av3/casos/CT-001.md a CT-019.md.

## 4. Ambiente e procedimento de execução

### 4.1 Ambiente efetivamente observado no CI

| Item | Configuração observada |
|---|---|
| Executor | GitHub Actions |
| Sistema operacional | Ubuntu 26.04.1 LTS |
| Node.js | 20.20.2 |
| npm | 10.8.2 |
| Frontend | React 18 / React Scripts 5 |
| Automação frontend | Jest e React Testing Library |
| Backend | Node.js / Express |
| Automação backend | Jest e Supertest |
| Persistência do código | Firebase Cloud Firestore |
| Serviço meteorológico presente no código | OpenWeather |
| Repositório/branch | GitHub — testes/av3-banzeiro |

O Plano AV1 descreve como ambiente planejado Windows 11, Chrome/Firefox e Node 26.13.1. Isso não é o mesmo ambiente do CI. Não há evidência apresentada nesta execução de teste manual local em Chrome ou Firefox; portanto, esses navegadores não são declarados como testados.

### 4.2 Comandos efetivamente executados

**Frontend**
    cd frontend
    npm install
    npm test -- --watchAll=false
    npm run build

**Backend**
    cd backend
    npm ci
    npm test

O frontend usa npm install porque npm ci falhou na configuração atual do lockfile: o npm reportou que a entrada yaml@2.9.1 estava ausente do package-lock.json. A execução passou com npm install, mas a sincronização do lockfile permanece como pendência de manutenção. O backend executou npm ci.

### 4.3 Limites do ambiente

Os testes automatizados de frontend e serviços utilizam mocks para Firebase e respostas meteorológicas. Portanto, comprovam somente as asserções sobre comportamentos simulados. Não comprovam integração real com Firebase, OpenWeather/Open-Meteo, e-mail, dados de produção, navegador ou Vercel.

As regras Firestore alteradas na branch e o painel administrativo não foram implantados nem validados no Firebase Emulator/homologação. Nenhum teste de escrita foi realizado em produção.

## 5. Resultado da suíte automatizada

**Workflow 48401787682 — conclusão geral: sucesso.**

| Área | Suítes | Testes executados | Aprovados | Reprovados |
|---|---:|---:|---:|---:|
| Frontend | 12 | 18 | 18 | 0 |
| Backend | 4 | 4 | 4 | 0 |
| **Total** | **16** | **22** | **22** | **0** |

**Build do frontend:** concluído com sucesso (Compiled successfully).

A taxa de aprovação da suíte automatizada executada é:

**(22 testes aprovados ÷ 22 testes executados) × 100 = 100%.**

Essa taxa é da suíte de testes automatizados executada no CI. Ela não representa taxa de aprovação dos 19 CTs completos da AV2.

### 5.1 Arquivos executados

**Casos AV2 com automação parcial (8 IDs):**
- frontend/src/tests/av3/CT-001.test.js
- frontend/src/tests/av3/CT-002.test.js
- frontend/src/tests/av3/CT-003.test.js
- frontend/src/tests/av3/CT-004.test.js
- frontend/src/tests/av3/CT-005.test.js
- frontend/src/tests/av3/CT-006.test.js
- frontend/src/tests/av3/CT-007.test.js
- frontend/src/tests/av3/CT-015.test.js

Esses oito arquivos contêm 12 testes automatizados: CT-005 cobre o bloqueio pré-verificação e a permissão de login no estado verificado; CT-015 contém quatro variações de entrada; os outros seis CTs possuem um cenário cada. Todos passaram com serviços simulados. Os dados de e-mail e senha dos CT-003, CT-004 e CT-005 foram alinhados aos exemplos da AV2.

**Regressão auxiliar do frontend (4 suítes / 6 testes):**
- frontend/src/tests/regressao/Home.test.js
- frontend/src/tests/regressao/LoginVisibility.test.js
- frontend/src/tests/regressao/RiverService.test.js
- frontend/src/tests/regressao/WeatherServiceRain.test.js

**Testes auxiliares do backend (4 suítes / 4 testes):**
- backend/tests/health-route.test.js
- backend/tests/alerts-list.test.js
- backend/tests/alerts-create.test.js
- backend/tests/alerts-firestore-unavailable.test.js

Os testes auxiliares são identificados separadamente e não são contados como casos novos da AV2.

## 6. Situação dos 19 casos completos da AV2

O status abaixo é do CT original completo. “Parcial” significa que há automação para parte do comportamento, mas faltam passos/condições/resultados do caso AV2. Não equivale a “Aprovado”.

| CT | Requisito | Evidência atual | Status do CT completo |
|---|---|---|---|
| CT-001 | RF01 | Cadastro/perfil/e-mail de verificação testados com Firebase simulado; falta persistência real. | Parcial |
| CT-002 | RF01 | Erro de e-mail duplicado simulado; falta testar conta já existente e ausência de novo registro em Firestore real. | Parcial |
| CT-003 | RF02 | Login com usuário verificado simulado; falta sessão e acesso integrado. | Parcial |
| CT-004 | RF02 | Rejeição de credenciais simulada; falta validar comportamento integrado da sessão. | Parcial |
| CT-005 | RNF01/RF02 | Bloqueio de conta não verificada testado com mock; link válido e login pós-verificação pendentes. | Parcial |
| CT-006 | RF03 | Normalização da resposta testada; seleção de Manaus, fonte, hora de atualização e limite de 5 s não comprovados. | Parcial |
| CT-007 | RF09 | Um registro de previsão simulado mapeado; não comprova 24 horários de 00h a 23h. | Parcial |
| CT-008 | RF06 | Não houve teste real com API de órgão meteorológico oficial identificada. | Não executado |
| CT-009 | RF08 | Código do painel agora registra timestamp, mas não houve gravação/consulta integrada em homologação. | Não executado |
| CT-010 | RF08 | Painel e regras foram restringidos na branch; falta validação no Emulator/homologação com usuário comum e administrador. | Bloqueado |
| CT-011 | RF05 | Não houve ciclo de queda/retorno da conexão nem comprovação de sincronização automática. | Não executado |
| CT-012 | RF04/RNF03 | Não houve medição WCAG 4,5:1 nem inspeção de dependência de cor. | Não executado |
| CT-013 | RNF02 | Falta amostra de pelo menos 50 pares independentes, tolerâncias e cálculo. | Bloqueado |
| CT-014 | RF07/RNF03 | Falta sessão com cinco participantes sem treinamento, tempo e questionário. | Bloqueado |
| CT-015 | RF01 | Quatro entradas inválidas verificadas no componente; falta confirmar ausência de registro em Firebase real. | Parcial |
| CT-016 | RF06/RF03 | Não houve HTTP 500/timeout com cache, mensagem prevista e recuperação automática. | Não executado |
| CT-017 | RF08/RNF02 | Formulário e regras da branch rejeitam nível negativo; falta validar regras e preservação do registro no Emulator/homologação. | Bloqueado |
| CT-018 | RNF01/RF02 | Não foram executados cenários separados de link expirado e já utilizado. | Bloqueado |
| CT-019 | RF03/RNF03 | Dashboard usa coordenadas fixas e não apresenta busca de localidade. | Não executado |

### 6.1 Síntese dos CTs AV2

| Status do caso AV2 completo | Quantidade |
|---|---:|
| Aprovado integralmente | 0 |
| Reprovado integralmente | 0 |
| Parcial — automação relacionada, mas CT incompleto | 8 |
| Não executado | 6 |
| Bloqueado | 5 |
| **Total** | **19** |

Como nenhum dos 19 CTs foi executado integralmente com todas as suas condições e resultados esperados, não há taxa de aprovação global dos CTs AV2 a declarar. A taxa de 100% apresentada na seção 5 é exclusivamente da automação executada no CI.

## 7. Correções e achados técnicos

### 7.1 Correções realizadas na branch

| Referência | Alteração | Evidência/limite |
|---|---|---|
| CT-005 | Login verifica emailVerified, encerra a sessão se falso e apresenta mensagem de bloqueio. | Teste unitário passa com Auth simulado; link e-mail real continuam pendentes. |
| CT-015 | Cadastro exige nome, formato de e-mail, senha mínima de seis caracteres e confirmação igual. | Quatro cenários negativos automatizados passaram; falta confirmar ausência de registro real. |
| CT-009 | Painel grava registradoEm e atualizadoEm com timestamp do servidor e exibe o horário. | Sem execução integrada em Firestore. |
| CT-010 | Painel exige autenticação do administrador com e-mail verificado; regras deixam de liberar leitura/escrita globais. | Regras não implantadas nem validadas no Emulator/homologação; caso permanece bloqueado. |
| CT-017 | Formulário e regra de dados rejeitam nível não numérico/negativo. | Sem teste no Emulator; caso permanece bloqueado. |
| CI | npm install no frontend, sem --passWithNoTests; backend usa npm ci e npm test. | Corrige instalação prática para o CI, mas não elimina divergência do lockfile frontend. |

### 7.2 Defeitos e riscos pendentes

| ID/área | Gravidade | Impacto/requisito | Situação e ação necessária |
|---|---|---|---|
| CT-010 — autorização do painel/Firestore | Crítica até validar configuração publicada | Usuário comum poderia alterar nível de rio, afetando integridade dos dados — RF08. | A branch contém correção de código e regras, mas não foi implantada nem testada. Verificar regras ativas e executar teste de acesso direto no Emulator/homologação. |
| CT-006/007/008 — serviço meteorológico | Alta | Fonte e dados do sistema podem não corresponder ao escopo documentado — RF03, RF06 e RF09. | AV1 cita Open-Meteo; o serviço no código utiliza OpenWeather e coordenadas fixas. Decidir formalmente a fonte, selecionar localidade e implementar 24 intervalos, se esse requisito permanecer. |
| CT-011/016 — indisponibilidade e reconexão | Alta | Usuário pode ficar sem dados atualizados/cache — RF05/RF06. | Implementar e testar cache/fallback/retry com perda e retorno de conexão. |
| CT-017 — nível negativo | Alta | Valor hidrológico inválido poderia ser persistido — RF08/RNF02. | Validação de formulário e regras foi incluída na branch; falta validar no Emulator e verificar que o último valor válido permanece. |
| CT-013 — precisão | Alta | Não há comprovação da meta >98% — RNF02. | Obter amostra independente de 50 pares, aprovar tolerâncias e anexar memória de cálculo. |
| CT-014 — usabilidade | Média | Não há evidência de navegação intuitiva — RF07/RNF03. | Executar com cinco participantes, registrar tempo e questionário. |
| Chave meteorológica no cliente | Alta | A chave no código/bundle pode ser extraída e consumida por terceiros. | Restringir chave por domínio/quota, revisar exposição e avaliar proxy server-side. Não compartilhar a chave no relatório. |
| Lockfile frontend | Média | npm ci falha por divergência: falta entrada yaml@2.9.1. | Sincronizar package-lock.json com package.json e retornar à instalação determinística. |
| Dependências | Segurança/manutenção | Durante a instalação, npm reportou 110 avisos no frontend (6 baixos, 58 moderados, 41 altos, 5 críticos) e 50 no backend (1 baixo, 23 moderados, 21 altos, 5 críticos). | Executar análise das dependências afetadas e planejar atualização compatível; não aplicar correção forçada sem teste de regressão. |

Os itens acima incluem achados de inspeção estática e riscos pendentes; não são todos defeitos reproduzidos em execução manual. Não foi registrado defeito como “reprovado em CT integrado” sem evidência correspondente.

## 8. Avaliação em relação aos critérios do professor

| Critério AV3 | Avaliação da revisão |
|---|---|
| Implementação da suíte — 3,5 pontos | **Parcial.** Os 19 CTs têm arquivos individuais e rastreabilidade. Oito CTs possuem automação parcial; 11 ainda não têm automação individual completa. Vários cenários requerem integração/manual. |
| Execução — 2,5 pontos | **Parcial.** CI executou 22 testes automatizados com logs e build aprovado. Não houve execução integral dos 19 CTs AV2 em ambiente integrado, evidências manuais, WCAG, precisão ou usabilidade. |
| Relatório — 3,0 pontos | **Documentado, com limitações explícitas.** Lista os 19 CTs, resultados, status, taxa automatizada, riscos, conclusão e referências. Casos completos ainda não têm resultados integrados porque não foram executados. |
| Rastreabilidade — 0,5 ponto | **Atendida documentalmente na revisão.** IDs oficiais RF/RNF e CT-001 a CT-019 preservados; divergências da AV1 justificadas. Casos parciais são distinguidos de CTs completos. |
| Formal/qualidade — 0,5 ponto | **Atendido na organização revisada**, sujeito à conferência final dos artefatos e à atualização do lockfile/ambiente. |

Esta tabela é uma autoavaliação qualitativa de atendimento aos critérios; não é uma atribuição de nota do professor.

## 9. Conclusão e decisão de encerramento

A revisão melhorou a coerência entre os requisitos oficiais, os 19 casos AV2 e o código: corrigiu mapeamentos, separou casos e testes auxiliares, adicionou validações de cadastro, bloqueio de conta não verificada, proteção de painel, regras Firestore, validação de nível e timestamp de medição.

A suíte automatizada executada no GitHub Actions passou com 22/22 testes e build do frontend concluído. Isso comprova que os testes automatizados presentes executaram com sucesso no CI, mas não comprova os 19 CTs AV2 em sua totalidade.

**A AV3 deve ser considerada parcialmente concluída, não encerrada como validação integral do produto.** As pendências críticas para fechamento são: validar as regras de autorização no Firebase Emulator/homologação, executar CT-009/010/017 integrados, formalizar a fonte meteorológica, executar testes de indisponibilidade/reconexão, realizar a avaliação WCAG, obter os dados de precisão e executar as sessões de usabilidade.

## 10. Referências

- UNIVERSIDADE FEDERAL DO AMAZONAS. Instituto de Ciências Exatas e Tecnologias. **Requisitos Funcionais e Não Funcionais — Sistema BANZEIRO**. Documento fornecido pela equipe, 2 p.
- UNIVERSIDADE FEDERAL DO AMAZONAS. Instituto de Ciências Exatas e Tecnologias. **Plano de Teste de Software — BANZEIRO, AV1, versão 2.0**. Nov. 2026, 42 p.
- UNIVERSIDADE FEDERAL DO AMAZONAS. Instituto de Ciências Exatas e Tecnologias. **Casos de Teste — BANZEIRO, AV2**. Nov. 2026, 67 p.
- UNIVERSIDADE FEDERAL DO AMAZONAS. Instituto de Ciências Exatas e Tecnologias. **Critérios de Correção — AV3**. Professor Carlos Alberto da Costa Barata, 3 p.
- BANZEIRO. **Repositório de código-fonte e suíte automatizada**. GitHub: https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2. Branch testes/av3-banzeiro.
- GRAHAM, Dorothy et al. **Foundations of software testing: ISTQB certification**. Cengage Learning, 2007.
