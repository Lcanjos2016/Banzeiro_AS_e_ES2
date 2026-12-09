# Análise de consistência — Requisitos, AV1, AV2 e implementação

**Fontes:** Documento de Requisitos (2 páginas); Plano de Teste AV1, versão 2.0 (42 páginas); Casos de Teste AV2 (67 páginas); Critérios de Correção AV3 (3 páginas).  
**Base técnica:** branch testes/av3-banzeiro.

## 1. Precedência documental
1. Documento de Requisitos: IDs oficiais RF01–RF09 e RNF01–RNF03.
2. AV2: IDs CT-001–CT-019, pré-condições, dados, passos e resultados esperados.
3. AV1: estratégia, ambiente planejado, critérios de entrada/saída, riscos e indicadores.
4. Critérios AV3: implementação, execução com evidência, relatório, rastreabilidade e qualidade formal.

A matriz antiga da AV1 tem um mapeamento histórico divergente: cria RF10 para verificação de conta e troca a identificação dos requisitos não funcionais. A AV3 usa RNF01=verificação, RNF02=precisão e RNF03=acessibilidade, conforme o Documento de Requisitos.

## 2. Requisitos oficiais
| ID | Descrição |
|---|---|
| RF01 | Cadastro de usuários |
| RF02 | Autenticação via e-mail |
| RF03 | Consulta meteorológica em tempo real |
| RF04 | Ícones e cores acessíveis |
| RF05 | Atualização automática após retorno da conexão |
| RF06 | Integração com órgãos meteorológicos oficiais |
| RF07 | Navegação intuitiva |
| RF08 | Atualização de níveis dos rios pelo administrador |
| RF09 | Previsão do tempo hora a hora |
| RNF01 | Verificação de conta |
| RNF02 | Precisão superior a 98% |
| RNF03 | Interface acessível, simples e com ícones |

## 3. Divergências encontradas
| Tema | Documento/planejamento | Código observado | Tratamento AV3 |
|---|---|---|---|
| Verificação de conta | Oficial: RNF01; AV2 CT-005/CT-018. AV1 criou RF10 em matriz antiga. | Login agora verifica emailVerified, encerra sessão se falso e possui teste unitário simulado. | Mantido RNF01; links reais e fluxo pós-verificação ainda dependem de integração. |
| Precisão | RNF02; CT-013 exige ≥50 pares e >98%. | Não há amostra pareada nem memória de cálculo. | CT-013 bloqueado até fonte independente, tolerâncias e dataset aprovados. |
| Acessibilidade | RNF03/RF04; CT-012 define WCAG 4,5:1. | Há ícones/textos, sem medições. | CT-012 pendente de laudo WCAG; CT-014 pendente de participantes. |
| API meteorológica | AV1 cita Open-Meteo; RF06 exige integração oficial. | weatherService.js utiliza OpenWeather e coordenadas fixas de Itacoatiara. | Divergência explícita; não classificar OpenWeather como órgão oficial. CT-008 aguarda decisão de fonte e contrato. |
| Banco de dados | AV1 cita Firebase Realtime Database. | Código utiliza Cloud Firestore no frontend e backend. | Divergência arquitetural a confirmar e refletir no plano atualizado. |
| Versão | AV1 identifica 3.0.0 como versão do item. | package.json de frontend/backend indica 1.0.0; não há release/tag única comprovada. | Resultados vinculados ao commit/CI, não declarar 3.0.0 testada. |
| Ambiente | AV1 planeja Windows11, Chrome/Firefox e Node26.13.1. | CI: Ubuntu26.04.1, Node20.20.2, npm10.8.2. | Declarar ambiente planejado e real separadamente. |
| Lockfile | AV1 exige ambiente reproduzível. | npm ci no frontend falha por ausência da entrada yaml@2.9.1; npm install funciona. | Manter como pendência e sincronizar package-lock.json. |
| Painel administrativo | AV2 CT-009/010/017. | Branch exige login admin verificado, regras Firestore restritivas, rejeita nível negativo e grava timestamps. | Correção de código presente; Emulator/homologação ainda não executado. |
| IDs CT | AV1 usa tabela agregada antiga; AV2 define CT-001–CT-019. | Testes e documentos separados por ID AV2. | IDs AV2 preservados; regressões e backend são identificados como auxiliares. |

## 4. Mapeamento não funcional correto
- RNF01: verificação de conta — CT-005 e CT-018.
- RNF02: precisão superior a 98% — CT-013.
- RNF03: acessibilidade e linguagem simples — CT-012, CT-014 e CT-019.

## 5. Pendências que exigem atividade fora dos testes unitários
- CT-008: decisão e configuração formal da API oficial.
- CT-010/017: validação das regras no Firebase Emulator/homologação.
- CT-011/016: cache, reconexão, retry e recuperação.
- CT-012: medição WCAG.
- CT-013: pelo menos 50 pares independentes e memória de cálculo.
- CT-014: cinco participantes, tempo e questionário.
- CT-018: links de teste expirado e já utilizado.
- CT-019: fluxo de pesquisa de localidade.
- Lockfile frontend: sincronizar package.json/package-lock.json.

## 6. Conclusão
A AV3 utiliza os IDs oficiais de requisitos e preserva os 19 CTs AV2. As correções de cadastro, verificação e painel estão na branch, mas vários casos exigem integração, dados oficiais, inspeção visual ou participantes. Essas limitações permanecem explícitas e não são convertidas em aprovações presumidas.
