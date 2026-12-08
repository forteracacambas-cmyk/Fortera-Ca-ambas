import { NationalQuoteGuide } from './NationalQuoteGuide';
import { FernandoNoronhaPage } from './pages/FernandoNoronhaPage';
import { EnhancedCityPage } from './pages/EnhancedCityPage';
import { DistritoFederalPage } from './pages/DistritoFederalPage';
import { RioGrandeSulCityPage } from './pages/RioGrandeSulCityPage';
import { SantaCatarinaCityPage } from './pages/SantaCatarinaCityPage';
import { ParanaCityPage } from './pages/ParanaCityPage';
import { RioCityPage } from './pages/RioCityPage';
import { CampinasAreaPage } from './pages/CampinasAreaPage';
import { CAMPINAS_AREA_PATH_INDEX } from './data/campinasAreas';
import { CapitalAreaPage } from './pages/CapitalAreaPage';
import { CAPITAL_AREAS, capitalAreaPath } from './data/saoPauloAreas';
import { LocalSeoPage } from './pages/LocalSeoPage';
import { LOCAL_SEO_PAGES } from './data/campinasLocalPages';
import { ContactRouting } from './components/ContactRouting';
import { ContactPcPage } from './pages/ContactPcPage';
import { AlugarAdsPage } from './pages/AlugarAdsPage';
import { AnalyticsConsent } from './components/AnalyticsConsent';
import { RentalLandingPage } from './pages/RentalLandingPage';
import { RENTAL_LANDINGS } from './data/rentalLandingPages';
import { SaoMateusPage, SAO_MATEUS_PATH } from './pages/SaoMateusPage';
import { NationalLocationPage } from './pages/NationalLocationPage';
import { MinasCityPage } from './pages/MinasCityPage';
import { SaoPauloCityPage } from './pages/SaoPauloCityPage';
import { BahiaCityPage } from './pages/BahiaCityPage';
import { BahiaNeighborhoodPage } from './pages/BahiaNeighborhoodPage';
import { BAHIA_NEIGHBORHOOD_PAGES, bahiaNeighborhoodPath } from './data/bahiaNeighborhoods';
import { CITIES_DATA } from './data/citiesData';
import { RentalTerms } from './components/RentalTerms';
import { RegionDetailPage } from './pages/RegionDetailPage';
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AtendimentoPage } from './pages/AtendimentoPage';
import { TamanhosPage } from './pages/TamanhosPage';
import { PrecoPage } from './pages/PrecoPage';
import { ComoFuncionaPage } from './pages/ComoFuncionaPage';
import { SobrePage } from './pages/SobrePage';
import { OrcamentoPage } from './pages/OrcamentoPage';
import { PrivacidadePage } from './pages/PrivacidadePage';
import { GuiasHubPage } from './pages/GuiasHubPage';
import { GuiaDetailPage } from './pages/GuiaDetailPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CityDetailPage } from './pages/CityDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { MobileBottomBar } from './components/MobileBottomBar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

interface AppProps {
  initialUrl?: string;
}

