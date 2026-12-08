import { LOCAL_QUOTE } from '../data/localQuoteSeo';

export function LocalQuoteChecklist({ path }: { path: string }) {
  const quote = LOCAL_QUOTE[path];
  if (!quote) return null;

  return (
    <section className="border-y border-amber-200 bg-amber-50" aria-labelledby="cotacao-local">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <h2 id="cotacao-local" className="text-2xl font-black sm:text-3xl">{quote.heading}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">{quote.details}</p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-slate-700">
          {quote.checklist.map(item => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-5 text-slate-700">
          Veja <a href="/preco-aluguel-cacamba/" className="font-bold underline">como comparar o valor da locação</a> e conheça os <a href="/tamanhos-de-cacamba/" className="font-bold underline">tamanhos de caçamba para sua obra</a>.
        </p>
      </div>
    </section>
  );
}
