import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer, type LegalModalType } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CalculatorsView } from './components/CalculatorsView';
import { AngelNumbersView } from './components/AngelNumbersView';
import { DreamDictionaryView } from './components/DreamDictionaryView';
import { WorkbookPage } from './components/WorkbookPage';
import { AboutView } from './components/AboutView';
import { WorkbookLeadsView } from './components/WorkbookLeadsView';
import { NotFoundView } from './components/NotFoundView';
import { LegalModal } from './components/LegalModal';
import { ExitIntentModal } from './components/ExitIntentModal';
import { ConsentBanner } from './components/ConsentBanner';
import { trackPageView } from './lib/analytics';

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const timer = window.setTimeout(() => {
      trackPageView(pathname, document.title);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [legalModal, setLegalModal] = useState<LegalModalType | null>(null);
  const [consentOpen, setConsentOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const openPrivacy = useCallback(() => setLegalModal('privacy'), []);
  const openAffiliate = useCallback(() => setLegalModal('affiliate'), []);
  const openConsent = useCallback(() => setConsentOpen(true), []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2A2F3D]">
      <RouteEffects />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomeView onNotify={showToast} onOpenPrivacy={openPrivacy} />} />
          <Route path="/calculators" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/calculators/" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/calculators/:slug" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/calculators/:slug/" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/angel-numbers" element={<AngelNumbersView onNotify={showToast} />} />
          <Route path="/angel-numbers/" element={<AngelNumbersView onNotify={showToast} />} />
          <Route path="/angel-numbers/:slug" element={<AngelNumbersView onNotify={showToast} />} />
          <Route path="/angel-numbers/:slug/" element={<AngelNumbersView onNotify={showToast} />} />
          <Route path="/dream-dictionary" element={<DreamDictionaryView onNotify={showToast} />} />
          <Route path="/dream-dictionary/" element={<DreamDictionaryView onNotify={showToast} />} />
          <Route path="/dream-dictionary/:slug" element={<DreamDictionaryView onNotify={showToast} />} />
          <Route path="/dream-dictionary/:slug/" element={<DreamDictionaryView onNotify={showToast} />} />
          <Route path="/free-2027-workbook" element={<WorkbookPage onNotify={showToast} onOpenPrivacy={openPrivacy} />} />
          <Route path="/free-2027-workbook/" element={<WorkbookPage onNotify={showToast} onOpenPrivacy={openPrivacy} />} />
          <Route path="/workbook-leads" element={<WorkbookLeadsView />} />
          <Route path="/workbook-leads/" element={<WorkbookLeadsView />} />
          <Route
            path="/about"
            element={
              <AboutView
                onNotify={showToast}
                onOpenAffiliate={openAffiliate}
                onOpenPrivacy={openPrivacy}
                onOpenConsent={openConsent}
              />
            }
          />
          <Route
            path="/about/"
            element={
              <AboutView
                onNotify={showToast}
                onOpenAffiliate={openAffiliate}
                onOpenPrivacy={openPrivacy}
                onOpenConsent={openConsent}
              />
            }
          />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </main>

      <Footer onOpenLegal={setLegalModal} onOpenConsent={openConsent} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      <ExitIntentModal onOpenPrivacy={openPrivacy} />
      <ConsentBanner
        forceOpen={consentOpen}
        onCloseForceOpen={() => setConsentOpen(false)}
        onOpenPrivacy={openPrivacy}
        onOpenAffiliate={openAffiliate}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 right-5 z-50 px-4 py-2.5 bg-[#161B2E] text-[#FAF7F2] border border-[#D4B26A]/50 text-xs font-medium rounded-sm shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBasename = base === '/' ? undefined : base.replace(/\/+$/, '');

  return (
    <BrowserRouter basename={normalizedBasename}>
      <AppShell />
    </BrowserRouter>
  );
}
