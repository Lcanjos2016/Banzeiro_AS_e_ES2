# Análise de consistência entre Requisitos, Plano AV1, Casos AV2 e implementação — BANZEIRO

**Base documental:** Requisitos do Sistema BANZEIRO (PDF de 2 páginas); Plano de Teste de Software AV1, versão 2.0 (PDF de 42 páginas); Documentação de Testes AV2 (PDF de 67 páginas); Critérios de Correção AV3 (documento do professor).  
**Base técnica:** branch `testes/av3-banzeiro` do repositório GitHub.

## 1. Regra de precedência utilizada

1. O PDF de Requisitos define os identificadores oficiais dos requisitos do sistema.
2. A AV2 define os 19 casos de teste, os IDs CT-001 a CT-019, pré-condições, entradas, passos e resultados esperados que devem ser implementados na AV3.
3. O Plano AV1 define estratégia, ambiente planejado, ferramentas, critérios de entrada/saída e organização do projeto. Onde sua matriz antiga divergir dos requisitos oficiais ou da AV2, a divergência é registrada e não substitui os identificadores da AV2.
4. Os Critérios AV3 definem como avaliar fidelidade, execução, evidências, rastreabilidade e relatório.

## 2. Identificadores oficiais dos requisitos

| Identificador | Descrição oficial |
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

## 3. Divergências encontradas e tratamento

| Tema | AV1 / AV2 / Requisitos | Código observado | Tratamento adotado na AV3 |
|---|---|---|---|
| Verificação de conta | Requisito oficial RNF01; AV2 CT-005 e CT-018. A matriz antiga da AV1 criou RF10 para essa função. | O login agora verifica `emailVerified`, encerra a sessão quando falso e possui teste unitário simulado. | Padronizar para RNF01. Bloqueio pré-verificação está implementado na branch; envio/abertura de link válido e cenário expirado ainda exigem Firebase/e-mail integrados. |
| Precisão | Requisito oficial RNF02; AV2 CT-013 usa 50 pares e cálculo >98%. | Não há amostra pareada nem rotina/evidência de precisão no repositório. | Não atribuir a RNF01. Manter CT-013 bloqueado até definição de fontes, tolerâncias e dados independentes. |
| Interface acessível | Requisito oficial RNF03; AV2 CT-012/CT-014 também se relacionam a RF04/RF07. | Há ícones e textos, mas não há medição WCAG nem sessão de usabilidade documentada. | Manter CT-012 e CT-014 pendentes de medição e participantes reais. |
| Serviço meteorológico | AV1 cita Open-Meteo; AV2 CT-008 exige API meteorológica oficial efetivamente adotada. | `weatherService.js` usa OpenWeather, coordenadas fixas de Itacoatiara e uma chave de API no código cliente. | Registrar divergência explícita; restringir/rotacionar a chave e avaliar proxy server-side. Não afirmar que OpenWeather atende ao requisito de órgão oficial. CT-008 permanece pendente até decisão e integração documentada. |
| Banco de dados | AV1 descreve Firebase Realtime Database. | Código cliente e backend usam Cloud Firestore. | Documentar a divergência de arquitetura; requisitos não fixam banco. Confirmar a decisão atual com a equipe e atualizar a documentação arquitetural. |
| Versão de referência | AV1 item de teste cita versão 3.0.0. | Os `package.json` observados indicam frontend e backend em versão 1.0.0, sem identificador de release único de produto. | A versão 3.0.0 não pode ser declarada como testada sem tag/build verificável. Registrar commit e workflow efetivamente executados; pedir confirmação da versão funcional do produto. |
| Ambiente | AV1 planeja Windows 11, Chrome/Firefox, VS Code e Node 26.13.1. | O CI usa Ubuntu 26.04.1, Node 20.20.2 e npm 10.8.2. | Separar ambiente planejado de ambiente CI real. Não declarar navegador local como testado se não houve execução manual registrada. |
| Identificadores da AV1 | AV1 possui grupos antigos CT01–CT09 em uma tabela agregada e mapeamentos inconsistentes. | AV2 definiu 19 casos CT-001 a CT-019. | A AV3 preserva CT-001 a CT-019 da AV2; os testes backend auxiliares são identificados como regressão/auxiliares, não como CTs da AV2. |

## 4. Relação entre os documentos e a suíte

A AV2 preserva os CTs CT-001 a CT-019. A AV3 mantém estes identificadores nos documentos individuais e na matriz. Os códigos de automação disponíveis são separados em arquivos próprios para CT-001, CT-002, CT-003, CT-004, CT-005, CT-006, CT-007 e CT-015. Os casos restantes permanecem documentados individualmente como execução manual/integrada pendente ou bloqueada quando falta condição segura ou dado de referência.

Os testes de regressão de Home, visibilidade da senha e serviços e os quatro testes do backend são testes auxiliares. Eles são úteis para a qualidade do produto, mas não são contados como novos CTs da AV2.

## 5. Limitações que não podem ser resolvidas apenas por alteração de teste

- CT-008 precisa de definição formal da API oficial e contrato de integração. Alterar apenas o teste para aceitar OpenWeather mascararia a divergência.
- CT-013 depende de pelo menos 50 pares de dados de referência independentes e tolerâncias aprovadas.
- CT-014 depende de cinco participantes reais, sem treinamento, e coleta consentida de tempo/resultados.
- CT-010 e CT-017: a branch agora inclui autenticação do painel e regras Firestore que permitem leitura a usuários autenticados, gravação de níveis apenas ao administrador com e-mail verificado e rejeição de níveis não numéricos/negativos. Essas regras ainda não foram implantadas nem validadas no Emulator/homologação; os CTs continuam bloqueados para execução integrada.
- CT-011 e CT-016 dependem de comportamento offline/cache/retry que não está demonstrado no código atual.
- CT-019 depende de uma função de pesquisa de localidade que não foi localizada no dashboard atual.

## 6. Conclusão da análise de consistência

A matriz oficial da AV3 deve usar os IDs dos Requisitos e os 19 IDs da AV2. O Plano AV1 continua válido como referência de estratégia e governança, mas sua tabela antiga de mapeamento e seus IDs agrupados não substituem os casos aprovados na AV2. As divergências de fonte meteorológica, banco de dados e versão devem permanecer declaradas até confirmação formal pela equipe; não devem ser apagadas por suposição.
