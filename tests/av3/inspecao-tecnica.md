# Inspeção técnica do código para a AV3

**Tipo de atividade:** inspeção estática da implementação na branch `testes/av3-banzeiro`. Esta seção não representa execução manual de cada CT.

| CT | Arquivos e achado | Consequência / classificação |
|---|---|---|
| CT-005 | Login agora verifica `emailVerified`, faz signOut quando falso e mostra mensagem; existe teste unitário com Auth simulado. | Correção implementada e coberta por teste unitário. O envio/clique de link e estado real do Firebase ainda exigem teste integrado. |
| CT-006 | `weatherService.js` usa coordenadas fixas de Itacoatiara e OpenWeather; Dashboard usa CITY fixa, não seleciona Manaus e não informa timestamp de atualização. | CT-006 não demonstrado em seu cenário AV2; cobertura do mapeamento de resposta é parcial. |
| CT-007 | Endpoint OpenWeather de previsão a cada três horas e serviço recorta oito itens; componente renderiza apenas o que recebe. | Não cumpre nem comprova 24 períodos de 00h–23h. |
| CT-008 | Código usa OpenWeather, enquanto Plano AV1 nomeia Open-Meteo e AV2 exige serviço oficial configurado/documentado. | Divergência de fonte: CT-008 não executado até decisão formal e contrato de API. |
| CT-009 | Painel registra valor/data informado pelo operador; não há timestamp automático de atualização nem teste integrado de persistência/consulta por usuário comum. | CT-009 pendente de homologação. |
| CT-010 | Painel HTML público não mostra autenticação. `firestore.rules` versionado permite read/write global. | Correção de código presente na branch, mas ainda não implantada nem validada no Firebase Emulator/homologação. CT-010 continua bloqueado até testar usuário comum, admin e acesso direto. |
| CT-011 | Dashboard carrega dados apenas no efeito inicial; não foi localizado listener `online`, cache ou retry automático. | CT-011 não comprovado/implementado no fluxo examinado. |
| CT-012 | Interface apresenta ícones/textos, mas não há laudo de contraste WCAG. | Pendente de medição visual. |
| CT-013 | Não há amostra pareada independente nem memória de cálculo. | Bloqueado por falta de dados e tolerâncias. |
| CT-014 | Não há evidência de sessões com cinco participantes. | Bloqueado por atividade humana pendente. |
| CT-015 | Cadastro agora exige nome, e-mail em formato válido, senha mínima de seis caracteres e confirmação correspondente. Testes Jest cobrem quatro entradas inválidas. | Correção implementada e cobertura unitária ampliada; ainda falta verificar ausência de registro em Firestore real. |
| CT-016 | Serviço não tem cache/fallback específico, não verifica `response.ok`; Dashboard exibe mensagem genérica em rejeição. | CT-016 não comprovado; comportamento esperado de cache/recovery não está implementado. |
| CT-017 | Painel permite `parseFloat` e não rejeita explicitamente nível negativo nem define `min=0`. | Possível defeito funcional; precisa de reprodução isolada e validação de regra física oficial. |
| CT-018 | Não há testes para link expirado ou já utilizado. | Pendente de conta/link de homologação. |
| CT-019 | Dashboard não tem campo de pesquisa; serviço usa coordenadas fixas. | Fluxo do caso não localizado e CT pendente. |

## Risco de segurança prioritário
O arquivo `firestore.rules` versionado concede leitura e escrita globais. Não é possível concluir apenas pelo repositório que essas regras estão implantadas atualmente, mas se estiverem, o risco é crítico. Verificar no Firebase Console antes de testes. Não alterar para regras baseadas em claims sem confirmar como o administrador é provisionado e testá-las no projeto de homologação.

## Divergências de arquitetura e configuração
- Plano AV1 menciona Firebase Realtime Database; o código consultado usa Cloud Firestore.
- Plano AV1 menciona Open-Meteo; o código usa OpenWeather.
- Plano AV1 planeja Windows/Node 26.13.1; CI efetivo utiliza Ubuntu/Node 20.20.2.
- Não há uma versão única de produto verificável no código apresentado; o AV1 referencia 3.0.0. Até criar tag/build, vincular resultados ao commit efetivamente testado.

Essas divergências devem permanecer explícitas no relatório, sem ser corrigidas por suposição.
