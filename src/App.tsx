import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer, type LegalModalType } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CalculatorsView } from './components/CalculatorsView';
import { AngelNumbersView } from './components/AngelNumbersView';
import { DreamDictionaryView } from './components/DreamDictionaryView';
import { WorkbookPage } from './components/WorkbookPage';
import { VideosView } from './components/VideosView';
import { AboutView } from './components/AboutView';
import { WorkbookLeadsView } from './components/WorkbookLeadsView';
import { NotFoundView } from './components/NotFoundView';
import { LegalModal } from './components/LegalModal';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [legalModal, setLegalModal] = useState<LegalModalType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2A2F3D]">
      <ScrollToTop />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/calculators" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/calculators/" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/calculators/:slug" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/calculators/:slug/" element={<CalculatorsView onNotify={showToast} />} />
          <Route path="/angel-numbers" element={<AngelNumbersView />} />
          <Route path="/angel-numbers/" element={<AngelNumbersView />} />
          <Route path="/angel-numbers/:slug" element={<AngelNumbersView />} />
          <Route path="/angel-numbers/:slug/" element={<AngelNumbersView />} />
          <Route path="/dream-dictionary" element={<DreamDictionaryView />} />
          <Route path="/dream-dictionary/" element={<DreamDictionaryView />} />
          <Route path="/dream-dictionary/:slug" element={<DreamDictionaryView />} />
          <Route path="/dream-dictionary/:slug/" element={<DreamDictionaryView />} />
          <Route path="/free-2027-workbook" element={<WorkbookPage />} />
          <Route path="/free-2027-workbook/" element={<WorkbookPage />} />
          <Route path="/workbook-leads" element={<WorkbookLeadsView />} />
          <Route path="/workbook-leads/" element={<WorkbookLeadsView />} />
          <Route path="/videos" element={<VideosView />} />
          <Route path="/videos/" element={<VideosView />} />
          <Route path="/about" element={<AboutView />} />
          <Route path="/about/" element={<AboutView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </main>

      <Footer onOpenLegal={setLegalModal} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-[#161B2E] text-[#FAF7F2] border border-[#D4B26A]/50 text-xs font-medium rounded-sm shadow-lg"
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
