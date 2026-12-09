# Suíte e documentação AV3 — BANZEIRO

Esta pasta organiza a implementação e a execução dos 19 casos de teste definidos na AV2.

## Organização

- `casos/CT-001.md` a `casos/CT-019.md`: especificação individual dos 19 casos.
- `matriz-rastreabilidade.md`: relação requisito → caso AV2 → código/execução → status.
- `analise-consistencia-fontes.md`: conferência entre Requisitos, Plano AV1, AV2, AV3 e código.
- `plano-execucao.md`: ambiente e procedimentos.
- `inspecao-tecnica.md`: lacunas e riscos identificados por inspeção estática.
- `relatorio-execucao.md`: síntese dos resultados efetivamente obtidos.

## Código automatizado

### Frontend — CTs AV2
`frontend/src/tests/av3/` contém um arquivo Jest por cenário automatizado:
CT-001, CT-002, CT-003, CT-004, CT-005, CT-006, CT-007 e CT-015.

### Testes auxiliares de regressão
`frontend/src/tests/regressao/` contém testes que não correspondem diretamente aos 19 CTs da AV2.

### Backend
`backend/tests/` contém os testes auxiliares de rota e alertas; estes não devem ser contabilizados como CTs da AV2.

## Como executar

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

## Segurança e homologação

A branch inclui autenticação do painel, regras Firestore restritivas e validação de nível não negativo. Essas regras ainda não foram implantadas nem validadas no Firebase Emulator/homologação. Não executar CT-009, CT-010 ou CT-017 na base de produção.

## Regras de status

- **Aprovado/Reprovado:** apenas após executar o cenário na extensão declarada e comparar todos os resultados esperados.
- **Bloqueado:** execução impedida por condição de segurança, dado de referência ou participante indisponível.
- **Não executado:** ainda não há evidência de execução do cenário completo.
- **Parcial:** existe automação relacionada, mas não há comprovação integral do CT AV2.

Mocks validam apenas respostas simuladas. Não comprovam integração real com Firebase, Open-Meteo/OpenWeather ou comportamento em produção.


**Revisão cruzada AV1–AV3:** consulte `analise-consistencia-fontes.md` para as divergências entre requisitos, planejamento, casos AV2 e implementação. Cada CT possui uma especificação detalhada em `casos/CT-XXX.md`.
