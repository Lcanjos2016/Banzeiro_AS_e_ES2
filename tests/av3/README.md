# Suíte de testes - AV3 BANZEIRO

Os casos de teste foram reorganizados por identificador, sem concentrar cenários diferentes em um único arquivo.

## Organização

- `casos/CT-001.md` a `casos/CT-019.md`: um documento por caso de teste da AV2.
- `frontend/src/tests/av3/CT-XXX.test.js`: um arquivo Jest para cada CT que possui automação parcial.
- `frontend/src/tests/regressao/`: testes auxiliares de interface e serviços, fora dos 19 CTs.
- `backend/tests/`: cada cenário auxiliar do backend em arquivo independente.

O índice está em `casos/README.md` e a matriz de rastreabilidade em `matriz-rastreabilidade.md`.

## Como executar

Frontend:
```bash
cd frontend
npm ci
npm test -- --watchAll=false
```

Backend:
```bash
cd backend
npm ci
npm test -- --runInBand
```

## Critério de registro

Um CT só é aprovado depois da execução integral das pré-condições, entradas, passos e resultados esperados da AV2. Testes com mocks validam apenas a resposta simulada e não comprovam integração real com Firebase ou OpenWeather.

Os CTs sem automação permanecem documentados como pendentes/bloqueados. Não há testes vazios ou fictícios para simular cobertura.


A suíte foi reorganizada em arquivos individuais por cenário; a execução de validação foi solicitada após essa alteração.
