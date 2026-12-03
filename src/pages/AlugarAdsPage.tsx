import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  FileText,
  ShieldCheck,
  Truck,
  X,
  AlertTriangle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { DUMPSTER_SIZES } from '../data/dumpsterSizes';
import { SERVICES_DATA } from '../data/servicesData';
import { RENTAL_PERIODS, SITE_CONFIG } from '../config/siteConfig';

const ADS_WHATSAPP_NUMBER = '5511977888395';
const ADS_WHATSAPP_DISPLAY = '(11) 97788-8395';

const HERO_PHOTO = {
  src: '/assets/aistudio/Ca_amba_amarela_diante_de_obra_inacabada-5_c2bf2792.png',
  alt: 'Caçamba amarela estacionária com faixas refletivas posicionada diante de obra para coleta de entulho',
};

const DELIVERY_PHOTO = {
  src: '/assets/aistudio/Caminh_o_Munck_com_Ca_amba_Amarela-4_a396f142.png',
  alt: 'Caminhão poliguindaste operando a entrega e retirada de caçamba amarela de entulho',
};

const PERIOD_PHOTOS: Record<string, { src: string; alt: string }> = {
  '1-dia': {
    src: '/assets/aistudio/Ca_amba_Amarela_em_Rua_Residencial-1_be780d19.png',
    alt: 'Caçamba amarela estacionada em rua residencial para locação rápida de 1 dia',
  },
  '3-dias': {
    src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_na_Rua-2_15b95c66.png',
    alt: 'Caçamba estacionária amarela com entulho de reforma para locação de 3 dias',
  },
  '7-dias': {
    src: '/assets/aistudio/Ca_amba_amarela_diante_de_obra_inacabada-5_c2bf2792.png',
    alt: 'Caçamba amarela diante de construção para plano semanal de 7 dias',
  },
  '15-dias': {
    src: '/assets/aistudio/Caminh_o_Munck_com_Ca_amba_Amarela-4_a396f142.png',
    alt: 'Caminhão poliguindaste transportando caçamba amarela para locação de 15 dias',
  },
  '1-mes': {
    src: '/assets/aistudio/P_tio_Industrial_com_Ca_ambas_Amarelas-2_970a464b.png',
    alt: 'Caçambas estacionárias amarelas no pátio para locação mensal com troca semanal',
  },
  '2-meses': {
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-3_2b95ede8.png',
    alt: 'Fileira de caçambas amarelas prontas para atendimento contínuo de 2 meses',
  },
  '3-meses': {
    src: '/assets/aistudio/P_tio_Industrial_com_Caminh_o_e_Ca_ambas_Amarelas-5_afb1a433.png',
    alt: 'Caminhão poliguindaste e caçambas no pátio operacional para obras de 3 meses',
  },
  outro: {
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-4_ec5e74fc.png',
    alt: 'Caçambas estacionárias amarelas sob cobertura para prazos personalizados',
  },
};

const COMPANY_GALLERY = [
  {
    src: '/assets/aistudio/Caminh_es_industriais_no_p_tio_ensolarado-3_9d298143.png',
    title: 'Frota com Caminhões Poliguindaste',
    caption: 'Veículos preparados para entrega, posicionamento e retirada programada de caçambas.',
  },
  {
    src: '/assets/aistudio/P_tio_Industrial_com_Cont_ineres_Amarelos-1_248fe8c2.png',
    title: 'Base e Portão de Acesso Operacional',
    caption: 'Área estruturada para organização de caçambas e despacho diário para obras.',
  },
  {
    src: '/assets/aistudio/P_tio_Industrial_com_Ca_ambas_Amarelas-2_970a464b.png',
    title: 'Pátio com Caçambas Estacionárias',
    caption: 'Conjunto de caçambas amarelas revisadas para obras, reformas e demolições.',
  },
  {
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-4_ec5e74fc.png',
    title: 'Galpão e Manutenção de Caçambas',
    caption: 'Inspeção estrutural, pintura e verificação antes do envio para o cliente.',
  },
  {
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-3_2b95ede8.png',
    title: 'Disponibilidade por Volume',
    caption: 'Unidades padronizadas para resíduos de construção civil e reformas em geral.',
  },
  {
    src: '/assets/aistudio/Caminh_o_Munck_com_Ca_amba_Amarela-4_a396f142.png',
    title: 'Içamento e Transporte Seguro',
    caption: 'Operação com braços hidráulicos articulados e travas de segurança.',
  },
  {
    src: '/assets/aistudio/Ca_amba_Amarela_em_Rua_Residencial-1_be780d19.png',
    title: 'Posicionamento em Via Urbana',
    caption: 'Entrega rente à guia com faixas refletivas e cuidado com a circulação.',
  },
  {
    src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_na_Rua-2_15b95c66.png',
    title: 'Retirada de Entulho de Obra',
    caption: 'Apoio para alvenaria, concreto, pisos e restos de construção dentro do limite da borda.',
  },
];

