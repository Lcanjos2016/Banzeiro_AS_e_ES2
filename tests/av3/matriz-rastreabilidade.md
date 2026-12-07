# Matriz de rastreabilidade - AV3 BANZEIRO

Esta matriz preserva a identificação CT-001 a CT-019 utilizada na AV2. A relação com arquivos automatizados é uma correspondência técnica observada no repositório, não uma afirmação de que todos os critérios do caso foram integralmente comprovados.

| Caso AV2 | Requisito / objetivo | Implementação localizada | Cobertura AV3 / situação |
|---|---|---|---|
| CT-001 | Cadastro válido | `frontend/src/components/Register.test.js` | Parcial: fluxo de criação, envio de verificação e gravação de perfil simulados |
| CT-002 | E-mail duplicado | Firebase Auth em `Register.js`; sem teste específico localizado | Pendente |
| CT-003 | Login válido | `frontend/src/components/Login.test.js` | Parcial: login e navegação com Firebase simulado |
| CT-004 | Senha inválida | `Login.test.js` | Parcial: erro de autenticação simulado |
| CT-005 | RNF01 – Verificação de conta | `Register.test.js`; `Login.js` | Parcial: o cadastro solicita o envio do link, mas `Login.js` não verifica `emailVerified` antes de redirecionar. Bloqueio do login não demonstrado |
| CT-006 | RF03 – Consulta em tempo real | `frontend/src/services/weatherService.test.js`; `weatherService.js` | Parcial: normalização de resposta simulada; serviço usa coordenadas fixas, não seleção de Manaus-AM, não apresenta horário da última atualização e não mede limite de 5 s |
| CT-007 | RF09 – Previsão horária | `weatherService.test.js`; `HourlyForecastCard.js` | Parcial: teste cobre mapeamento de resposta simulada; código limita a oito itens do endpoint de previsão em intervalos de 3 horas, sem demonstrar 24 faixas 00h–23h nem destaque da hora atual |
| CT-008 | Integração com serviço meteorológico | `weatherService.test.js` | Parcial: resposta simulada; API real não testada |
| CT-009 | Administrador atualiza nível do rio | `frontend/src/services/riverService.test.js`, painel HTML | Parcial: leitura do histórico testada; gravação no painel não automatizada |
| CT-010 | Impedir usuário comum de alterar nível | `frontend/src/components/AdminRoute.js`, `nivelPainel.html` | Pendente de teste automatizado de autorização |
| CT-011 | Atualização após retorno da conexão | Sem teste específico localizado | Pendente |
| CT-012 | Acessibilidade de ícones/contraste | Componentes visuais do dashboard | Pendente de medição objetiva de contraste e teste de acessibilidade |
| CT-013 | Precisão superior a 98% | `weatherService.test.js` não compara com fonte de referência | Pendente: requer amostra pareada e tolerância aprovada |
| CT-014 | RF07 / RNF03 – Usabilidade | Interface do dashboard | Pendente: requer cinco participantes sem treinamento, tarefa concluída em até 1 minuto e pelo menos 80% de avaliação positiva |
| CT-015 | Dados obrigatórios inválidos no cadastro | `Register.test.js` | Parcial: ausência de cidade; não cobre todas as entradas da AV2 |
| CT-016 | Falha da API / dados em cache | Serviço meteorológico | Pendente de cenário de erro HTTP, timeout e cache |
| CT-017 | Rejeição de nível de rio inválido | Painel administrativo | Pendente de validação de limites oficiais e teste de gravação |
| CT-018 | Link expirado ou utilizado | Fluxo Firebase Auth | Pendente de teste dos estados de link |
| CT-019 | Localidade inexistente | `weatherService.js` | Pendente: o serviço atual consulta coordenadas fixas, sem busca de localidade |

## Interpretação

- **Parcial:** existe teste ou código relacionado, mas o cenário completo da AV2 não foi demonstrado.
- **Pendente:** não foi localizado teste automatizado que comprove o cenário.
- A matriz deverá ser atualizada após a execução local e a coleta das evidências reais.
