# ADR-006 — Aceitar os alertas de desenvolvimento do Dependabot

- **Situação:** Aceita.
- **Data:** 16/11/2026.
- **Ordem do responsável repassada pelo DG líder em 16/11/2026:** "Regra geral por ADR. alertas que nao atrapalham a producao, pode passar. os que atrapalham, entender, escolher a melhor estrategia para manter a funcionalidade"
- **Numeração:** continua a série ADR-001 a ADR-005 de [`ARQUITETURA.md`](../ARQUITETURA.md), seção 4.

## Contexto

`gh api "repos/douglasabnovato/feedback-widget/dependabot/alerts?state=open&per_page=100"`, 16/11/2026, 15:08: 10 alertas abertos, todos com escopo de desenvolvimento.

- 9 no `web/package-lock.json` já estão corrigidos na `developer/sprint-2026-11-19` (PR #33) e fecham com o merge na `main`: `vite` (5), `@vitest/mocker` (2), `source-map-js` (1) e `postcss-selector-parser` (1).
- 1 segue aberto no `server/package-lock.json`: o `deepmerge` 4.3.1, que o Jest 29 puxa. Não há versão corrigida publicada (detalhes na #32).

Prova de que esse alerta não chega à API publicada, 16/11/2026:

- `npm --prefix server ls deepmerge --package-lock-only`: `jest@29.7.0` → `@jest/core` → `jest-config@29.7.0` → `deepmerge@4.3.1`.
- `npm --prefix server ls deepmerge --package-lock-only --omit=dev`: `(empty)`.
- No `server/package-lock.json`, o `deepmerge` 4.3.1 tem `"dev": true`.
- `npm audit --omit=dev --package-lock-only` no `server` e no `web`: `found 0 vulnerabilities`.

A API publicada executa `node dist/server.js`, que não carrega o Jest. O Jest roda só nos testes, na máquina de quem programa e no CI.

## Alertas aceitos

| Alerta | Pacote (versão) | Severidade | Quem o puxa | Por que não chega à produção |
|---|---|---|---|---|
| #1 | `deepmerge` 4.3.1 (`server/package-lock.json`) | baixa | `jest` 29.7.0 → `@jest/core` → `jest-config` | Só roda nos testes do `server`; sem versão corrigida publicada |

## Decisão

Aceitar o alerta acima. Ele não atrapalha a produção: não vai para a API publicada nem para o widget. Não há dispensa de alerta pela API; o alerta segue aberto no GitHub, e esta ADR registra o motivo.

## Consequências

- O risco fica no ambiente de quem desenvolve e no CI, não no site nem na API. O Jest só lê a configuração do próprio repositório.
- O Dependabot continua mostrando o alerta até sair uma versão corrigida do `deepmerge` ou o `server` trocar o Jest.
- O critério 9 do [`MVP.md`](../MVP.md) conta este alerta como decidido.

## Quando revisar

- Se o `deepmerge` passar a ir para a API publicada (aparecer em `npm ls deepmerge --omit=dev`).
- Se sair versão corrigida do `deepmerge` que o Jest 29 aceite sem versão maior.
- Numa troca do Jest pelo Vitest no `server`, que tira o pacote.
- Se aparecer alerta novo em pacote de runtime: esse não entra aqui e vai para correção.

## Adendo de 08/12/2026 · situação: **proposto, aceite do responsável**

Este adendo não está aceito. Aceitar um risco de segurança é decisão do responsável, mesmo só de desenvolvimento. Nenhum alerta foi dispensado no GitHub: a dispensa, se ele aceitar, também é dele.

### O que mudou desde 16/11/2026

`gh api "repos/douglasabnovato/feedback-widget/dependabot/alerts?state=open"`, 08/12/2026, 14h0x:

| Alerta | Pacote | Severidade | Situação |
|---|---|---|---|
| #1 | `deepmerge` 4.3.1 | baixa | **Retirado** pelo GitHub (a API responde 410, "withdrawn"). Sai da tabela de cima |
| #12 | `cross-spawn` 7.0.6 (`server`), de 7.0.4 a 7.0.x | alta | **Corrigido** no lockfile para 7.1.2, que o `^7` aceita, sem versão maior. Fecha no merge na `main` |
| #13 | `glob` 7.2.3 (`server`), até 14.0.5 | média | **Proposto para aceite** (abaixo) |

### Alerta proposto para aceite

| Alerta | Pacote (versão) | Severidade | Quem o puxa | Por que não chega à produção |
|---|---|---|---|---|
| #13 | `glob` 7.2.3 (`server/package-lock.json`) | média | `jest` 29.7.0 → `@jest/core`, `@jest/reporters`, `jest-config`, `jest-runtime` e `babel-plugin-istanbul` → `test-exclude` | Só roda nos testes do `server`. `npm --prefix server ls glob --package-lock-only --omit=dev` dá `(empty)`, e no lockfile o pacote tem `"dev": true` |

Não há versão corrigida ao alcance: a correção é a `glob` 14.0.6, e o Jest 30 ainda usa a `glob` ^13.0.6, também na faixa vulnerável.

### Alternativa

Trocar o Jest pelo Vitest no `server` (o `web` já usa o Vitest). Isso tira o `glob` 7, o `deepmerge` e o restante da árvore do Jest. Exige migrar os 10 testes do `server` e conferir o `npm test` e o `npm run typecheck` com o mesmo número de testes.

### Se o responsável aceitar

- A situação deste adendo passa a "aceito", com a data.
- A dispensa do alerta #13 no GitHub fica a critério dele.
- O critério 9 do [`MVP.md`](../MVP.md) volta a "Atende", se não houver outro achado aberto.
