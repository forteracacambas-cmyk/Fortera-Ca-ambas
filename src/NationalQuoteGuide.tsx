import { getWhatsAppGenericLink } from './config/siteConfig';

const prefix = '/aluguel-de-cacamba/';
const price = '/preco-aluguel-cacamba/';
const sizes = '/tamanhos-de-cacamba/';
const coverage = '/atendimento/';

type Link = [href: string, label: string];
type Section = { heading: string; body: string; links: Link[] };

const localGuides = [
  [
    "mg/curvelo",
    "Curvelo",
    "Como cotar a caçamba para uma obra por etapas em Curvelo",
    "Se a demolição e o acabamento forem em dias diferentes, informe quando começa a geração de entulho e quando deve ocorrer o primeiro enchimento. Peça as condições de retirada ou troca antes de fechar o prazo."
  ],
  [
    "pr/paranagua",
    "Paranaguá",
    "O que informar para cotar caçamba em Paranaguá",
    "Para uma reforma em estabelecimento com acesso controlado, informe a entrada do caminhão, a janela disponível e quais resíduos são da obra. Liste à parte resíduos da atividade do estabelecimento para avaliação."
  ],
  [
    "pr/pontal-do-parana",
    "Pontal do Paraná",
    "Como combinar entrega e retirada em Pontal do Paraná",
    "Indique o balneário e o CEP do imóvel no pedido. Se a obra for em imóvel de temporada, combine quem poderá liberar o acesso tanto na entrega como na retirada."
  ],
  [
    "mg/varginha",
    "Varginha",
    "Como comparar orçamentos de caçamba em Varginha",
    "Compare o valor para o mesmo CEP, prazo e material. Em reforma comercial, informe os horários de funcionamento e confirme se a colocação e a retirada podem ocorrer sem bloquear a entrada."
  ],
  [
    "mg/nova-lima",
    "Nova Lima",
    "O que conferir antes de agendar a caçamba em Nova Lima",
    "Se a entrada tiver rampa, curva fechada ou controle de condomínio, envie fotos do acesso e indique o ponto de manobra. A avaliação precisa considerar a retirada com a caçamba carregada."
  ],
  [
    "go/itumbiara",
    "Itumbiara",
    "Como cotar a caçamba para reforma em Itumbiara",
    "Informe se o ponto de colocação fica na rua ou dentro do imóvel. Em obra por etapas, avise quando o material pesado será gerado e confirme as condições de retirada e eventual troca."
  ],
  [
    "ma/imperatriz",
    "Imperatriz",
    "Dados para solicitar caçamba de entulho em Imperatriz",
    "Envie o CEP, a data prevista e uma descrição do material. Se houver terra de escavação ou vegetação junto do entulho de obra, descreva cada tipo separadamente para a equipe confirmar a aceitação."
  ],
  [
    "rj/macae",
    "Macaé",
    "Como agendar a caçamba em uma obra em Macaé",
    "Informe o bairro e a janela disponível para o caminhão. Em área comercial ou industrial, combine a entrada de serviço e descreva o entulho de construção separadamente dos resíduos da operação."
  ],
  [
    "sp/sao-paulo/zona-sul",
    "Zona Sul de São Paulo",
    "Como cotar caçamba por bairro na Zona Sul",
    "Informe bairro e CEP, mesmo em endereços próximos. A operação depende do ponto em que a caçamba ficará e do acesso na entrega e retirada. Se houver portaria ou restrição de entrada, avise já no orçamento. Envie uma foto da entrada e diga se existe uma vaga livre para manobra. Combine quem vai liberar a passagem no dia da retirada."
  ]
];

const sections = new Map<string, Section>();
for (const [slug, city, heading, body] of localGuides) {
  const [state] = slug.split('/');
  const parent = state === 'sp' ? prefix + 'sp/sao-paulo/' : prefix + state + '/';
  sections.set(prefix + slug + '/', {
    heading,
    body,
    links: [[price, 'Compare as condições do aluguel'], [sizes, 'Veja tamanhos e limites de carga'], [parent, city.startsWith('Zona Sul') ? 'Atendimento na cidade de São Paulo' : 'Veja outras cidades atendidas no estado']],
  });
}

