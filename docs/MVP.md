# MVP — Feedback Widget

**Nível:** Vitrine (N2), 12 critérios. Estado em 16/11/2026 (ciclo de 16/11/2026, PR feature → sprint #30). Revisto em 16/11/2026, 12h38 (alertas do Dependabot, PR #33), e às 15h08 (alerta de desenvolvimento aceito na ADR-006). Revisto em 18/11/2026: captura, contador e falha da captura testados no script único (#29), sem mudar a contagem. Revisto em 08/12/2026: o critério 9 volta a "Parcial" (#32), e o resumo passa de 9 para 8 de 12. Revisto em 09/12/2026: seção North Star com a métrica proposta, sem mudar a contagem (#37).

**Resumo:** 8 de 12 aplicáveis atendidos

**Finalizado:** não — os 4 parciais dependem do responsável, mas a issue do 9 (#32) não tem o rótulo `depende-do-responsavel`, que esta regra pede. O 3, o 5 e o 7 têm issue `depende-do-responsavel`: API no Render (#3), Vercel (#11) e GoatCounter (#15); depois, medir no site (#13). O 9 está "Parcial" desde 08/12/2026 e espera a decisão dele na #32 sobre o `effect` do Prisma. O lock desta versão corrige os 14 alertas abertos do Dependabot em 26/12/2026, e o #13 (`glob`) foi retirado pelo GitHub. Com o rótulo na #32, o Finalizado volta a "sim".

**Hipótese:** acreditamos que quem vê o widget na demo envia um feedback sozinho em menos de 1 minuto (meta decidida no ciclo de 10/11/2026, D1, revisável pelo responsável na #15). **Saberemos quando** a pessoa de fora da #25 concluir o envio na demo publicada em menos de 1 minuto e o painel do GoatCounter (#15) mostrar, na primeira semana, visitas à demo e eventos `enviar-feedback`.

| # | Critério | Situação em 16/11/2026 | Evidência ou o que falta | Issue |
|---|---|---|---|---|
| 1 | Problema e público claros | Atende | Donos de site recebem feedback dos visitantes, com captura de tela, por um widget pequeno | — |
| 2 | Hipótese a validar | Atende | Hipótese acima, com meta (menos de 1 minuto) e "saberemos quando" | #15, #25 |
| 3 | Fluxo principal completo | Parcial | No navegador, contra a API real: `web/e2e-fluxo/fluxo.spec.ts` abre a demo, escolhe "Problema", escreve, tira a captura, envia (POST com CORS de verdade, resposta 201) e confere a gravação no `/health`. `npm run test:e2e`, 16/11/2026: 3 de 3; no CI, job `e2e` do run 43815752153 (commit `c01cc82`, 16/11/2026: 3 de 3). Falta o site: `curl https://feedback-widget-api.onrender.com/health`, 16/11/2026: 404 (API não publicada) e a demo da Vercel é um build de 2022 (decisão D2: o 3 vale com o fluxo no site) | #3, #11 (responsável); #25 |
| 4 | Escopo enxuto | Atende | Widget e API, sem painel (seção "Fora do MVP" no Histórico) | — |
| 5 | Medição de uso | Parcial | Código pronto: GoatCounter sem cookie (`web/src/lib/medicao.ts`), só no build de produção fora de localhost, com o evento `enviar-feedback` (`medicao.test.ts`). A conta responde desde 25/12; falta conferir visitas no painel | #15 (responsável) |
| 6 | Falhas tratadas | Atende | `npx vitest run`, 16/11/2026: 20 de 20 (erro da API, comentário vazio, falha da captura de tela em `comentario.test.tsx`, sem apagar o erro de envio). No navegador, `fluxo.spec.ts`: erro de validação da API e falta de rede mostram aviso e mantêm o texto (3 de 3). Sem API publicada, a demo avisa (`app.test.tsx`). No script único (Shadow DOM), `web/e2e/captura.spec.ts`: com o html2canvas falhando (cor CSS `oklch()`, que ele não lê), aparece "Não foi possível capturar a tela" e envia sem a captura (`npm run test:widget`, 18/11/2026: 12 de 12; o teste falha sem o aviso) | — |
| 7 | Desempenho aceitável | Parcial | Só medição local: Lighthouse 12.8.2 móvel (`vite preview`), 09/11/2026, LCP mediano 1,63 s, TBT 4 a 8 ms, elemento `main > p.mt-2`. No site publicado não há o que medir: a demo é o build de 2022 | #11 (responsável), #13 |
| 8 | Acessibilidade básica | Atende | axe (`@axe-core/playwright`, WCAG 2 A e AA) dentro do `fluxo.spec.ts`, em largura de desktop (1280 px) e com a API real: página, diálogo aberto, hover do envio, confirmação e erro de rede, 0 violações (`npm run test:e2e`, 16/11/2026, e job `e2e` do run 43815752153, 16/11/2026). O teste achou contraste de 3,5:1 no hover de "Enviar feedback", corrigido para 6:1. Teclado: `web/e2e/teclado.spec.ts` (Tab, Shift+Tab, Esc, foco devolvido), `npm run test:widget`, 16/11/2026: 10 de 10 (18/11/2026: 12 de 12, com `captura.spec.ts`). O app não tem tema escuro próprio (nenhum `prefers-color-scheme` no CSS), então o axe roda só no claro | #13 (site) |
| 9 | Segurança e conformidade | Parcial | O lock desta versão corrige os 14 alertas abertos do Dependabot em 26/12/2026, conferido alerta por alerta antes do merge, e o #13 foi retirado pelo GitHub (410). Falta a decisão sobre o `effect` do Prisma: `npm audit --omit=dev --package-lock-only` no `server`, 26/12/2026: 3 altas; em `web`, 0. Antes: `gh api "repos/douglasabnovato/feedback-widget/dependabot/alerts?state=open"`, 08/12/2026, 14h0x. O #1 (`deepmerge`) foi **retirado** pelo GitHub (410). Os 9 do `web` estão corrigidos desde a sprint-19 (PR #33) e fecham no merge na principal. O #12 só está na `developer/sprint-2026-12-10`: fecha quando ela for à `main` (o PR #31, da sprint-19, não leva essa correção). Em 09/12/2026, `gh api ".../dependabot/alerts?state=open&per_page=100" --jq length`: 11 abertos, todos de desenvolvimento (#2 a #10, #12 e #13). O #12 (`cross-spawn` 7.0.6, alta, desenvolvimento) foi corrigido no lockfile do `server` para 7.1.2, sem versão maior (#32): `npm test` 10 de 10 e `npm run typecheck` limpo, antes e depois. O #13 (`glob` 7.2.3, média, só de desenvolvimento, do Jest 29) está **proposto em ADR, esperando o aceite do responsável** ([ADR-006, adendo de 08/12](adr/ADR-006-alertas-de-desenvolvimento-aceitos.md)); a alternativa é trocar o Jest pelo Vitest. **Achado novo, a decidir:** `npm audit --omit=dev --package-lock-only` no `server` dá 3 altas: `effect` 3.21.0 (GHSA-7589-6fvf-x4pw, ReDoS), fixado pelo `@prisma/config` 6.19.3 ← `prisma` 6.19.3, que conta como produção por ser peer opcional do `@prisma/client` (`devOptional` no lockfile). Não há alerta do Dependabot para ele. No código: zod, escape no e-mail, CORS por lista, limite de envios, nenhum segredo; medição sem cookie e sem dado pessoal | #32 (responsável: o aceite do #13 e o `effect`) |
| 10 | Entrega confiável | Atende | `gh api repos/douglasabnovato/feedback-widget/rules/branches/main`, 16/11/2026: `deletion`, `non_fast_forward`, `pull_request` e `required_status_checks` (`server` e `web`). O job novo `e2e` ainda não é obrigatório | #27 (responsável) |
| 11 | Testes dos fluxos críticos | Atende | CI do GitHub, run 43815752153 (commit `c01cc82`, 16/11/2026): `server` 10 de 10 (Jest), `web` 20 de 20 (Vitest) e 10 de 10 (Playwright do script único), `e2e` 3 de 3, sem `skipped`. Em 18/11/2026, `web/e2e/captura.spec.ts` (#29) leva o script único a 12 testes: captura dentro do Shadow DOM com POST de um PNG, contador "Restam 986 caracteres" e falha da captura (`npm run test:widget` local: 12 de 12; no CI, job `web` do PR #35) | — |
| 12 | Documentação honesta | Atende | README com os comandos de `server/package.json` e `web/package.json` (inclusive `test:e2e`), conferidos em 16/11/2026. README e `docs/DEPLOY.md` dizem que a demo publicada é antiga e que a API não está no ar | — |

**Atendidos:** 1, 2, 4, 6, 8, 10, 11 e 12. **Parciais:** 3, 5, 7 e 9.

**Por que "Finalizado: não":** falta o rótulo `depende-do-responsavel` na #32, do critério 9. Os critérios 3, 5 e 7 dependem do responsável (#3, #11, #15), com o rótulo `depende-do-responsavel`; a medição no site (#13) vem depois da #11. O 9 voltou a "Parcial" em 08/12/2026: o `effect` 3.21.0 do Prisma, achado no `npm audit --omit=dev`, ainda não foi decidido (#32). O alerta #13 (`glob`) não pede mais aceite: o GitHub o retirou.

**Vercel:** diagnóstico de 16/11/2026 e passo a passo em `docs/DEPLOY.md` e na #11. Todo deploy do projeto `feedback-widget-lfke` falha antes do build, sem log público; pela documentação da Vercel, isso é pré-condição de configuração, não código.

## North Star

**Métrica proposta (#37, 09/12/2026):** feedbacks enviados com sucesso por semana na demo publicada. É o evento `enviar-feedback` do GoatCounter, que `FeedbackContentStep.tsx` registra só depois da resposta da API ao `POST /feedbacks`. Um envio com erro não conta (`widget.test.tsx` confere 1 evento no sucesso e nenhum no erro). O número é um piso: com o `count.js` do GoatCounter bloqueado no navegador (bloqueador de anúncios, por exemplo), o envio acontece e o evento não sai.

**Por que esta:** a tarefa principal do produto é o visitante deixar um feedback, não só abrir a página. A métrica conta o fim do fluxo principal (critério 3) e é a mesma que a hipótese usa no "saberemos quando". Visitas à demo e a taxa (envios ÷ visitas) são métricas de apoio: mostram quanto se perde entre a visita e o envio, mas não onde, nem substituem a principal. Saber onde a pessoa desiste (abrir o widget, escolher o tipo) e separar a falta de interesse de uma API falhando (falhas de envio por semana) pede eventos novos no código, fora desta seção.

**Valor de hoje:** ainda não há número. No GoatCounter, a conta responde desde 25/12; falta conferir visitas no painel (#15). A demo publicada é o build de 2022, sem o código de medição (#11). O número, com a data e a fonte (o painel do GoatCounter, lido pelo responsável), entra aqui quando a #15 e a #11 forem resolvidas. A escolha da métrica também é revisável pelo responsável na #15.

## Histórico

- 26/12/2026: o lock desta versão corrige os 14 alertas abertos, e o #13 foi retirado pelo GitHub. O critério 9 segue Parcial só pelo `effect` do Prisma (#32). Finalizado: sim → não, porque a #32 não tem o rótulo `depende-do-responsavel`.
- 25/12/2026 (na branch, ainda fora da `main`): `axios` 1.23.0, `ws` 8.23.4 e `semver` 7.8.6 e 6.3.2 no lock, só com `npm audit fix --package-lock-only`. `web`: 0 em `--omit=dev`; resta o `parse5` 7, só nos testes. `server`: resta o `effect` do Prisma (#38). O critério 9 segue Parcial. README com os ciclos antigos em `HISTORICO.md`.

Tabelas e revisões anteriores, mantidas como registro. O estado vale só na tabela do topo.

### Revisão de 09/12/2026 (auditoria do MVP contra o código)

Sem mudança de critério: segue 8 de 12. O 9 diz onde está cada correção: os 9 do `web` desde a sprint-19, o #12 só na `developer/sprint-2026-12-10` (o PR #31 não o leva); 11 alertas abertos, todos de desenvolvimento. O Readme dizia 9 de 12 e o 9 em "Atende": corrigido para 8 de 12 e o 9 em "Parcial".

### Revisão de 08/12/2026 (#32)

O alerta #1 foi retirado pelo GitHub, o #12 foi corrigido no lockfile, o #13 está proposto no adendo da ADR-006, e o `npm audit --omit=dev` achou o `effect` do Prisma. O 9 passa de "Atende" para "Parcial". A linha anterior:

| # | Critério | Situação em 16/11/2026 | Evidência | Issue |
|---|---|---|---|---|
| 9 | Segurança e conformidade | Atende | `gh api "repos/douglasabnovato/feedback-widget/dependabot/alerts?state=open&per_page=100"`, 16/11/2026, 15h08: 10 abertos, todos de desenvolvimento. 9 corrigidos na sprint-19 (PR #33): `npm audit fix` no `web`, sem versão maior (`vite` 7.3.8, `vitest` 5.1.0, `source-map-js` 1.2.2, `postcss-selector-parser` 6.1.6); fecham no merge na principal (conferido contra o lockfile da sprint: nenhuma versão vulnerável restante nesses 9). 1 aceito na [ADR-006](adr/ADR-006-alertas-de-desenvolvimento-aceitos.md): `deepmerge` 4.3.1 (baixa), do `jest` 29 no `server`, sem versão corrigida; `npm --prefix server ls deepmerge --omit=dev` deu `(empty)`. 0 sem decisão. `npm audit --omit=dev --package-lock-only`, 16/11/2026: 0 vulnerabilidades em `server` e `web`. No código: zod, escape no e-mail, CORS por lista, limite de envios, nenhum segredo; medição sem cookie e sem dado pessoal | #32 |

### Revisão de 16/11/2026, 15h08 (regra geral por ADR)

Antes: **Resumo** 8 de 12, **Finalizado:** não, com o 9 em "Parcial" por 1 alerta sem decisão (#32). Depois: o `deepmerge` do Jest, só de desenvolvimento, aceito na ADR-006 pela regra geral do responsável; 9 corrigidos na sprint-19 (PR #33); 0 sem decisão. O 9 vai para "Atende", **Resumo** 9 de 12 e **Finalizado:** sim (os 3 parciais dependem do responsável, com issue).

### Revisão de 16/11/2026, 12h38 (alertas do Dependabot)

Antes: **Resumo** 8 de 12, **Finalizado:** sim, com o 9 em "Parcial" por alertas desligados (403, #26). Depois: alertas ligados, 10 abertos; 9 corrigidos na sprint-19 (PR #33), 1 resta (#32). O 9 segue "Parcial" e o Finalizado cai para "não". Resumo segue 8 de 12.

### Estado de 10/11/2026, ciclo da faixa de 90%

**Resumo declarado:** 9 de 12 (1, 2, 4, 6, 8, 9, 10, 11 e 12). **Finalizado:** sim. Revisto em 16/11/2026: o 9 estava "Atende" só pelo `npm audit`, com os alertas do Dependabot desligados (regra em decisão na engenharia#33), e o 8 citava axe sem teste de axe no repositório (só Lighthouse local e teclado). Com a régua, o estado real era 8 de 12.

### Estado de 10/11/2026, antes do ciclo da faixa de 90%

**Resumo:** 7 de 12 aplicáveis atendidos (1, 4, 6, 8, 9, 11 e 12). **Finalizado:** sim. Diferenças para a tabela atual: o 2 estava "Parcial" (meta sem decisão), o 5 "Não atende" (nada coletava uso) e o 10 "Parcial" (a principal não exigia os jobs do CI).

### Estado de 09/11/2026 (ciclo de 07/11/2026)

**Resumo:** 6 de 12 aplicáveis atendidos (1, 4, 6, 9, 11 e 12). **Finalizado:** não. Diferenças para a tabela atual: o 7 estava "Não medido" (o site serve build antigo) e o 8 "Parcial" (faltavam o papel de diálogo, #18, e o Lighthouse).

### Criação de 31/10/2026
> Criado em 31/10/2026, com os critérios usados no `movies`. Situação baseada em `AVALIACAO.md` e na conferência deste ciclo.

### Problema e hipótese

**Problema e público:** Donos de site recebem feedback dos visitantes, com captura de tela, por um widget pequeno.

**Hipótese:** Quem vê o widget na demo envia um feedback em menos de 1 minuto. Proposta inicial, para o responsável confirmar ou trocar. Sem medição, a meta ainda não pode ser conferida.

### 1. Critérios

| # | Critério | Como verificar | Situação em 31/10/2026 |
|---|---|---|---|
| 1 | Problema e público claros | Dá para explicar em uma frase | Atende |
| 2 | Hipótese a validar | Existe uma aposta escrita, com meta | Parcial: meta proposta |
| 3 | Fluxo principal completo | Uma pessoa conclui sem ajuda | Parcial: fluxo testado localmente; a API não está publicada (#3) |
| 4 | Escopo enxuto | O que não entra está registrado | Atende: widget e API, sem painel |
| 5 | Medição de uso | A métrica principal é coletada | Não atende: nada coleta uso |
| 6 | Falhas tratadas | Erro, vazio e carregamento têm resposta clara | Atende: o widget mostra erros, segundo os testes e o README |
| 7 | Desempenho aceitável | LCP de até 2,5 s no celular | Não medido: o Lighthouse falhou nas 3 execuções na página da Vercel |
| 8 | Acessibilidade básica | Lighthouse e teclado | Parcial: axe aponta a falta de região principal e de título h1 na página publicada; widget testado no PR #9, ainda sem merge |
| 9 | Segurança e conformidade | Riscos decididos; termos de terceiros cumpridos | Atende no código: zod, escape, CORS e limite de envios |
| 10 | Entrega confiável | Publicação só depois de CI verde | Não atende: **o deploy da Vercel falha na `main`**, e o Render não existe (#3) |
| 11 | Testes dos fluxos críticos | Testes automatizados no CI | Atende: 10 testes da API e 3 do widget |
| 12 | Documentação honesta | Qualquer pessoa roda o projeto, e os números estão certos | Atende |

**Resultado:** 6 de 12 critérios atendidos por inteiro. É um julgamento técnico.

### 2. Tarefas

| # | Tarefa | Situação |
|---|---|---|
| 1 | Ver o log da Vercel e corrigir a raiz do projeto | Com o responsável (#3) |
| 2 | Publicar API e widget com o `render.yaml` | Com o responsável (#3) |
| 3 | Distribuir o widget como script único | Feito no ciclo de 03/11/2026 (#6) |

### 3. Fora do MVP

Painel de leitura, contas e métricas por site. A lista é uma proposta e pode mudar com a decisão do responsável.

### Medições de 02/11/2026

Lighthouse falhou nas 3 execuções; o axe apontou 2 alertas moderados. Lighthouse 12.8.2 local, perfil móvel simulado, sem aparelho real.

### Revisão de 06/11/2026 (ciclo de 03/11/2026)

**Nível:** Vitrine (N2), 12 critérios. **Resumo:** 6 de 12 atendidos (1, 4, 6, 9, 11 e 12), 3 parciais (2, 3 e 8), 2 não atendidos (5 e 10) e 1 não medido (7). **Finalizado:** não.

| # | Situação em 06/11/2026 | Evidência ou o que falta | Issue |
|---|---|---|---|
| 2 | Parcial | Meta proposta, sem decisão do responsável | #15 |
| 3 | Parcial | Fluxo testado no CI, inclusive pelo script único numa página HTML simples; a API não está publicada | #3 |
| 5 | Não atende | Nada coleta uso | #15 |
| 7 | Não medido | A Vercel ainda serve um build antigo | #11, #13 |
| 8 | Parcial | A demo ganhou `main` e `h1` (teste em `web/src/__tests__/app.test.tsx`), mas o site publicado é antigo; teclado no script único sem teste | #11, #14 |
| 10 | Não atende | Deploy da Vercel falha na `main`; `main` sem proteção | #11, #12 |
| 11 | Atende | 10 testes da API, 6 do web e 1 Playwright do script único, no CI | — |
| 12 | Atende | README e este arquivo dizem que a demo publicada é antiga e que a API não está no ar | — |

**Resolvido neste ciclo:** #6 (widget em script único, trazido do antigo PR #9).

**Para "Finalizado":** atender 3, 7 e 8 depois das #11 e #3, e ter issue `depende-do-responsavel` aberta para 2, 5 e 10 (#15, #12, #11).
