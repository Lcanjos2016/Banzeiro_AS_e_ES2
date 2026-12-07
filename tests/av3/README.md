# Suíte de testes - AV3 BANZEIRO

Esta pasta reúne a documentação da implementação da AV3 e a matriz de rastreabilidade entre os casos CT-001 a CT-019 definidos na AV2 e os testes automatizados existentes no repositório.

## Como executar

### Frontend
```bash
cd frontend
npm ci
npm test -- --watchAll=false
```

### Backend
```bash
cd backend
npm ci
npm test -- --runInBand
```

## Critérios de registro

- **Aprovado:** o teste automatizado foi executado e todas as asserções passaram.
- **Reprovado:** o teste foi executado e uma ou mais asserções falharam.
- **Bloqueado:** a execução depende de recurso indisponível ou configuração que não pode ser simulada com segurança.
- **Não executado:** não há evidência de execução.

Os testes que usam mocks validam o comportamento do código sob respostas simuladas. Eles não comprovam, isoladamente, integração real com Firebase, OpenWeather ou comportamento em produção.

## Limitações conhecidas

Os CTs de validação visual/acessibilidade, precisão superior a 98%, usabilidade com participantes e resiliência de rede exigem procedimentos e evidências complementares, não sendo correto declará-los aprovados apenas por testes unitários simulados.
