# Análise de consistência entre Requisitos, Plano AV1, Casos AV2 e implementação — BANZEIRO

**Fontes:** Documento de Requisitos (2 páginas); Plano de Teste AV1, versão 2.0 (42 páginas); Casos de Teste AV2 (67 páginas); Critérios de Correção AV3 (documento do professor).  
**Base técnica:** repositório Lcanjos2016/Banzeiro_AS_e_ES2, branch testes/av3-banzeiro.

## 1. Precedência documental

1. O PDF de Requisitos é a fonte oficial para IDs RF/RNF e suas descrições.
2. A AV2 é a fonte oficial para os 19 CTs, seus IDs, requisitos associados, pré-condições, entradas, passos e resultados esperados.
3. A AV1 é a fonte de planejamento: escopo, estratégia, ambiente previsto, critérios de entrada/saída, equipe, recursos e riscos.
4. Os Critérios AV3 determinam como avaliar implementação, execução, evidências, rastreabilidade e relatório.

Quando a matriz antiga da AV1 divergir do Documento de Requisitos ou da AV2, a AV3 mantém os códigos oficiais e os CT-001 a CT-019 da AV2.

## 2. Requisitos oficiais

| ID | Descrição |
|---|---|
| RF01 | Permitir cadastro de usuários. |
| RF02 | Autenticar usuários via e-mail. |
| RF03 | Permitir consulta às previsões meteorológicas em tempo real. |
| RF04 | Exibir informações com ícones, cores acessíveis. |
| RF05 | Atualização automática dos dados quando houver conexão. |
| RF06 | Integração com órgãos meteorológicos oficiais. |
| RF07 | Navegação intuitiva para todos os perfis de usuários. |
| RF08 | Permitir ao administrador atualizar o nível dos rios. |
| RF09 | Permitir ao usuário consultar a previsão do tempo para cada hora do dia. |
| RNF01 | Verificação de conta. |
| RNF02 | Precisão superior a 98% para dados meteorológicos/hidrológicos. |
| RNF03 | Interface acessível, linguagem simples e ícones. |

## 3. Divergências e decisões da AV3

| Tema | Documentos | Código/estado atual da branch | Tratamento |
|---|---|---|---|
| Verificação de conta | Requisito oficial RNF01; AV2 CT-005 e CT-018. A matriz antiga da AV1 criou RF10 para essa função. | Login verifica emailVerified, faz signOut quando falso e tem teste unitário simulado. | AV3 mantém RNF01. Bloqueio pré-verificação implementado; envio/abertura de link válido e cenário expirado ainda exigem Firebase/e-mail reais. |
| Precisão | RNF02 >98%; AV2 CT-013 exige ao menos 50 pares e cálculo >98%. | Não existe amostra pareada nem memória de cálculo no repositório. | Não afirmar precisão comprovada. CT-013 bloqueado até definição de fontes, tolerâncias e dados independentes. |
| Interface acessível | RNF03 e RF04; AV2 CT-012 usa WCAG 4,5:1. | Interface possui ícones/textos, mas não há medições documentadas. | CT-012 depende de inspeção WCAG; CT-014 depende de cinco participantes. |
| API meteorológica | AV1 cita Open-Meteo; AV2 CT-008 requer API oficial efetivamente configurada. | weatherService.js usa OpenWeather e coordenadas fixas de Itacoatiara. | Divergência registrada. Não classificar OpenWeather como órgão oficial. CT-008 não executado até decisão e contrato documentados. |
| Banco de dados | AV1 cita Firebase Realtime Database. | Código usa Cloud Firestore no frontend e Firebase Admin/Firestore no backend. | Divergência arquitetural a confirmar; requisitos não prescrevem tecnologia de persistência. |
| Versão | AV1 identifica versão de item de teste como 3.0.0. | package.json de frontend/backend indica 1.0.0; não há tag de release do produto vinculada às evidências. | Não declarar 3.0.0 testada sem build/tag verificável. Associar resultados ao commit e workflow efetivos. |
| Ambiente | AV1 prevê Windows 11, Chrome/Firefox e Node 26.13.1. | GitHub Actions usa Ubuntu 26.04.1, Node 20.20.2 e npm 10.8.2. | Declarar separadamente ambiente planejado e CI. Não afirmar teste manual local sem evidência. |
| Dependências | Lockfile frontend está versionado. | npm ci do frontend falha porque falta a entrada yaml@2.9.1; npm install é usado no CI frontend. Backend usa npm ci. | Pendência: sincronizar package-lock.json com package.json para retornar à instalação determinística. |
| Painel/segurança | AV2 CT-010 exige bloquear usuário comum; CT-017 rejeita valores inválidos. | Branch exige login administrativo verificado; regras Firestore restringem gravação ao admin verificado e rejeitam nível não numérico/negativo. | Correção incluída na branch, ainda não implantada nem testada no Firebase Emulator/homologação. CT-010/017 continuam bloqueados para validação integrada. |
| Nível/data-hora | AV2 CT-009 solicita valor e data/hora da atualização. | Painel grava registradoEm/atualizadoEm com serverTimestamp e exibe o horário. | Melhoria implementada; falta prova integrada de persistência e consulta comum. |
| IDs dos CTs | AV1 contém grupos antigos CT01–CT09 e mapeamentos inconsistentes. AV2 contém CT-001 a CT-019. | Suíte individual usa IDs AV2. Testes backend e regressão são auxiliares. | AV3 preserva CT-001 a CT-019; auxiliares não são contados como CTs oficiais. |

## 4. Mapeamento RNF correto

- RNF01 = verificação de conta (CT-005 e CT-018).
- RNF02 = precisão superior a 98% (CT-013).
- RNF03 = interface acessível, linguagem simples e ícones (CT-012, CT-014 e CT-019).

A matriz antiga da AV1 criou RF10 para verificação de conta e trocou o sentido de RNF01/RNF02 em tabela agregada. Essa tabela não deve ser reproduzida na AV3.

## 5. Limitações remanescentes

- CT-008: API oficial, endpoint e contrato ainda precisam de decisão formal.
- CT-010/017: regras da branch precisam ser testadas no Emulator/homologação; ainda não foram implantadas.
- CT-011/016: cache, sincronização online, retry e recuperação de serviço não estão comprovados.
- CT-012: falta laudo de contraste WCAG.
- CT-013: faltam 50 pares de dados independentes e tolerâncias.
- CT-014: faltam cinco participantes e questionários.
- CT-018: faltam links/contas de homologação para expirado e já utilizado.
- CT-019: dashboard usa coordenadas fixas e não apresenta pesquisa de localidade.
- O lockfile frontend precisa ser sincronizado para que npm ci volte a ser utilizado.

## 6. Conclusão

A AV3 usa os IDs oficiais RF01–RF09/RNF01–RNF03 e CT-001–CT-019. A branch corrige validações de cadastro, bloqueio de conta não verificada, proteção do painel, regras Firestore, validação de nível negativo e timestamp das medições. As alterações de segurança ainda não foram implantadas nem validadas em homologação, e vários CTs dependem de APIs, dados externos, rede, acessibilidade ou participantes. Essas limitações permanecem explícitas, sem aprovação presumida.
