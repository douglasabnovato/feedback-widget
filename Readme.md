<h3 align="center"> 
	🚧 Feedback Widget 🚀
</h3> 

<p align="center">
  <img alt="Página do Feedget no computador: o título, as três etapas de uso, a linha de código para instalar e o botão roxo no canto da tela" src="./docs/imagens/tela-computador-2026-12-26.png" width="620">
  <img alt="A mesma página no celular, com as etapas empilhadas e o botão roxo no canto" src="./docs/imagens/tela-celular-2026-12-26.png" width="190">
</p>
<p align="center"><sub>Capturas de 26/12/2026, da versão deste README rodando no computador, em 1366 px e 375 px.</sub></p>

Desafios da trilha Impulse 💜 da NLW 8 Return da Rocketseat.

> **A versão atual ainda não está no ar.** O endereço https://nlw-8-impulse-nu.vercel.app/ mostra uma versão antiga, de 2022. Para ver a atual, rode no computador.

Critérios, testes e medições: [docs/MVP.md](docs/MVP.md). O que falta: [issues abertas](https://github.com/douglasabnovato/feedback-widget/issues). Ciclos anteriores: [docs/HISTORICO.md](docs/HISTORICO.md).

### ✅ Estado atual (v2)

- Widget em português, acessível (axe sem violações no teste `e2e`), com mensagens de erro, contador de caracteres e captura só da área visível.
- API Express 5 + TypeScript: validação com zod, escape do HTML do e-mail, CORS por lista, limite de 5 envios/min e de 4 MB por captura.
- Credenciais SMTP e banco via `.env` (veja `server/.env.example`); sem SMTP a API registra no console, sem banco usa memória.
- Testes com Jest na API, Vitest no web e Playwright no script único e no fluxo da demo com a API real.

```sh
cd server && cp .env.example .env && npm ci && npx prisma generate && npm run dev   # :3333
cd web && cp .env.example .env && npm ci && npm run dev                           # :5173
```

Testes: `cd server && npm test`; `cd web && npm test`; `npm run build:widget && npm run test:widget` (script único); `npm run test:e2e` (sobe a API e a demo sozinho, nas portas 3391 e 4391). Os dois últimos pedem `npx playwright install chromium` uma vez; o `test:e2e` também pede `npm ci && npx prisma generate` em `server`, porque sobe a API com `tsx`.

### 🧩 Instalar o widget em outro site

`cd web && npm run build:widget` gera um único arquivo, `web/dist-widget/feedget.js`. Hospede esse arquivo e adicione ao site:

```html
<script src="https://seu-dominio/feedget.js" data-api-url="https://sua-api"></script>
```

O widget roda em um Shadow DOM, sem alterar os estilos da página. O domínio do site precisa estar na lista de CORS da API.

### 🌐 Em produção

- Site: https://nlw-8-impulse-nu.vercel.app/ (build de 2022; o deploy da Vercel falha desde 28/09, #11)
- API e widget no Render: ainda não publicados; o `render.yaml` está pronto.
- Hospedagem gratuita: Render (API + site estático no mesmo `render.yaml`) com PostgreSQL no Neon, publicada a cada push na `main`.
- Passo a passo completo (Mailtrap, Neon, Render, CI e conferência): [docs/DEPLOY.md](docs/DEPLOY.md).

Documentação: [docs/ANALISE.md](docs/ANALISE.md) · [docs/ARQUITETURA.md](docs/ARQUITETURA.md) · [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md) · [docs/DEPLOY.md](docs/DEPLOY.md)

### 💻 Sobre o projeto

---

- Inspiração do projeto desenvolvido no Bootcamp NLW-8 Return na trilha Impulse da Rocketseat.
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Página do evento NLW Return no navegador: o vídeo Mission: Impulse, Stage 1, e a lista de aulas por dia" title="#Feedback Widget" src="./.github/NLW-return-bootcamp.jpg" width="400px"/>
  <img alt="Arte do NLW Return para computador: capacete de astronauta e a seta do logotipo em fundo roxo" title="#Feedback Widget" src="./.github/NLW-return-desktop.png"  width="400px"/>
  <img alt="Arte do NLW Return para celular: capacete de astronauta e a seta do logotipo em fundo roxo" title="#Feedback Widget" src="./.github/NLW-return-mobile.png"  height="400px"/>
</p>
- Desenvolver um widget para capturar feedback.
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Desenho do botão do widget em dois estados: só o ícone de balão e o ícone com a palavra Feedback" title="#Feedback Widget" src="./.github/template-2-feedback-widget.jpg"  width="400px"/>
</p>
- Utilizar o template do layout a seguir para construir.
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Desenho das telas do widget: a escolha entre Problema, Ideia e Outro, o campo de texto de cada tipo vazio e preenchido e o agradecimento no fim" title="#Feedback Widget" src="./.github/template-1-completo.jpg" width="400px"/>
</p>
- Seguir o paradigma mobile first para desenvolver o layout.

### 🚀 Layout

---

- Consultar e atender o layout do projeto no [Figma](https://www.figma.com/community/file/1102912516166573468). Utilizar os assets exportando do figma. 
- Mais detalhes estão no [Notion](https://efficient-sloth-d85.notion.site/NLW-Return-4e1cf60ece8f42d08254810f7bb14401)

### 🚀 Techs

---

- html, css, javascript
- reactjs
- typescript
- tailwind
- acessibilidade com headless

### 🚀 Ferramentas

---

- A seguir temos as ferramentas que compõem essa aplicação. O mailtrap responsável por enviar por e-mail as informações do feedback. Na versão original, o vercel hospedava o front e o railway, o banco de dados e o backend; hoje o `render.yaml` prepara a API e o site para o Render, com o banco no Neon, ainda sem publicação (veja [docs/DEPLOY.md](docs/DEPLOY.md)).
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Mailtrap com a mensagem Novo feedback aberta: o tipo, o comentário e a captura de tela enviada pelo widget" title="#Feedback Widget" src="./.github/tools-1-mailtrap.jpg" width="400px"/>
  <img alt="Widget publicado na Vercel: a janela Leave yours Feedback com as opções Problem, Idea e Other no canto da página" title="#Feedback Widget" src="./.github/tools-2-vercel.jpg"  width="400px"/>
  <img alt="Railway com o banco PostgreSQL aberto na tabela Feedbacks, com dois registros" title="#Feedback Widget" src="./.github/tools-3-railway.jpg"  height="400px"/>
  <img alt="Vercel com a publicação do projeto pronta: a miniatura da página, o endereço e as etapas concluídas" title="#Feedback Widget" src="./.github/tools-4-vercel.jpg"  height="400px"/>
</p>

### 🛠 Construindo
 
---

#### back
- setup da aplicação
- rota
- prisma para banco de dados
- estrutura do banco de dados: tabela feedback
- enviar email com a mailtrap
- teste unitário com  jest

#### front
- Componentização
- Propriedades
- Comunicação entre os componentes no reactjs
- pixel perfect
- navegação pelo teclado
- ux

### 😯 Finalizado 

---

- Construindo a aplicação em versões.
- versão 2
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Botão roxo do widget, só com o ícone de balão, no canto da página escura" title="#Feedback Widget" src="./.github/modo-2-1.jpg" width="400px"/>
  <img alt="Hover no widget mostra o texto feedback" title="#Feedback Widget" src="./.github/modo-2-2.jpg" width="400px"/>
  <img alt="O widget mostra os tipos de feedback possíveis" title="#Feedback Widget" src="./.github/modo-2-3.jpg" width="400px"/>
  <img alt="Janela do widget no tipo Idea: o campo para contar os detalhes, o botão de câmera para a captura de tela e o botão Enviar Feedback" title="#Feedback Widget" src="./.github/modo-2-4.jpg" width="400px"/>
</p>
- versão 0, versão 1
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Primeira versão da página: fundo branco com um texto curto no canto de cima" title="#Feedback Widget" src="./.github/modo-0.jpg" width="400px"/>
  <img alt="Versão seguinte da página: o texto Hello World e o botão roxo Feedback, em fundo branco" title="#Feedback Widget" src="./.github/modo-1.png" width="400px"/>
</p>

### 🧭 Adicionado

---

- texto da aplicação em português

---  

Feito com ❤️ por Douglas A B Novato 👋🏽 [Entre em contato!](https://www.linkedin.com/in/douglasabnovato/)
