# Plano de execução dos testes - AV3 BANZEIRO

## 1. Objetivo

Executar a suíte automatizada disponível no projeto BANZEIRO, ampliar a cobertura dos casos da AV2 e registrar resultados reproduzíveis.

## 2. Ambientes e ferramentas

| Elemento | Configuração identificada |
|---|---|
| Frontend | React 18, React Scripts 5 |
| Testes frontend | Jest, React Testing Library, jest-dom |
| Backend | Node.js, Express |
| Testes backend | Jest e Supertest |
| Persistência | Firebase / Cloud Firestore |
| Serviço meteorológico | OpenWeather |
| Repositório | GitHub |
| Integração contínua | GitHub Actions |

## 3. Comandos

Frontend:
```bash
cd frontend
npm ci
npm test -- --watchAll=false
npm run build
```

Backend:
```bash
cd backend
npm ci
npm test -- --runInBand
```

## 4. Preparação

1. Trabalhar na branch `testes/av3-banzeiro`.
2. Não usar contas ou dados pessoais reais.
3. Manter credenciais e chaves de serviço fora dos arquivos versionados.
4. Usar mocks para testes unitários e de componentes.
5. Para testes integrados, preparar projeto Firebase de teste e contas controladas.
6. Registrar commit, versão, navegador, data e ambiente.
7. Capturar logs e imagens dos resultados relevantes.

## 5. Critério de avaliação

Cada execução deve ser comparada às condições e aos resultados esperados do CT correspondente. Um teste com mock pode aprovar somente o comportamento coberto por aquele mock e suas asserções; não comprova integração externa real.

## 6. Registro dos resultados

| ID | Data | Ambiente / versão | Resultado | Evidência | Observações |
|---|---|---|---|---|---|
| CT-001 a CT-019 | Preencher após execução | Preencher | Não executado | A coletar | Não presumir aprovação |

## 7. Restrições e riscos

- A suíte atual não cobre integralmente os 19 CTs.
- A consulta meteorológica utiliza coordenadas fixas no serviço encontrado.
- A previsão horária é limitada aos itens retornados pela API, com recorte de até oito registros no código atual.
- O painel administrativo deve ser testado isoladamente e em projeto Firebase não produtivo.
- Regras de precisão, limites hidrológicos e prazo de sincronização precisam de critérios oficiais para serem mensuráveis.
