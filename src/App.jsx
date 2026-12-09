import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from './animations/gsap';
import { useLanguage } from './context/LanguageContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import { smoothScrollTo } from './utils/smoothScroll';

function ScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) smoothScrollTo(0, { immediate: true });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => window.clearTimeout(id);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { language } = useLanguage();

  // Text length changes with the language: recompute pinned/scrubbed scroll positions.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(id);
  }, [language]);

  useEffect(() => {
    if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollReset />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:serviceKey" element={<ServiceDetailPage />} />
          <Route path="/confidentialite" element={<LegalPage kind="privacy" />} />
          <Route path="/cgu" element={<LegalPage kind="terms" />} />
          <Route path="/suppression-compte" element={<LegalPage kind="deletion" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </MotionConfig>
  );
}
