# Plano de execução — AV3 BANZEIRO

## 1. Objetivo
Executar a suíte definida na AV2, preservar os 19 IDs CT-001 a CT-019 e produzir evidências reproduzíveis, conforme o Plano AV1 e os Critérios AV3.

## 2. Escopo
Aplicação web BANZEIRO, autenticação, previsão meteorológica, painel hidrológico, integração externa e características não funcionais. Mobile e exclusão administrativa de usuários permanecem fora do escopo AV1.

## 3. Ambiente efetivamente observado no CI
| Item | Valor |
|---|---|
| Executor | GitHub Actions |
| Sistema operacional | Ubuntu 26.04.1 LTS |
| Node.js | 20.20.2 |
| npm | 10.8.2 |
| Frontend | React 18 / React Scripts 5 |
| Automação frontend | Jest / React Testing Library |
| Backend | Node.js / Express |
| Automação backend | Jest / Supertest |
| Persistência | Cloud Firestore |
| API meteorológica no código | OpenWeather |

O Plano AV1 descreve Windows 11, Chrome/Firefox e Node 26.13.1 como ambiente planejado; não confundir com o executor CI. O frontend usa npm install porque npm ci falha devido à entrada yaml@2.9.1 ausente do lockfile. Corrigir o lockfile para voltar à instalação determinística.

## 4. Comandos
Frontend:
```bash
cd frontend
npm install
npm test -- --watchAll=false
npm run build
```

Backend:
```bash
cd backend
npm ci
npm test
```

## 5. Preparação
1. Usar ambiente de homologação separado da produção.
2. Identificar commit/build, versão do sistema e URL.
3. Utilizar contas e dados fictícios.
4. Preparar contas comuns e administrativas verificadas.
5. Validar regras Firestore no Emulator antes de CT-009/010/017.
6. Definir provedor, endpoint e contrato da API antes de CT-008.
7. Preparar dados pareados independentes e tolerâncias antes de CT-013.
8. Preparar cinco participantes e questionário antes de CT-014.
9. Preparar links de teste separados antes de CT-005/018.
10. Preparar rede controlável e simulação de falhas antes de CT-011/016.
11. Registrar navegador, dispositivo e condições de rede para cada execução manual.

## 6. Registro mínimo de cada CT
ID, requisito, executor, data/hora, commit/build, ambiente, conta/perfil, massa de dados, entradas, passos realizados, resultado observado, status, evidências e observações. Reprovado exige esperado versus observado, passos de reprodução e defeito associado. Bloqueado/não executado exige justificativa.

## 7. Critérios de aceitação e saída
Cada caso é aprovado somente quando todos os seus resultados esperados AV2 forem comprovados. A meta AV1 de aprovação ≥95% aplica-se aos testes efetivamente executados, mas não substitui a exigência de registrar todos os casos planejados, justificar bloqueios e testar riscos altos. O encerramento global também depende de não haver defeito crítico aberto e de evidências suficientes.

## 8. Limitações
Merges/mocks não comprovam integração real. CT-008, CT-010, CT-011, CT-013, CT-014, CT-016, CT-017, CT-018 e CT-019 dependem de preparação manual, fonte/dados, segurança, rede ou participantes. CT-009 requer persistência integrada.
