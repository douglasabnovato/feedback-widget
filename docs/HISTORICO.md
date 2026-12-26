# Histórico do README

Trechos que saíram do README em 25/12/2026, sem mudança no texto. O estado atual está no README e no MVP.md.

## Estado e próximos passos (ciclo de 16/11/2026)

**No ar:** https://nlw-8-impulse-nu.vercel.app/ respondeu 200 em 16/11/2026, mas é um build de 2022, de outro projeto da Vercel. O projeto novo (`feedback-widget-lfke`) falha em todo deploy antes do build, por configuração (#11). A API não está publicada (`/health` deu 404 em 16/11/2026, #3), então o envio pela demo falha. Critérios do MVP: 8 de 12 atendidos, Finalizado: sim ([docs/MVP.md](MVP.md), revisto em 09/12/2026). Três parciais dependem de conta ou painel. O 9 voltou a "Parcial" em 08/12/2026: o `deepmerge` foi retirado pelo GitHub, o `cross-spawn` (#12) foi corrigido na sprint, e faltam 2 decisões do responsável na #32: o aceite do `glob` (#13, adendo da [ADR-006](adr/ADR-006-alertas-de-desenvolvimento-aceitos.md)) e o `effect` do Prisma.

**O que foi feito neste ciclo** (PR #30)
- Teste de ponta a ponta da demo com a API real (job `e2e` no CI): envio com captura de tela, POST pelo navegador e axe na página, no diálogo e na confirmação.
- O axe achou contraste baixo no hover de "Enviar feedback" (3,5:1); agora é 6:1.
- Contador de caracteres do comentário (limite de 1000, o mesmo da API), anunciado ao leitor de tela depois de uma pausa.
- Falha da captura de tela vira aviso, e o envio segue sem ela.
- Dependências de produção em dia no patch e no minor (express, nodemailer, axios); `npm audit --omit=dev` com 0 vulnerabilidades.
- Critério 9 revisto: fica "Parcial" enquanto os alertas do Dependabot estiverem desligados (#26).
- Diagnóstico da Vercel e passo a passo em [`docs/DEPLOY.md`](DEPLOY.md).
- Ciclos anteriores: diálogo acessível e teclado (PR #22), medição sem cookie e `main` protegida (PR #23 e #24).

**O que queremos fazer**
- #3 Publicar a API e a demo no Render, com banco no Neon (responsável; Blueprint pronto).
- #11 Corrigir o deploy da Vercel (responsável; passo a passo na issue).
- #15 Conferir as visitas no painel do GoatCounter; a conta responde desde 25/12 (responsável).
- #26 Ligar os alertas do Dependabot (ligados pelo responsável em 16/11/2026; falta fechar a issue).
- #32 Os alertas do Dependabot que restam: o aceite do `glob` (#13, via Jest; a alternativa é trocar o Jest pelo Vitest) e o `effect` do Prisma, que o `npm audit --omit=dev` acusa (decisões do responsável).
- #27 Exigir o job `e2e` na proteção da `main` (responsável).
- #13 Medir LCP e acessibilidade da demo publicada, depois da #11.
- #25 Validar com uma pessoa de fora.
- #28 Atualizar as dependências de versão maior.
- #29 Testar captura e contador no script único.

**Onde está a documentação**
- Estado dos critérios: [`docs/MVP.md`](MVP.md)
- Plano do ciclo: [`docs/PLANO-DE-ACAO.md`](PLANO-DE-ACAO.md)
- Publicação: [`docs/DEPLOY.md`](DEPLOY.md)

### 💻 Próximo passo

- fazer o translate da aplicação: português inglês
- responsividade de forma fluída
- tema dark e light
- melhorar o html do e-mail
- dashboard dos feedbacks com autenticação usando firebase/oAuth
- validação de campos e erros

## Próximos passos do responsável

- Ler a mensagem de erro do deploy na Vercel e conferir o Root Directory (`web`), passo a passo na #11.
- Publicar a API e a demo com o `render.yaml` (#3).
- Criar a conta do GoatCounter (#15), ligar os alertas do Dependabot (#26) e exigir o job `e2e` na `main` (#27).
