# Inspeção técnica do código para a AV3

**Tipo de atividade:** inspeção estática da implementação na branch `testes/av3-banzeiro`. Esta seção não representa execução manual de cada CT.

| CT | Arquivos e achado | Consequência / classificação |
|---|---|---|
| CT-005 | Login agora verifica `emailVerified`, faz signOut quando falso e mostra mensagem; existe teste unitário com Auth simulado. | Correção implementada e coberta por teste unitário. O envio/clique de link e estado real do Firebase ainda exigem teste integrado. |
| CT-006 | `weatherService.js` usa coordenadas fixas de Itacoatiara e OpenWeather; Dashboard usa CITY fixa, não seleciona Manaus e não informa timestamp de atualização. | CT-006 não demonstrado em seu cenário AV2; cobertura do mapeamento de resposta é parcial. |
| CT-007 | Endpoint OpenWeather de previsão a cada três horas e serviço recorta oito itens; componente renderiza apenas o que recebe. | Não cumpre nem comprova 24 períodos de 00h–23h. |
| CT-008 | Código usa OpenWeather, enquanto Plano AV1 nomeia Open-Meteo e AV2 exige serviço oficial configurado/documentado. | Divergência de fonte: CT-008 não executado até decisão formal e contrato de API. |
| CT-009 | Painel agora grava `registradoEm`/`atualizadoEm` com `serverTimestamp()` e mostra o horário na tabela. Não há teste integrado de persistência/consulta por usuário comum. | Melhoria implementada na branch; execução integrada ainda pendente. |
| CT-010 | Painel ativo agora exige login e e-mail verificado da conta administrativa; `firestore.rules` permite leitura autenticada e escrita apenas ao administrador verificado. | Correção incluída na branch; não está implantada nem validada no Firebase Emulator/homologação. CT-010 permanece bloqueado até testar conta comum, admin e URL direta. |
| CT-011 | Dashboard carrega dados apenas no efeito inicial; não foi localizado listener `online`, cache ou retry automático. | CT-011 não comprovado/implementado no fluxo examinado. |
| CT-012 | Interface apresenta ícones/textos, mas não há laudo de contraste WCAG. | Pendente de medição visual. |
| CT-013 | Não há amostra pareada independente nem memória de cálculo. | Bloqueado por falta de dados e tolerâncias. |
| CT-014 | Não há evidência de sessões com cinco participantes. | Bloqueado por atividade humana pendente. |
| CT-015 | Cadastro agora exige nome, e-mail em formato válido, senha mínima de seis caracteres e confirmação correspondente. Testes Jest cobrem quatro entradas inválidas. | Correção implementada e cobertura unitária ampliada; ainda falta verificar ausência de registro em Firestore real. |
| CT-016 | Serviço não tem cache/fallback específico, não verifica `response.ok`; Dashboard exibe mensagem genérica em rejeição. | CT-016 não comprovado; comportamento esperado de cache/recovery não está implementado. |
| CT-017 | Formulário agora define `min=0` e rejeita valores não numéricos/negativos; regras Firestore também exigem `nivel` numérico e ≥0. | Correção incluída na branch; falta teste no Emulator/homologação e preservação do último registro válido. O limite superior não está definido na AV2. |
| CT-018 | Não há testes para link expirado ou já utilizado. | Pendente de conta/link de homologação. |
| CT-019 | Dashboard não tem campo de pesquisa; serviço usa coordenadas fixas. | Fluxo do caso não localizado e CT pendente. |

## Risco de segurança prioritário
A versão anterior das regras Firestore liberava leitura e escrita globais. A branch da AV3 agora contém regras restritivas e exige conta autenticada para leitura de perfis/níveis e administrador verificado para gravar nível de rio; a validação de domínio também rejeita nível não numérico ou negativo. Não foi feita implantação no Firebase nem teste no Emulator. Portanto, o risco na configuração atualmente publicada permanece a confirmar; verificar no Firebase Console antes de qualquer liberação. A política usa a conta administrativa que já estava declarada no painel e deve ser testada com conta de homologação controlada.

## Divergências de arquitetura e configuração
- Plano AV1 menciona Firebase Realtime Database; o código consultado usa Cloud Firestore.
- Plano AV1 menciona Open-Meteo; o código usa OpenWeather.
- Plano AV1 planeja Windows/Node 26.13.1; CI efetivo utiliza Ubuntu/Node 20.20.2.
- Não há uma versão única de produto verificável no código apresentado; o AV1 referencia 3.0.0. Até criar tag/build, vincular resultados ao commit efetivamente testado.

Essas divergências devem permanecer explícitas no relatório, sem ser corrigidas por suposição.