const groups: [string, string, string, string[]][] = [
  ['mg', 'Minas Gerais', 'Antes de comparar valores, identifique a cidade e o CEP da obra. A distância de entrega, o acesso e a destinação entram na cotação.', ['mg/curvelo', 'mg/varginha', 'mg/nova-lima']],
  ['go', 'Goiás', 'Localize a página do município para orientar o pedido. Se a obra estiver fora da área urbana, informe a referência da entrada e as condições do trecho final.', ['go/itumbiara']],
  ['pr', 'Paraná', 'Informe o CEP e os horários de acesso. Para obras no litoral, combine com antecedência quem vai liberar o imóvel na entrega e na retirada.', ['pr/paranagua', 'pr/pontal-do-parana']],
  ['ma', 'Maranhão', 'Na cotação, confirme a disponibilidade para o endereço, o tipo de material aceito e como funciona a retirada após o prazo combinado.', ['ma/imperatriz']],
  ['rj', 'Rio de Janeiro', 'Para obras em condomínio ou estabelecimento em funcionamento, confira com a equipe a entrada do veículo e a janela de entrega.', ['rj/macae']],
];
for (const [state, name, body, slugs] of groups) {
  sections.set(prefix + state + '/', {
    heading: 'Orçamento de caçamba por cidade em ' + name,
    body,
    links: localGuides.filter(([slug]) => slugs.includes(slug)).map(([slug, city]) => [prefix + slug + '/', 'Aluguel de caçamba em ' + city]),
  });
}
sections.set(prefix + 'sp/sao-paulo/', {
  heading: 'Atendimento na Zona Sul de São Paulo',
  body: 'O bairro e o CEP ajudam a confirmar a operação. Informe se a caçamba ficará em imóvel particular, condomínio ou na via para a equipe avaliar os detalhes da colocação.',
  links: [[prefix + 'sp/sao-paulo/zona-sul/', 'Consultar aluguel de caçamba na Zona Sul']],
});
sections.set(sizes, {
  heading: 'Qual tamanho de caçamba pedir para a sua obra?',
  body: 'Uma caçamba de 3 m³ pode atender uma reforma pontual. Para avaliar 4 ou 5 m³, descreva a quantidade e o tipo de resíduo, pois o peso também limita a carga. Confirme as medidas externas com a equipe para conferir se o recipiente cabe no local. Um recipiente pode atingir o limite de peso antes de encher, principalmente ao receber concreto, contrapiso ou terra. Confirme a carga aceita antes de reservar.',
  links: [['/guias/cacamba-para-reforma-de-banheiro/', 'Escolha a caçamba para reforma de banheiro'], ['/guias/cacamba-para-troca-de-piso/', 'Planeje o descarte de piso e contrapiso'], [price, 'Veja como tamanho e carga entram no preço'], [coverage, 'Consulte disponibilidade por cidade']],
});
sections.set('/locacao-de-cacamba/', {
  heading: 'Da cotação à retirada da caçamba',
  body: 'Envie o CEP da obra, tipo de entulho, data de início e informação sobre o acesso. Peça que o orçamento indique o período, os materiais aceitos e o que está incluído na entrega e na retirada.',
  links: [['/guias/como-comparar-orcamento-de-cacamba/', 'Confira o que comparar numa cotação'], [price, 'Compare o preço da locação de caçamba'], [sizes, 'Escolha a capacidade para o entulho'], [coverage, 'Encontre atendimento na sua cidade']],
});

export function NationalQuoteGuide({ path }: { path: string }) {
  const section = sections.get(path);
  if (!section) return null;

  return (
    <section aria-labelledby="orientacao-de-cotacao" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6">
        <h2 id="orientacao-de-cotacao" className="text-2xl font-black sm:text-3xl">{section.heading}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">{section.body}</p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {section.links.map(([href, label]) => <li key={href}><a href={href} className="font-semibold underline">{label}</a></li>)}
        </ul>
        <a href={getWhatsAppGenericLink()} className="mt-6 inline-flex rounded-xl bg-[#FFC52D] px-5 py-3 font-bold">Pedir orçamento para o CEP da obra</a>
      </div>
    </section>
  );
}