function getAdsWhatsAppLink(message: string): string {
  return `https://wa.me/${ADS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const GENERIC_WA_URL = getAdsWhatsAppLink(
  'Olá! Gostaria de solicitar um orçamento para alugar caçamba de entulho com a Fortera Caçambas.'
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 fill-current' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.149.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.588-5.771-5.768-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.074-2.222-.559-1.826-.757-3.003-2.617-3.094-2.738-.091-.121-.741-.986-.741-1.88 0-.895.469-1.336.636-1.517.167-.182.365-.228.486-.228.122 0 .243.002.349.007.112.005.263-.042.411.316.152.365.517 1.262.563 1.354.045.091.076.198.015.319-.06.121-.091.198-.182.304-.091.106-.192.236-.274.317-.091.091-.186.19-.08.372.106.182.471.776 1.011 1.258.696.62 1.282.812 1.464.903.182.091.289.076.395-.046.106-.121.456-.532.577-.714.122-.182.243-.152.411-.091.167.061 1.064.502 1.246.593.182.091.304.137.349.213.045.076.045.441-.099.846z" />
  </svg>
);

const FAQ_ITEMS = [
  {
    q: 'Como funciona o orçamento para alugar caçamba de entulho?',
    a: 'Você clica no botão do WhatsApp, informa sua cidade, bairro, tipo de entulho e o prazo desejado. Nossa equipe comercial consulta a rede de parceiros na sua região e confirma o valor total, a disponibilidade de entrega, as regras locais de estacionamento e a data de retirada antes da contratação.',
  },
  {
    q: 'Qual tamanho de caçamba escolher para a locação na minha obra?',
    a: 'A caçamba de 3 m³ é indicada para reformas pontuais e resíduos densos como concreto e alvenaria. A caçamba de 4 m³ atende a maioria das reformas residenciais e comerciais. Já a caçamba de 5 m³ oferece maior cubagem para materiais leves e volumosos. Opções de 7 m³ e 10 m³ estão disponíveis sob consulta.',
  },
  {
    q: 'Quanto tempo posso ficar com a caçamba de entulho alugada?',
    a: 'Oferecemos locação de caçamba por 1, 2, 3, 7 dias (plano semanal) ou 15 dias, além de planos mensais de 1, 2 ou 3 meses para obras contínuas. Em locações mensais, é possível solicitar 1 troca por semana quando a caçamba encher e a obra continuar, conforme combinado na proposta.',
  },
  {
    q: 'A Fortera Caçambas atua com frota própria ou parceiros locais?',
    a: 'A Fortera Caçambas (Dias Dias Servico de Cacamba LTDA) atua como central comercial de atendimento e coordena a locação de caçambas estacionárias por meio de rede de empresas parceiras e afiliadas em diversas cidades do Brasil. Todas as condições operacionais e de destinação são acordadas de forma clara no orçamento.',
  },
  {
    q: 'Posso colocar a caçamba na rua ou dentro do imóvel?',
    a: 'O caminhão poliguindaste pode posicionar a caçamba estacionária rente ao meio-fio em via permitida ou dentro do terreno, desde que exista largura, altura livre de fiação e espaço de manobra adequados. Eventuais exigências de autorização municipal são orientadas durante a cotação.',
  },
  {
    q: 'Preciso preencher formulário ou enviar dados bancários nesta página?',
    a: 'Não. Esta página não coleta CPF, dados bancários ou cartão de crédito. O atendimento ocorre diretamente pelo WhatsApp oficial desta campanha para apresentar o orçamento transparente antes de qualquer confirmação.',
  },
];

export const AlugarAdsPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const standardSizes = DUMPSTER_SIZES.filter((size) => size.status === 'padrao');
  const consultSizes = DUMPSTER_SIZES.filter((size) => size.status === 'sob-consulta');

  const orderedPeriodIds = ['1-dia', '3-dias', '7-dias', '15-dias', '1-mes', '2-meses', '3-meses', 'outro'];
  const displayedPeriods = orderedPeriodIds
    .map((id) => RENTAL_PERIODS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#10263D]">
      <SeoHead
        path="/alugar/"
        title="Alugar Caçamba de Entulho | Locação de Caçamba Fortera"
        description="Alugar caçamba de entulho para obras, reformas e demolições. Locação de caçamba estacionária de 3, 4, 5, 7 e 10 m³ com orçamento direto pelo WhatsApp."
        telephone="+55-11-97788-8395"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Locação e Aluguel de Caçamba de Entulho',
          serviceType: 'Aluguel de Caçambas Estacionárias',
          provider: {
            '@type': 'Organization',
            name: 'Fortera Caçambas',
            legalName: SITE_CONFIG.legalName,
            taxID: SITE_CONFIG.cnpj,
            telephone: '+55-11-97788-8395',
          },
          areaServed: { '@type': 'Country', name: 'Brasil' },
          description:
            'Aluguel e locação de caçambas estacionárias de entulho para obras, reformas e demolições com atendimento direto via WhatsApp.',
        }}
      />

      {/* TOP BAR ISOLADA — SEM LINKS PARA OUTRAS PÁGINAS DO SITE */}
      <header className="sticky top-0 z-40 bg-[#10263D] text-white border-b border-[#1A3856] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-4">
          <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 inline-flex items-center">
            <img
              src={SITE_CONFIG.logo}
              alt="Fortera Caçambas"
              className="h-7 sm:h-9 w-auto object-contain"
              width={160}
              height={39}
            />
          </div>

          <a
            href={GENERIC_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-direct-whatsapp="true"
            className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg shadow-sm transition-transform active:scale-95 focus-visible-ring inline-flex items-center gap-2 shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
            <span>Alugar no WhatsApp</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="bg-[#10263D] text-white pt-10 pb-14 lg:py-20 border-b border-[#1A3856]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="order-1 lg:col-span-7 space-y-6">
                <div className="lg:hidden rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1A3856] bg-[#0B1B2C]">
                  <img
                    src={DELIVERY_PHOTO.src}
                    alt={DELIVERY_PHOTO.alt}
                    width={1024}
                    height={1024}
                    fetchPriority="high"
                    className="w-full h-auto object-cover aspect-4/3"
                  />
                  <div className="p-3.5 bg-[#0B1B2C] text-xs text-slate-300 border-t border-[#1A3856]">
                    Caminhão poliguindaste posicionando e recolhendo caçamba estacionária de entulho
                  </div>
                </div>

                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFC52D]">
                  Locação de Caçambas Estacionárias · Atendimento via WhatsApp
                </p>

                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  Alugar caçamba de entulho{' '}
                  <span className="text-[#FFC52D]">para sua obra ou reforma.</span>
                </h1>

                <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                  Precisa de locação de caçamba para retirada de entulho, alvenaria, pisos ou restos de construção? A Fortera Caçambas atende sua solicitação pelo WhatsApp e coordena entrega e coleta por meio de parceiros locais, com valor e prazo confirmados antes do pedido.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href={GENERIC_WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-direct-whatsapp="true"
                    className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-base sm:text-lg px-7 py-4 rounded-xl shadow-xl text-center transition-transform active:scale-95 focus-visible-ring inline-flex items-center justify-center gap-2.5"
                  >
                    <WhatsAppIcon className="w-6 h-6 fill-white shrink-0" />
                    <span>Consultar Valor e Alugar no WhatsApp</span>
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-slate-300">
                  Atendimento direto no WhatsApp {ADS_WHATSAPP_DISPLAY} · Informe cidade, bairro e tipo de entulho.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1A3856] text-slate-200">
                  <div>
                    <div className="text-lg sm:text-2xl font-black text-[#FFC52D]">3, 4 e 5 m³</div>
                    <div className="text-xs sm:text-sm text-slate-300">Tamanhos de caçamba</div>
                  </div>
                  <div>
                    <div className="text-lg sm:text-2xl font-black text-white">Diário a Mensal</div>
                    <div className="text-xs sm:text-sm text-slate-300">Prazos sob orçamento</div>
                  </div>
                  <div>
                    <div className="text-lg sm:text-2xl font-black text-amber-300">7 e 10 m³</div>
                    <div className="text-xs sm:text-sm text-slate-300">Modelos sob consulta</div>
                  </div>
                </div>
              </div>

              <div className="order-2 lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1A3856] bg-[#0B1B2C]">
                  <img
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.alt}
                    width={1024}
                    height={1024}
                    fetchPriority="high"
                    className="w-full h-auto object-cover aspect-4/3"
                  />
                  <div className="p-3.5 bg-[#0B1B2C] text-xs text-slate-300 border-t border-[#1A3856]">
                    Caçamba estacionária amarela com sinalização refletiva para aluguel e retirada de entulho
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PILARES OPERACIONAIS */}
        <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-amber-800">
                Locação Transparente e Organizada
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#10263D] tracking-tight mt-2">
                Como facilitamos o aluguel de caçamba de entulho
              </h2>
              <p className="text-base sm:text-lg text-slate-600 mt-3">
                Organize a limpeza do seu canteiro de obras ou reforma com informação clara sobre tamanho, prazo de permanência e regras de descarte de entulho.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-white p-7 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 bg-amber-50 border border-amber-200 text-[#10263D] rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-black text-slate-400">01</span>
                </div>
                <h3 className="text-xl font-black text-[#10263D]">
                  Cotação Direta para Alugar Caçamba
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Sem formulários longos: ao clicar no WhatsApp, verificamos a disponibilidade na sua região e informamos o preço e o prazo de entrega da caçamba para seu endereço.
                </p>
              </article>

              <article className="bg-white p-7 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 bg-amber-50 border border-amber-200 text-[#10263D] rounded-xl flex items-center justify-center">
                    <Truck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-black text-slate-400">02</span>
                </div>
                <h3 className="text-xl font-black text-[#10263D]">
                  Logística de Entrega e Retirada
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Alinhamos o posicionamento do caminhão poliguindaste rente ao meio-fio ou dentro do terreno, respeitando horários, acesso da via e normas do município.
                </p>
              </article>

              <article className="bg-white p-7 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 bg-amber-50 border border-amber-200 text-[#10263D] rounded-xl flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-black text-slate-400">03</span>
                </div>
                <h3 className="text-xl font-black text-[#10263D]">
                  Orientação para Descarte de Entulho
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Esclarecemos antes da locação quais tipos de entulho são aceitos na caçamba na sua cidade e os limites de peso e altura da borda para transporte seguro.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* TAMANHOS DE CAÇAMBA PARA ALUGAR */}
        <section id="tamanhos" className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500">
                  Capacidades para Locação
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-[#10263D] tracking-tight mt-1">
                  Tamanhos de Caçamba de Entulho
                </h2>
                <p className="text-slate-600 text-base mt-2">
                  Escolha o volume nominal adequado ao entulho da sua obra. As dimensões são de referência e os limites de carga são confirmados no orçamento pelo WhatsApp.
                </p>
              </div>
              <a
                href={GENERIC_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-direct-whatsapp="true"
                className="inline-flex items-center gap-2 bg-[#10263D] hover:bg-[#1A3856] text-[#FFC52D] font-bold text-sm px-5 py-3 rounded-xl transition-colors self-start md:self-auto"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#FFC52D]" />
                <span>Tirar dúvida de tamanho no WhatsApp</span>
              </a>
            </div>

            {/* Modelos Padrão: 3, 4 e 5 m³ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {standardSizes.map((size) => (
                <article
                  key={size.slug}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#FFC52D] transition-colors"
                >
                  <div className="aspect-square overflow-hidden bg-slate-100 border-b border-slate-200">
                    <img
                      src={size.image.src}
                      srcSet={size.image.srcSet}
                      sizes="(min-width: 768px) 30vw, 90vw"
                      alt={`Caçamba de ${size.volume} para alugar e descartar entulho`}
                      width={size.image.width}
                      height={size.image.height}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <h3 className="text-xl font-black text-[#10263D] mb-2">{size.name}</h3>
                      <p className="text-sm font-semibold text-slate-800 mb-3">{size.highlight}</p>

                      <div className="text-xs text-slate-600 bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5 mb-4">
                        <p>
                          <strong>Medidas de referência:</strong> {size.dimensions.formatted}
                        </p>
                        <p>{size.capacityNotice}</p>
                      </div>

                      <div className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Indicada para entulho de:
                      </div>
                      <ul className="text-xs text-slate-600 space-y-1.5">
                        {size.recommendedFor.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-200">
                      <a
                        href={getAdsWhatsAppLink(
                          `Olá! Gostaria de consultar o valor e alugar uma caçamba de entulho de ${size.volume}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-direct-whatsapp="true"
                        className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-sm py-3 px-4 rounded-xl transition-colors focus-visible-ring flex items-center justify-center gap-2"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
                        <span>Alugar Caçamba {size.volume} no WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Modelos Ampliados Sob Consulta: 7 e 10 m³ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {consultSizes.map((size) => (
                <article
                  key={size.slug}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center"
                >
                  <div className="w-full sm:w-40 aspect-square bg-slate-100 rounded-xl border border-slate-200 overflow-hidden shrink-0">
                    <img
                      src={size.image.src}
                      srcSet={size.image.srcSet}
                      sizes="160px"
                      alt={`Caçamba de ${size.volume} sob consulta para locação`}
                      width={size.image.width}
                      height={size.image.height}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 space-y-2.5">
                    <h3 className="text-lg font-black text-[#10263D]">{size.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {size.highlight} {size.weightNotice}
                    </p>
                    <a
                      href={getAdsWhatsAppLink(
                        `Olá! Gostaria de consultar disponibilidade para locação de caçamba de ${size.volume}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-direct-whatsapp="true"
                      className="inline-flex items-center gap-2 bg-[#10263D] hover:bg-[#1A3856] text-[#FFC52D] font-bold text-xs px-4 py-2.5 rounded-lg transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-[#FFC52D]" />
                      <span>Consultar {size.volume} no WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs sm:text-sm text-slate-700 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong>Aviso de segurança no carregamento:</strong> Por segurança viária e normas de transporte, o entulho nunca deve ultrapassar a borda metálica superior da caçamba. Dimensões exatas e limites de peso dependem do material descartado e da base de atendimento local.
              </div>
            </div>
          </div>
        </section>

        {/* PASSO A PASSO DA LOCAÇÃO + POLIGUINDASTE */}
        <section className="py-16 sm:py-20 bg-[#0B1B2C] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFC52D]">
                  Passo a Passo da Locação
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Como alugar caçamba e agendar entrega e retirada de entulho
                </h2>
                <p className="text-slate-300 text-base leading-relaxed">
                  As caçambas estacionárias são transportadas por caminhão poliguindaste com braços hidráulicos. Todo o processo é combinado previamente com transparência pelo WhatsApp.
                </p>

                <div className="space-y-4">
                  <div className="bg-[#10263D] p-4 rounded-xl border border-slate-700 flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FFC52D] text-[#10263D] font-black flex items-center justify-center shrink-0 text-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm sm:text-base">
                        Envie endereço e tipo de entulho no WhatsApp
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        Informe cidade, bairro, volume estimado (3 a 10 m³) e se o resíduo é alvenaria, piso, terra ou sobras de reforma.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#10263D] p-4 rounded-xl border border-slate-700 flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FFC52D] text-[#10263D] font-black flex items-center justify-center shrink-0 text-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm sm:text-base">
                        Confirme valor, disponibilidade e prazo de locação
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        Antes de confirmar o aluguel da caçamba, você recebe o orçamento completo, regras da via e prazos acordados para entrega e coleta.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#10263D] p-4 rounded-xl border border-slate-700 flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FFC52D] text-[#10263D] font-black flex items-center justify-center shrink-0 text-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm sm:text-base">
                        Posicionamento seguro e coleta programada
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        Mantenha a vaga livre e preencha a caçamba até o nível da borda. Ao finalizar ou precisar de troca, acione nossa equipe pelo WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={getAdsWhatsAppLink(
                      'Olá! Quero consultar disponibilidade e prazo para entrega de caçamba de entulho na minha obra.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-direct-whatsapp="true"
                    className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-sm sm:text-base px-6 py-4 rounded-xl shadow transition-transform active:scale-95"
                  >
                    <WhatsAppIcon className="w-5 h-5 fill-white" />
                    <span>Pedir Orçamento de Caçamba no WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700 bg-slate-950">
                  <img
                    src={DELIVERY_PHOTO.src}
                    alt={DELIVERY_PHOTO.alt}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="w-full h-auto object-cover aspect-4/3"
                  />
                  <div className="p-3.5 bg-slate-950 text-slate-300 text-xs">
                    Caminhão poliguindaste posicionando e recolhendo caçamba estacionária de entulho
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRAZOS DE LOCAÇÃO COM FOTOS DE CAÇAMBA */}
        <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-amber-800">
                Prazos Flexíveis
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#10263D] tracking-tight mt-2">
                Opções de Prazos na Locação de Caçamba
              </h2>
              <p className="text-slate-600 text-base mt-2">
                Alugue por dias, semanas ou meses conforme o cronograma da sua obra. Valores e condições de troca são confirmados diretamente no orçamento.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {displayedPeriods.map((period) => {
                const photo = PERIOD_PHOTOS[period.id] || PERIOD_PHOTOS['7-dias'];
                return (
                  <article
                    key={period.id}
                    className={`rounded-2xl overflow-hidden flex flex-col justify-between bg-white border ${
                      period.isPopular
                        ? 'border-2 border-[#10263D] shadow-lg'
                        : 'border-slate-200 shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="aspect-4/3 overflow-hidden bg-slate-100 border-b border-slate-200">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={1024}
                          height={1024}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 pb-4">
                        {period.isPopular && (
                          <div className="text-[11px] font-black uppercase tracking-wider text-amber-800 mb-1.5">
                            Mais solicitado · Plano Semanal
                          </div>
                        )}
                        <h3 className="text-2xl font-black text-[#10263D] mb-2">{period.shortLabel}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {period.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-4 border-t border-slate-100 space-y-2.5">
                      <div className="text-xs font-semibold text-slate-500">
                        Valor: <strong className="text-[#10263D]">Consultar no WhatsApp</strong>
                      </div>
                      <a
                        href={getAdsWhatsAppLink(
                          `Olá! Gostaria de consultar o valor para alugar uma caçamba de entulho pelo prazo de ${period.shortLabel}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-direct-whatsapp="true"
                        className={`w-full text-center font-bold text-xs py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                          period.isPopular
                            ? 'bg-[#25D366] hover:bg-[#20BD5A] text-white'
                            : 'bg-[#10263D] hover:bg-[#1A3856] text-[#FFC52D]'
                        }`}
                      >
                        <WhatsAppIcon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            period.isPopular ? 'fill-white' : 'fill-[#FFC52D]'
                          }`}
                        />
                        <span>Consultar {period.shortLabel}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEGMENTOS DE ATENDIMENTO (REFORMAS, OBRAS, DEMOLIÇÕES) */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500">
                Aplicações da Locação
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#10263D] tracking-tight mt-1">
                Caçamba de Entulho para Cada Tipo de Obra
              </h2>
              <p className="text-slate-600 text-base mt-2">
                Atendimento para obras residenciais, reformas comerciais, condomínios e pequenas demolições com orientação sobre o volume ideal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {SERVICES_DATA.map((srv) => (
                <article
                  key={srv.slug}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-square overflow-hidden bg-slate-100 border-b border-slate-200">
                      <img
                        src={srv.image.src}
                        alt={srv.shortTitle}
                        width={srv.image.width}
                        height={srv.image.height}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-xs font-black uppercase tracking-wider text-amber-800 mb-1.5">
                        {srv.shortTitle}
                      </div>
                      <h3 className="text-xl font-bold text-[#10263D] leading-snug mb-2">
                        {srv.headline}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {srv.intro}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <a
                      href={getAdsWhatsAppLink(
                        `Olá! Gostaria de um orçamento de ${srv.shortTitle.toLowerCase()} com a Fortera.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-direct-whatsapp="true"
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-white" />
                      <span>Orçar {srv.shortTitle} no WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500">
                Dúvidas Frequentes
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#10263D] tracking-tight mt-1">
                Perguntas sobre Alugar Caçamba de Entulho
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-[#10263D] text-sm sm:text-base hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-3 bg-white">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PÁGINA DA EMPRESA — SOBRE A FORTERA, ESTRUTURA E FOTOS */}
        <section id="sobre-empresa" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-amber-800">
                  Sobre a Empresa
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-[#10263D] tracking-tight leading-tight">
                  Conheça a Fortera Caçambas: estrutura, frota e compromisso com sua obra
                </h2>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  A <strong>Fortera Caçambas</strong> ({SITE_CONFIG.legalName}) atua no aluguel e locação de caçambas estacionárias para retirada de entulho de obras residenciais, reformas comerciais e pequenas demolições, coordenando o atendimento com empresas parceiras locais e transparência total em cada orçamento.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Do contato inicial até a retirada final da caçamba, todas as informações de tamanho, prazo de permanência, valor, acesso do caminhão poliguindaste e normas de descarte são confirmadas com clareza pelo WhatsApp antes da contratação.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white rounded-xl border border-slate-200 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Identificação Legal
                    </div>
                    <div className="text-sm font-black text-[#10263D] mt-1">
                      {SITE_CONFIG.legalName}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">CNPJ: {SITE_CONFIG.cnpj}</div>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Atendimento Direto
                    </div>
                    <div className="text-sm font-black text-[#10263D] mt-1">
                      WhatsApp {ADS_WHATSAPP_DISPLAY}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      Orçamento sem compromisso para sua obra
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={GENERIC_WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-direct-whatsapp="true"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-sm px-6 py-3.5 rounded-xl shadow transition-transform active:scale-95 focus-visible-ring"
                  >
                    <WhatsAppIcon className="w-5 h-5 fill-white shrink-0" />
                    <span>Falar com a Empresa no WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                  <img
                    src="/assets/aistudio/P_tio_Industrial_com_Caminh_o_e_Ca_ambas_Amarelas-5_afb1a433.png"
                    alt="Pátio operacional da empresa com escritório, caminhão poliguindaste e caçambas amarelas"
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="w-full h-auto object-cover aspect-4/3"
                  />
                  <div className="p-4 bg-white border-t border-slate-200 text-xs sm:text-sm text-slate-600">
                    Pátio operacional com escritório administrativo, caminhão poliguindaste e caçambas estacionárias prontas para locação.
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-2xl font-black text-[#10263D]">
                    Fotos da Estrutura, Frota e Caçambas em Operação
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Registros reais do pátio, caminhões poliguindaste e caçambas estacionárias amarelas para retirada de entulho.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {COMPANY_GALLERY.map((photo, idx) => (
                  <figure
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                  >
                    <div className="aspect-4/3 overflow-hidden bg-slate-100 border-b border-slate-200">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        width={1024}
                        height={1024}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="p-4 space-y-1 flex-1">
                      <div className="text-sm font-black text-[#10263D]">{photo.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{photo.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAMADA FINAL PARA WHATSAPP */}
        <section className="py-14 sm:py-16 bg-[#10263D] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Solicite seu orçamento para alugar caçamba de entulho
            </h2>
            <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto">
              Converse diretamente pelo WhatsApp {ADS_WHATSAPP_DISPLAY}, informe o endereço da obra, o tamanho da caçamba e o prazo desejado para receber valores e disponibilidade.
            </p>
            <div className="pt-2">
              <a
                href={GENERIC_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-direct-whatsapp="true"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl transition-transform active:scale-95 focus-visible-ring"
              >
                <WhatsAppIcon className="w-6 h-6 fill-white shrink-0" />
                <span>Chamar no WhatsApp {ADS_WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ LEGAL INDEPENDENTE (SEM LINKS EXTERNOS PARA OUTRAS PÁGINAS) */}
      <footer className="bg-[#0B1B2C] text-slate-300 border-t-4 border-[#FFC52D] pt-12 pb-24 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-slate-800">
            <div className="space-y-3">
              <div className="bg-white px-3 py-1.5 rounded-lg inline-flex items-center border border-slate-200">
                <img
                  src={SITE_CONFIG.logo}
                  alt="Fortera Caçambas"
                  className="h-8 w-auto object-contain"
                  width={160}
                  height={39}
                />
              </div>
              <p className="text-sm font-semibold text-[#FFC52D]">{SITE_CONFIG.tagline}</p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                Atendimento comercial para aluguel e locação de caçambas estacionárias de entulho em obras, reformas e demolições. Operação coordenada por rede de parceiros e afiliados locais, com preços, disponibilidade e condições sempre informados e acordados previamente no orçamento via WhatsApp.
              </p>
            </div>

            <div className="bg-[#10263D] rounded-2xl border border-slate-800 p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm">
              <div className="text-white font-black uppercase tracking-wider text-xs mb-2">
                Identificação da Empresa e Canal Oficial
              </div>
              <p>
                <strong className="text-white">Razão Social:</strong> {SITE_CONFIG.legalName}
              </p>
              <p>
                <strong className="text-white">CNPJ:</strong> {SITE_CONFIG.cnpj}
              </p>
              <p>
                <strong className="text-white">E-mail administrativo:</strong> {SITE_CONFIG.email}
              </p>
              <div className="pt-2">
                <a
                  href={GENERIC_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-direct-whatsapp="true"
                  className="inline-flex items-center gap-2 text-[#25D366] hover:underline font-black text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>WhatsApp de Atendimento: {ADS_WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-400">
            <p>
              &copy; {currentYear} <strong>FORTERA CAÇAMBAS</strong> · {SITE_CONFIG.legalName} · CNPJ {SITE_CONFIG.cnpj}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowPrivacyModal(true)}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white underline cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Política de Privacidade e Termos</span>
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('fortera:cookie-settings'))}
                className="text-slate-300 hover:text-white underline cursor-pointer"
              >
                Preferências de Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DEDICADO EXCLUSIVAMENTE AO WHATSAPP 5511977888395 */}
      <div className="fixed bottom-4 right-4 z-50" data-contact-source="floating">
        <a
          href={GENERIC_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-direct-whatsapp="true"
          className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-black text-xs sm:text-sm px-4 py-3 rounded-xl shadow-2xl border-2 border-white flex items-center gap-2 transition-transform hover:scale-105 focus-visible-ring"
          aria-label="Alugar caçamba pelo WhatsApp"
        >
          <WhatsAppIcon className="w-5 h-5 fill-white shrink-0" />
          <span>Alugar no WhatsApp</span>
        </a>
      </div>

      {/* MODAL INTERNO DE PRIVACIDADE E TRANSPARÊNCIA (SEM SAIR DA PÁGINA) */}
      {showPrivacyModal && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <div className="bg-white text-[#10263D] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 id="privacy-modal-title" className="text-xl font-black text-[#10263D]">
                  Política de Privacidade, LGPD e Transparência Comercial
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  {SITE_CONFIG.legalName} · CNPJ {SITE_CONFIG.cnpj}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#10263D] cursor-pointer"
                aria-label="Fechar política de privacidade"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>1. Atendimento e Dados Pessoais:</strong> Esta página não coleta CPF, documentos, senhas ou dados bancários. As informações compartilhadas voluntariamente por você ao iniciar atendimento pelo WhatsApp ({ADS_WHATSAPP_DISPLAY}) — como endereço de entrega, tipo de entulho, tamanho de caçamba e prazo — são utilizadas exclusivamente para elaborar o orçamento e coordenar a locação solicitada.
              </p>
              <p>
                <strong>2. Modelo de Operação e Preços:</strong> A Fortera Caçambas atua como central de atendimento comercial em parceria com empresas transportadoras locais. Valores, disponibilidade na data pretendida, prazos de entrega e retirada, aceitação de resíduos específicos e eventuais exigências municipais de estacionamento são sempre informados e confirmados antes da conclusão do pedido.
              </p>
              <p>
                <strong>3. Medição e Cookies:</strong> Utilizamos métricas agregadas de navegação e cliques de contato no WhatsApp para aprimorar o atendimento, sem envio do conteúdo das conversas ou endereço da obra. Você pode ajustar suas preferências a qualquer momento pelo botão “Preferências de Cookies”.
              </p>
              <p>
                <strong>4. Controlador e Direitos do Titular (LGPD):</strong> {SITE_CONFIG.legalName}, CNPJ {SITE_CONFIG.cnpj}, e-mail {SITE_CONFIG.email}. Você pode solicitar confirmação, correção ou exclusão de dados comerciais enviados pelo atendimento.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-bold text-[#10263D] hover:bg-slate-50 cursor-pointer"
              >
                Fechar
              </button>
              <a
                href={GENERIC_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-direct-whatsapp="true"
                className="px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] text-white text-sm font-black inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
