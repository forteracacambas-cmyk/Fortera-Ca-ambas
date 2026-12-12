import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'fortera-analytics-consent';
const MEASUREMENT_ID = 'G-Y0X2NE1EX6';
const ADS_CLICK_PARAMETERS = ['gclid', 'gbraid', 'wbraid'];
type Choice = 'accepted' | 'rejected';
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ContactSource = 'header' | 'footer' | 'floating' | 'mobile' | 'content' | 'quote_form';
export function trackContactIntent(event: 'whatsapp_click' | 'quote_request' | 'contactpc_click' | 'contact_phone_click' | 'contact_number_copy', source: ContactSource = 'content', selections?: { dumpster_size: string; rental_period: string }) {
  if (typeof window === 'undefined' || ['localhost', '127.0.0.1'].includes(window.location.hostname)) return;
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'accepted') {
      // Do not include CEP, address, message contents or destination query strings.
      const safeSelections = selections ? {
        dumpster_size: ['3 m³', '4 m³', '5 m³', '7 m³', '10 m³', 'Preciso de ajuda para escolher'].includes(selections.dumpster_size) ? selections.dumpster_size : 'nao_informado',
        rental_period: ['1-dia', '2-dias', '3-dias', '7-dias', '15-dias', '1-mes', '2-meses', '3-meses', 'outro'].includes(selections.rental_period) ? selections.rental_period : 'outro',
      } : {};
      window.gtag?.('event', event, { contact_method: event === 'contactpc_click' ? 'desktop_contact' : event === 'contact_phone_click' ? 'phone' : event === 'contact_number_copy' ? 'copy_number' : 'whatsapp', contact_source: source, page_path: window.location.pathname, ...safeSelections, transport_type: 'beacon' });
    }
  } catch { /* Tracking must never interrupt an enquiry. */ }
}

export function AnalyticsConsent({ currentUrl }: { currentUrl: string }) {
  const [choice, setChoice] = useState<Choice>('accepted');
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'rejected') setChoice('rejected');
      else {
        // Preserve the existing AI Studio configuration and its opt-out.
        if (saved !== 'accepted') localStorage.setItem(STORAGE_KEY, 'accepted');
        setChoice('accepted');
      }
    } catch { setChoice('accepted'); }
    setReady(true);
    const reopen = () => setShow(true);
    window.addEventListener('fortera:cookie-settings', reopen);
    return () => window.removeEventListener('fortera:cookie-settings', reopen);
  }, []);

  useEffect(() => {
    if (!ready || ['localhost', '127.0.0.1'].includes(window.location.hostname)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer!.push(arguments);
    };
    if (choice !== 'accepted') {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      return;
    }
    if (!document.documentElement.dataset.forteraTagConfigured) {
      document.documentElement.dataset.forteraTagConfigured = 'true';
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
      window.gtag('config', MEASUREMENT_ID, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });

      // The Ads container does not load the GA4 destination.
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
      document.head.appendChild(script);
    }
    const pageLocation = new URL(window.location.pathname, window.location.origin);
    const landingParameters = new URLSearchParams(window.location.search);
    // Retain Google Ads attribution while excluding quote fields and other query parameters.
    for (const parameter of ADS_CLICK_PARAMETERS) {
      const clickId = landingParameters.get(parameter);
      if (clickId && /^[A-Za-z0-9_-]{1,512}$/.test(clickId)) {
        pageLocation.searchParams.set(parameter, clickId);
      }
    }
    window.gtag('event', 'page_view', { send_to: MEASUREMENT_ID, page_location: pageLocation.href, page_title: document.title });
  }, [choice, ready, currentUrl]);

  const save = (value: Choice) => {
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* Session choice still works. */ }
    if (value === 'rejected') {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      document.cookie.split(';').forEach(cookie => {
        const name = cookie.trim().split('=')[0];
        if (!name.startsWith('_ga')) return;
        for (const domain of ['', '; domain=' + window.location.hostname, '; domain=.forteracacambas.com']) {
          document.cookie = name + '=; Max-Age=0; path=/' + domain;
        }
      });
    } else window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    setChoice(value);
    setShow(false);
  };

  if (!show) return null;
  return <aside aria-label="Preferências de cookies" className="fixed z-[70] bottom-16 md:bottom-5 left-3 right-3 md:right-auto md:max-w-lg bg-white border border-slate-200 shadow-2xl rounded-2xl p-5 text-[#10263D]">
    <p className="font-black">Podemos melhorar sua experiência?</p>
    <p className="text-sm text-slate-600 mt-2">Com sua permissão, usamos o Google Analytics para entender visitas e cliques no WhatsApp. Você pode solicitar orçamento sem aceitar.</p>
    <a href="/privacidade/" className="text-sm underline inline-block mt-2">Política de privacidade</a>
    <div className="flex gap-3 mt-4">
      <button onClick={() => save('rejected')} className="flex-1 border border-slate-300 rounded-lg py-2 font-bold">Recusar</button>
      <button onClick={() => save('accepted')} className="flex-1 bg-[#10263D] text-white rounded-lg py-2 font-bold">Aceitar estatísticas</button>
    </div>
  </aside>;
}
