# Plano de execução da AV3 — BANZEIRO

## 1. Objetivo
Executar a suíte definida na AV2, preservar os 19 identificadores CT-001 a CT-019 e produzir evidências reproduzíveis, conforme o Plano de Teste da AV1 e os critérios da AV3.

## 2. Escopo
A aplicação web BANZEIRO e os cenários da AV2. Aplicativo mobile e exclusão administrativa de usuários permanecem fora do escopo conforme Plano AV1. Casos que dependem de fonte oficial, pesquisa de cidade, cache, sincronização, participantes ou autorização devem ser classificados com seu impedimento até haver condições adequadas.

## 3. Ambiente observado no CI
| Item | Valor confirmado pelo GitHub Actions |
|---|---|
| Executor | GitHub Actions |
| Sistema operacional | Ubuntu 26.04.1 LTS |
| Node.js | 20.20.2 |
| npm | 10.8.2 |
| Frontend | React 18 / React Scripts 5 |
| Testes frontend | Jest e React Testing Library |
| Backend | Node.js / Express |
| Testes backend | Jest e Supertest |
| Persistência do código | Cloud Firestore |
| Serviço meteorológico observado no código | OpenWeather |
| Repositório | GitHub, branch `testes/av3-banzeiro` |

O Plano AV1 descreve workstation Windows 11, Chrome/Firefox e Node 26.13.1 como ambiente planejado. Esses itens não são equivalentes ao executor CI. A instalação do frontend usa `npm install` porque `npm ci` falha com o lockfile atual: o npm identifica ausência da entrada `yaml@2.9.1` requerida pelo grafo resolvido. Essa divergência permanece como pendência de manutenção. O relatório declara o ambiente CI e não afirma execução manual local sem evidência.

## 4. Comandos reproduzíveis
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

## 5. Preparação e segurança
1. Utilizar ambiente de homologação separado da produção.
2. Identificar commit/build e versão funcional do produto.
3. Usar contas e dados fictícios.
4. Para testes integrados, preparar projeto Firebase de teste e permissões controladas.
5. As regras Firestore da branch restringem leitura e escrita de níveis. Antes de CT-009/010/017, validar no Firebase Emulator ou projeto de homologação; não executar em produção.
6. Não publicar chaves, tokens ou credenciais em logs e documentos.
7. Definir fonte oficial/endpoint da integração meteorológica antes do CT-008.
8. Definir fontes, tolerâncias e pares de dados antes do CT-013.
9. Preparar cinco participantes e questionário antes do CT-014.
10. Preparar rede controlável e mecanismo de simulação de API antes de CT-011/016.
11. Validar no Firebase Emulator as regras de autorização e os valores permitidos antes de executar CT-010/017.
11. Confirmar que a conta administradora utilizada pelas regras e pelo painel é a conta de teste autorizada, verificada por e-mail.

## 6. Regras de evidência
Para cada CT registrar ID, requisito, data/hora, executor, commit/build, ambiente, conta/perfil, massa de dados, entradas, passos realizados, resultado observado, status e evidências. Reprovado exige esperado versus observado, reprodução e defeito associado. Bloqueado/não executado exige justificativa específica.

## 7. Critérios
Aprovar cada caso somente se todos os resultados esperados AV2 forem observados. A meta de taxa de aprovação do Plano AV1 é ≥95% dos casos efetivamente executados, calculada como aprovados ÷ executados (aprovados + reprovados) ×100; bloqueados e não executados ficam fora do denominador e permanecem no total planejado. A conclusão global também depende de cobertura dos requisitos e ausência de defeitos críticos em aberto, conforme AV1.

## 8. Limitações documentadas
Mocks não comprovam integração real. CT-008, CT-010, CT-011, CT-013, CT-014, CT-016, CT-017, CT-018 e CT-019 dependem de preparação manual/integrada, fonte/dados, segurança ou participantes, conforme matriz.
