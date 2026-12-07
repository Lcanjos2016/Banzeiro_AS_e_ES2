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


## Documentos da entrega

- `matriz-rastreabilidade.md`: matriz entre os 19 CTs da AV2 e a cobertura técnica existente.
- `plano-execucao.md`: ambiente, comandos, preparação e critérios de registro.
- `inspecao-tecnica.md`: lacunas e riscos encontrados por inspeção estática do código.
- `relatorio-execucao.md`: execução CI em 07/12/2026, contagens, evidências e status dos CTs completos.

Execução registrada: [GitHub Actions – workflow 47891349687](https://github.com/Lcanjos2016/Banzeiro_AS_e_ES2/actions/runs/47891349687).

A execução automatizada terminou com 14 testes frontend e 4 testes backend aprovados, além do build do frontend concluído. O relatório separa esses resultados dos CTs completos da AV2: os testes automatizados utilizam mocks e não substituem as execuções integradas e manuais pendentes.

A matriz de rastreabilidade também está incorporada à seção 5 do relatório de execução, mantendo os 19 CTs, requisitos AV2, artefatos localizados, cobertura observada e status de execução. A versão independente permanece em `matriz-rastreabilidade.md`.
