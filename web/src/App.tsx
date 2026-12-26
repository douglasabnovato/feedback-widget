/* Página de demonstração: título, instrução de uso, aviso quando não há API publicada e o widget */
import { Widget } from "./components/Widget";
import { api } from "./lib/api";

/* Verdadeiro quando a página publicada aponta para uma API local, que o visitante não alcança */
export function semApiPublicada(baseURL: string = api.defaults.baseURL ?? "", host: string = window.location.hostname): boolean {
  const apiLocal = /\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(baseURL);
  const paginaLocal = host === "localhost" || host === "127.0.0.1";
  return apiLocal && !paginaLocal;
}

const PASSOS = [
  { titulo: "Abra o botão", texto: "Ele fica no canto inferior direito da página." },
  { titulo: "Escolha o tipo", texto: "Problema, ideia ou outro assunto." },
  { titulo: "Escreva e envie", texto: "A captura da tela é opcional e vai junto." },
];

/* O mesmo código do readme */
const CODIGO = '<script src="https://seu-dominio/feedget.js" data-api-url="https://sua-api"></script>';

export default function App() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-6 pb-40 pt-12 md:pt-20">
        <h1 className="text-4xl font-bold md:text-5xl">Feedget</h1>
        <p className="mt-4 max-w-xl text-lg text-zinc-300">
          Um botão que você põe no seu site para receber problemas e ideias, com a captura da tela junto.
        </p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 font-bold text-zinc-900">
          Teste agora no botão roxo, no canto da tela
          <svg className="shrink-0" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6l12 12M18 9v9H9" />
          </svg>
        </p>
        {semApiPublicada() && (
          <p role="status" className="mt-4 rounded-md border border-amber-400 p-3 text-sm text-amber-200">
            Esta demonstração ainda não tem servidor publicado. O envio vai mostrar erro de conexão.
          </p>
        )}

        <h2 className="mt-12 text-xl font-bold">Como funciona</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {PASSOS.map(({ titulo, texto }, i) => (
            <li key={titulo} className="rounded-lg border border-zinc-700 bg-zinc-900 p-4">
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-bold">{titulo}</h3>
              <p className="mt-1 text-zinc-300">{texto}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-xl font-bold">Para usar no seu site</h2>
        <p className="mt-2 text-zinc-300">É uma linha de HTML. Troque os dois endereços pelos seus.</p>
        <pre tabIndex={0} aria-label="Código para colar no site" className="mt-4 whitespace-pre-wrap break-words rounded-lg border border-zinc-700 bg-zinc-900 p-4 text-sm text-zinc-100">
          <code>{CODIGO}</code>
        </pre>
      </main>

      {/* Preso à tela, como no script único: a página pode rolar e o botão continua no canto. A faixa não recebe toque: só o widget. */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10">
        <div className="pointer-events-auto">
          <Widget />
        </div>
      </div>
    </>
  );
}
/* Fim de App.tsx */
