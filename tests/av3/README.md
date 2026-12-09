# Suíte e documentação AV3 — BANZEIRO

A suíte está organizada por identificador, preservando os 19 CTs da AV2.

## Estrutura
- casos/CT-001.md a casos/CT-019.md: especificação individual de cada caso da AV2.
- frontend/src/tests/av3/CT-XXX.test.js: automação individual e parcial dos CTs 001, 002, 003, 004, 005, 006, 007 e 015.
- frontend/src/tests/regressao/: testes auxiliares não contabilizados como casos AV2.
- backend/tests/: testes auxiliares do backend, também separados por cenário.
- matriz-rastreabilidade.md: requisitos oficiais, CT AV2, arquivo e status.
- analise-consistencia-fontes.md: conferência entre Requisitos, Plano AV1, AV2 e código.
- inspecao-tecnica.md: achados de implementação e riscos.
- plano-execucao.md: ambiente, preparação, comandos e evidências.
- relatorio-execucao.md: síntese quantitativa, resultados e conclusão.

## Execução reproduzível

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

O frontend usa npm install porque npm ci falha com o lockfile atual (entrada yaml@2.9.1 ausente). Sincronizar package-lock.json é uma pendência técnica. Não usar --passWithNoTests na execução formal, para que ausência de testes não seja tratada como sucesso.

## Regra de aprovação

Um CT somente é aprovado depois da execução integral das pré-condições, entradas, passos e resultados esperados da AV2. Mocks validam apenas respostas simuladas; não comprovam integração real com Firebase/OpenWeather/Open-Meteo.

## Segurança

A branch inclui regras Firestore restritivas e autenticação administrativa do painel, mas ainda não houve deploy nem validação no Firebase Emulator/homologação. Não executar testes de escrita em produção.
