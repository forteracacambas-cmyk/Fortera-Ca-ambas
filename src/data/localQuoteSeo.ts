export const LOCAL_QUOTE_UPDATED = '2026-12-08';

type LocalQuote = {
  title: string;
  description: string;
  heading: string;
  details: string;
  checklist: string[];
};

export const LOCAL_QUOTE: Partial<Record<string, LocalQuote>> = {
  '/aluguel-de-cacamba/sp/bebedouro/': {
    title: 'Caçamba de Entulho em Bebedouro SP | Fortera',
    description: 'Consulte aluguel de caçamba de entulho em Bebedouro pelo CEP. Combine capacidade, entrega e retirada para reforma, obra ou descarte por etapas.',
    heading: 'Como pedir orçamento de caçamba em Bebedouro',
    details: 'Para reforma em imóvel no Centro, confirme se o ponto escolhido permite receber o caminhão no horário combinado. Para galpão ou obra no Distrito Industrial, identifique a portaria e explique se a carga será apenas de entulho da obra. A equipe confirma a opção disponível para o CEP.',
    checklist: [
      'Envie CEP, bairro e uma referência da entrada.',
      'Liste piso, alvenaria, concreto e outros materiais da reforma separadamente.',
      'Informe a data em que o entulho estará pronto e se a obra precisará de mais de uma coleta.',
    ],
  },
  '/aluguel-de-cacamba/sp/botucatu/': {
    title: 'Aluguel de Caçamba em Botucatu SP | Preço e Orçamento',
    description: 'Consulte o preço de caçamba de entulho em Botucatu. Informe CEP, material e prazo para cotar entrega, retirada e capacidade para sua obra.',
    heading: 'Preço da caçamba em Botucatu',
    details: 'Para comparar valores em Botucatu, peça o total para o mesmo CEP, período e material. Confirme se a oferta inclui entrega, retirada e destinação do entulho, além das condições de troca ou diária extra.',
    checklist: [
      'Informe bairro ou distrito, CEP e onde o caminhão poderá parar.',
      'Descreva se a reforma vai gerar piso, contrapiso, concreto ou outros materiais e em qual etapa o descarte começa.',
      'Se a retirada for em etapas, peça as condições de troca junto com a primeira cotação.',
    ],
  },
  '/aluguel-de-cacamba/rs/sapucaia-do-sul/': {
    title: 'Caçamba de Entulho em Sapucaia do Sul RS | Fortera',
    description: 'Aluguel de caçamba de entulho em Sapucaia do Sul. Consulte disponibilidade no seu bairro e combine capacidade, entrega, prazo e retirada.',
    heading: 'Entrega e retirada da caçamba em Sapucaia do Sul',
    details: 'Confirme o endereço, o acesso e a data da retirada na mesma conversa em que combina a entrega. Se a caçamba ficar no pátio de uma empresa ou condomínio, mantenha livre o percurso até o ponto de coleta.',
    checklist: [
      'Envie o bairro, o CEP e a entrada que o caminhão deve usar.',
      'Informe o horário permitido pela portaria e se há rampa, portão estreito ou circulação de veículos.',
      'Liste o entulho de obra e mantenha separados os resíduos da atividade comercial ou industrial.',
    ],
  },
  '/aluguel-de-cacamba/sp/caraguatatuba/': {
    title: 'Aluguel de Caçamba em Caraguatatuba SP | Fortera',
    description: 'Peça orçamento de caçamba em Caraguatatuba. Informe bairro, data e tipo de entulho para confirmar preço, entrega e retirada no seu endereço.',
    heading: 'Como agendar a caçamba em Caraguatatuba',
    details: 'Combine a entrega com o início da etapa que gera entulho e confirme quem acompanha a retirada. Para imóveis com acesso compartilhado ou uso de temporada, informe a janela em que o imóvel estará disponível.',
    checklist: [
      'Informe o bairro, o CEP e a entrada do imóvel. Avise se o acesso passar por rua estreita, trecho de terra ou portaria.',
      'Separe piso e alvenaria de móveis e equipamentos retirados na reforma e confirme os materiais aceitos.',
      'Confira a data de coleta e quem poderá liberar o acesso no dia combinado.',
    ],
  },
};

export const PRICE_GUIDE_PATH = '/preco-aluguel-cacamba/';
