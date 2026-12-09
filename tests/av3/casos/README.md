# Casos de teste individuais — AV3 BANZEIRO

Os 19 casos da AV2 estão separados em arquivos individuais, de CT-001.md a CT-019.md. Cada arquivo preserva o identificador, requisito associado, cenário e situação na AV3.

## Arquivos com automação parcial

| Caso | Arquivo Jest |
|---|---|
| CT-001 | `frontend/src/tests/av3/CT-001.test.js` |
| CT-002 | `frontend/src/tests/av3/CT-002.test.js` |
| CT-003 | `frontend/src/tests/av3/CT-003.test.js` |
| CT-004 | `frontend/src/tests/av3/CT-004.test.js` |
| CT-006 | `frontend/src/tests/av3/CT-006.test.js` |
| CT-007 | `frontend/src/tests/av3/CT-007.test.js` |
| CT-015 | `frontend/src/tests/av3/CT-015.test.js` |

Os demais cenários estão documentados individualmente e continuam pendentes de automação ou execução manual/integrada. Não foram criados testes vazios para eles.

## Testes auxiliares

- `frontend/src/tests/regressao/`: testes complementares da interface e dos serviços, não vinculados diretamente aos 19 CTs.
- `backend/tests/`: cada cenário auxiliar do backend em arquivo independente.
