import React, { useState, useEffect } from 'react';
import { CatalogPage } from './pages/CatalogPage';
import { TemplateDeaJuna } from './templates/dea-juna';
import { TemplateParthaStar } from './templates/partha-star';
import { TemplateVogueEditorial } from './templates/vogue-editorial';
import { TemplatePearlLuxury } from './templates/pearl-luxury';
import { TemplateEmeraldGarden } from './templates/emerald-garden';
import { TemplateJavaneseRoyal } from './templates/javanese-royal';
import { TemplateCelestialMidnight } from './templates/celestial-midnight';
import { TemplateTuscanTerracotta } from './templates/tuscan-terracotta';
import { TemplateSakuraKyoto } from './templates/sakura-kyoto';
import { TemplateBatakUlos } from './templates/batak-ulos';
import { TemplateChineseImperial } from './templates/chinese-imperial';
import { weddingAudio } from './utils/audio';

type ProView =
  | 'catalog'
  | 'dea-juna'
  | 'partha-star'
  | 'vogue'
  | 'pearl'
  | 'emerald'
  | 'javanese'
  | 'celestial'
  | 'tuscan'
  | 'sakura'
  | 'batak'
  | 'chinese';

function resolveTemplateView(raw: string | null): ProView {
  const key = (raw || '').toLowerCase();
  if (['chinese', 'chinese-imperial', 'chinoiserie', 'shuangxi', 'teapai', 'pro-11', '11'].includes(key)) {
    return 'chinese';
  }
  if (['batak', 'batak-ulos', 'ulos', 'toba', 'horas', 'pro-10', '10'].includes(key)) {
    return 'batak';
  }
  if (['sakura', 'sakura-kyoto', 'kyoto', 'oriental', 'pro-9', '9'].includes(key)) {
    return 'sakura';
  }
  if (['tuscan', 'tuscan-terracotta', 'terracotta', 'villa', 'pro-8', '8'].includes(key)) {
    return 'tuscan';
  }
  if (['celestial', 'celestial-midnight', 'sapphire', 'midnight', 'pro-7', '7'].includes(key)) {
    return 'celestial';
  }
  if (['javanese', 'javanese-royal', 'kraton', 'nusantara', 'pro-6', '6'].includes(key)) {
    return 'javanese';
  }
  if (['emerald', 'emerald-garden', 'glasshouse', 'pro-5', '5'].includes(key)) {
    return 'emerald';
  }
  if (['pearl', 'pearl-luxury', 'alabaster', 'quiet-luxury', 'pro-4', '4'].includes(key)) {
    return 'pearl';
  }
  if (['vogue', 'vogue-editorial', 'editorial', 'pro-3', '3'].includes(key)) {
    return 'vogue';
  }
  if (['partha-star', 'balinese', 'bali', 'pro-2', '2'].includes(key)) {
    return 'partha-star';
  }
  if (['dea-juna', 'crimson', 'pro-1', '1', 'hito', 'felicya'].includes(key)) {
    return 'dea-juna';
  }
  return 'catalog';
}

export default function App() {
  const [currentView, setCurrentView] = useState<ProView>('catalog');

  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      const templateParam = params.get('template') || params.get('t');
      const isCatalog = params.has('catalog') || templateParam === 'catalog';
      setCurrentView(isCatalog || !templateParam ? 'catalog' : resolveTemplateView(templateParam));
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  useEffect(() => {
    weddingAudio.stop();
    if (currentView === 'catalog') {
      document.body.style.overflow = 'unset';
    }
  }, [currentView]);

  const handleSelectTemplate = (templateId: string, customGuestName?: string) => {
    weddingAudio.stop();
    const params = new URLSearchParams(window.location.search);
    params.delete('catalog');
    params.set('t', templateId);
    if (customGuestName) {
      params.set('to', customGuestName);
    }
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    setCurrentView(resolveTemplateView(templateId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    weddingAudio.stop();
    document.body.style.overflow = 'unset';
    const params = new URLSearchParams(window.location.search);
    params.delete('t');
    params.delete('template');
    params.set('catalog', 'pro');
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    setCurrentView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {currentView === 'catalog' && <CatalogPage onSelectTemplate={handleSelectTemplate} />}
      {currentView === 'dea-juna' && <TemplateDeaJuna onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'partha-star' && <TemplateParthaStar onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'vogue' && <TemplateVogueEditorial onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'pearl' && <TemplatePearlLuxury onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'emerald' && <TemplateEmeraldGarden onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'javanese' && <TemplateJavaneseRoyal onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'celestial' && <TemplateCelestialMidnight onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'tuscan' && <TemplateTuscanTerracotta onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'sakura' && <TemplateSakuraKyoto onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'batak' && <TemplateBatakUlos onBackToCatalog={handleBackToCatalog} />}
      {currentView === 'chinese' && <TemplateChineseImperial onBackToCatalog={handleBackToCatalog} />}
    </div>
  );
}