export default function App({ initialUrl }: AppProps) {
  // Inicialização de rota (compatível com SSR e Browser)
  const [currentUrl, setCurrentUrl] = useState<string>(() => {
    if (initialUrl) return initialUrl;
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search;
    }
    return '/';
  });

  // Interceptador de navegação SPA para links internos
  useEffect(() => {
    const handlePopState = () => {
      setCurrentUrl(window.location.pathname + window.location.search);
    };

    const handleClick = (e: MouseEvent) => {
      // Ignora teclas modificadoras
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href) return;

      // Ignora links externos, mailto, tel, âncoras na mesma página (#)
      if (
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#') ||
        target.getAttribute('target') === '_blank' ||
        target.hasAttribute('download')
      ) {
        return;
      }

      // Link interno
      e.preventDefault();
      window.history.pushState(null, '', href);
      setCurrentUrl(href);
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  // Extrai pathname e search params
  const [pathname, search] = currentUrl.split('?');
  const searchParams = new URLSearchParams(search || '');

  // Normaliza o pathname com barra final (exceto raiz)
  const normalizedPath = pathname === '/' ? '/' : (pathname.endsWith('/') ? pathname : `${pathname}/`);

  // Roteador de Páginas
  const renderPage = () => {
    const campinasArea = CAMPINAS_AREA_PATH_INDEX.get(normalizedPath);
    if (campinasArea) return <CampinasAreaPage key={campinasArea.slug} area={campinasArea}/>;
    const bahiaArea = BAHIA_NEIGHBORHOOD_PAGES.find(area => bahiaNeighborhoodPath(area) === normalizedPath);
    if (bahiaArea) return <BahiaNeighborhoodPage key={normalizedPath} area={bahiaArea}/>;
    const capitalArea = CAPITAL_AREAS.find(area => capitalAreaPath(area.slug) === normalizedPath);
    if (capitalArea) return <CapitalAreaPage key={capitalArea.slug} area={capitalArea}/>;
    const rentalLanding = RENTAL_LANDINGS.find(page => page.path === normalizedPath);
    if (rentalLanding) return <RentalLandingPage page={rentalLanding}/>;
    if (normalizedPath === SAO_MATEUS_PATH) return <SaoMateusPage />;
    if (normalizedPath === '/') {
      return <HomePage />;
    }

    if (normalizedPath === '/atendimento/') {
      return <AtendimentoPage />;
    }

    if (normalizedPath === '/tamanhos-de-cacamba/') {
      return <TamanhosPage />;
    }

    if (normalizedPath === '/preco-aluguel-cacamba/') {
      return <PrecoPage />;
    }

    if (normalizedPath === '/como-funciona/') {
      return <ComoFuncionaPage />;
    }

    if (normalizedPath === '/sobre/') {
      return <SobrePage />;
    }

    if (normalizedPath === '/orcamento/') {
      const ufParam = searchParams.get('uf') || undefined;
      const cityParam = searchParams.get('cidade') || undefined;
      const sizeParam = searchParams.get('tamanho') || undefined;
      const periodParam = searchParams.get('prazo') || undefined;
      return (
        <OrcamentoPage 
          initialUf={ufParam} 
          initialCity={cityParam} 
          initialSize={sizeParam} 
          initialPeriod={periodParam}
        />
      );
    }

    if (normalizedPath === '/privacidade/') {
      return <PrivacidadePage />;
    }

    if (normalizedPath === '/servicos/') {
      return <ServicesHubPage />;
    }

    // Rotas de Serviços: /servicos/:slug/
    const serviceMatch = normalizedPath.match(/^\/servicos\/([a-z0-9-]+)\/$/);
    if (serviceMatch) {
      const serviceSlug = serviceMatch[1];
      return <ServiceDetailPage slug={serviceSlug} />;
    }

    if (normalizedPath === '/guias/') {
      return <GuiasHubPage />;
    }

    // Rotas de Guias: /guias/:slug/
    const guideMatch = normalizedPath.match(/^\/guias\/([a-z0-9-]+)\/$/);
    if (guideMatch) {
      const guideSlug = guideMatch[1];
      return <GuiaDetailPage slug={guideSlug} />;
    }

    const regionMatch = normalizedPath.match(/^\/regioes\/([a-z0-9-]+)\/$/);
    if (regionMatch) return <RegionDetailPage key={regionMatch[1]} slug={regionMatch[1]} />;

    const stateMatch = normalizedPath.match(/^\/aluguel-de-cacamba\/([a-z]{2})\/$/);
    if (stateMatch) return <NationalLocationPage key={stateMatch[1]} uf={stateMatch[1]}/>;
    // Rotas de Cidades: /aluguel-de-cacamba/:uf/:cidade/
    const cityMatch = normalizedPath.match(/^\/aluguel-de-cacamba\/([a-z]{2})\/([a-z0-9-]+)\/$/);
    if (cityMatch) {
      const uf = cityMatch[1].toUpperCase();
      const citySlug = cityMatch[2].toLowerCase();
      if (uf === 'PE' && citySlug === 'fernando-de-noronha') return <FernandoNoronhaPage/>;
      if (uf === 'DF') return <DistritoFederalPage/>;
      if (uf === 'ES'||uf === 'GO'||uf === 'MT'||uf === 'MS'||uf === 'AL'||uf === 'CE'||uf === 'MA'||uf === 'PB'||uf === 'PE'||uf === 'PI'||uf === 'RN'||uf === 'SE'||uf === 'AC'||uf === 'AP'||uf === 'AM'||uf === 'PA'||uf === 'RO'||uf === 'RR'||uf === 'TO') return <EnhancedCityPage key={uf+citySlug} uf={uf} slug={citySlug}/>;
      if (uf === 'RS') return <RioGrandeSulCityPage key={citySlug} slug={citySlug}/>;
      if (uf === 'SC') return <SantaCatarinaCityPage key={citySlug} slug={citySlug}/>;
      if (uf === 'PR') return <ParanaCityPage key={citySlug} slug={citySlug}/>;
      if (uf === 'RJ') return <RioCityPage key={citySlug} slug={citySlug}/>;
      if (uf === 'BA') return <BahiaCityPage key={citySlug} slug={citySlug}/>;
      if (uf === 'MG') return <MinasCityPage key={citySlug} slug={citySlug}/>;
      if (uf === 'SP' && LOCAL_SEO_PAGES.some(city => city.slug === citySlug)) return <LocalSeoPage key={citySlug} slug={citySlug}/>;
      if (uf === 'SP') return <SaoPauloCityPage key={citySlug} slug={citySlug}/>;
      if (!CITIES_DATA.some(c=>c.uf===uf && c.slug===citySlug)) return <NationalLocationPage key={uf+citySlug} uf={uf} slug={citySlug}/>;
      return <CityDetailPage key={uf + citySlug} uf={uf} citySlug={citySlug} />;
    }

    // 404
    return <NotFoundPage />;
  };

  if (normalizedPath === '/contatopc/') return <><ContactPcPage/><ContactRouting currentUrl={currentUrl}/><AnalyticsConsent currentUrl={currentUrl}/></>;
  if (normalizedPath === '/alugar/') return <><AlugarAdsPage/><ContactRouting currentUrl={currentUrl}/><AnalyticsConsent currentUrl={currentUrl}/></>;

  return (
    <div className="flex flex-col min-h-screen text-[#10263D] bg-white pb-14 md:pb-0">
      {/* Acessibilidade: Pular para Conteúdo Principal */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:p-3 focus:bg-[#FFC52D] focus:text-[#10263D] focus:font-bold focus:rounded-md"
      >
        Pular para o conteúdo principal
      </a>

      <Header currentPath={normalizedPath} />

      <main id="main-content" className="flex-1">
        {renderPage()}
        <NationalQuoteGuide path={normalizedPath} />
      </main>

      <RentalTerms />
      <Footer />

      {/* Botão Flutuante de WhatsApp Oficial */}
      <FloatingWhatsApp />

      {/* Barra de Ações Rápidas Mobile */}
      <MobileBottomBar currentPath={normalizedPath} />
      <ContactRouting currentUrl={currentUrl}/><AnalyticsConsent currentUrl={currentUrl} />
    </div>
  );
}
