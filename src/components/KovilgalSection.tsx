import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  Flame,
  Landmark,
  MapPin,
  Mountain,
  Sparkles,
  Sun,
  Wind,
  X,
} from 'lucide-react';
import {
  AarupadaiVeeduTemple,
  Language,
  PanchaBhoothaElementKey,
  PanchaBhoothaTemple,
} from '../types';
import { PANCHA_BHOOTHA_TEMPLES } from '../data/panchaBhoothaData';
import { AARUPADAI_VEEDU_TEMPLES } from '../data/aarupadaiVeeduData';
import { TempleCard } from './TempleCard';

interface KovilgalSectionProps {
  language: Language;
}

type ActiveSelection =
  | { category: 'pancha'; temple: PanchaBhoothaTemple }
  | { category: 'aarupadai'; temple: AarupadaiVeeduTemple };

type CategoryFilter = 'all' | 'pancha' | 'aarupadai';

const ELEMENT_ICON: Record<
  PanchaBhoothaElementKey,
  React.ComponentType<{ className?: string }>
> = {
  fire: Flame,
  earth: Mountain,
  air: Wind,
  water: Droplets,
  space: Sparkles,
};

export const KovilgalSection: React.FC<KovilgalSectionProps> = ({ language }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selected, setSelected] = useState<ActiveSelection | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const navigateTemple = (direction: 'prev' | 'next') => {
    if (!selected) return;
    if (selected.category === 'pancha') {
      const idx = PANCHA_BHOOTHA_TEMPLES.findIndex((t) => t.id === selected.temple.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PANCHA_BHOOTHA_TEMPLES.length
          : (idx - 1 + PANCHA_BHOOTHA_TEMPLES.length) % PANCHA_BHOOTHA_TEMPLES.length;
      setSelected({ category: 'pancha', temple: PANCHA_BHOOTHA_TEMPLES[nextIdx] });
    } else {
      const idx = AARUPADAI_VEEDU_TEMPLES.findIndex((t) => t.id === selected.temple.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % AARUPADAI_VEEDU_TEMPLES.length
          : (idx - 1 + AARUPADAI_VEEDU_TEMPLES.length) % AARUPADAI_VEEDU_TEMPLES.length;
      setSelected({ category: 'aarupadai', temple: AARUPADAI_VEEDU_TEMPLES[nextIdx] });
    }
  };

  const showPancha = activeFilter === 'all' || activeFilter === 'pancha';
  const showAarupadai = activeFilter === 'all' || activeFilter === 'aarupadai';

  return (
    <section id="kovilgal" className="py-16 sm:py-20 bg-[#F4E4DC] border-b border-[#D9A18B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Kovilgal Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7A2E1E] font-tamil">
            {language === 'ta'
              ? 'தமிழ் ஆன்மீகத் திருத்தல வழிகாட்டி'
              : 'Sacred South Indian Temple Directory'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta' ? 'கோவில்கள்' : 'கோவில்கள் · Kovilgal'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans leading-relaxed">
            {language === 'ta'
              ? 'பஞ்சபூத ஸ்தலங்கள் மற்றும் ஆறுபடை வீடு ஆகிய இரு புனிதப் பிரிவுகளின் கீழ் தென்னிந்தியத் திருக்கோவில்களின் ஆன்மீகச் சிறப்பைத் தரிசித்து அறிந்திடுங்கள்.'
              : 'Explore revered South Indian temples thoughtfully organized under two timeless sacred traditions: Pancha Bhootha Thalangal and Aarupadai Veedu.'}
          </p>
        </div>

        {/* Clean Category Switcher Bar */}
        <div
          role="tablist"
          aria-label={language === 'ta' ? 'கோவில் பிரிவுகள்' : 'Temple Categories'}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-14 pb-4 border-b border-[#D9A18B]"
        >
          {[
            {
              key: 'all' as const,
              labelTa: 'அனைத்து திருத்தலங்கள் (11)',
              labelEn: 'All Temples (11)',
            },
            {
              key: 'pancha' as const,
              labelTa: 'பஞ்சபூத ஸ்தலங்கள் (5)',
              labelEn: 'Pancha Bhootha Thalangal (5)',
            },
            {
              key: 'aarupadai' as const,
              labelTa: 'ஆறுபடை வீடு (6)',
              labelEn: 'Aarupadai Veedu (6)',
            },
          ].map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.key)}
                className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold font-tamil transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#7A2E1E] text-[#FFF8F2] border-[#7A2E1E] shadow-xs'
                    : 'bg-[#FFFFFF] text-[#3B1F14] border-[#D9A18B] hover:bg-[#FF7A59] hover:text-[#FFF8F2] hover:border-[#FF7A59]'
                }`}
              >
                {language === 'ta' ? tab.labelTa : tab.labelEn}
              </button>
            );
          })}
        </div>

        {/* CATEGORY 1: பஞ்சபூத ஸ்தலங்கள் (Pancha Bhootha Thalangal) */}
        {showPancha && (
          <div id="kovilgal-pancha-bhootha" className="scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#D9A18B]">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#7A2E1E] font-tamil">
                  {language === 'ta' ? 'பிரிவு 01 · ஐம்பூத தத்துவங்கள்' : 'Category 01 · Five Cosmic Elements'}
                </p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#3B1F14]">
                  {language === 'ta'
                    ? 'பஞ்சபூத ஸ்தலங்கள்'
                    : 'பஞ்சபூத ஸ்தலங்கள் · Pancha Bhootha Thalangal'}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B3A24] font-sans max-w-2xl">
                  {language === 'ta'
                    ? 'நெருப்பு, நிலம், காற்று, நீர் மற்றும் ஆகாயம் ஆகிய ஐந்து தத்துவங்களை உணர்த்தும் புனிதத் திருக்கோவில்கள்.'
                    : 'Five sacred sanctuaries honoring Fire, Earth, Air, Water, and Space.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B3A24] font-tamil">
                {PANCHA_BHOOTHA_TEMPLES.map((temple, index) => (
                  <React.Fragment key={temple.id}>
                    <button
                      type="button"
                      onClick={() => setSelected({ category: 'pancha', temple })}
                      className="hover:text-[#FF7A59] transition-colors cursor-pointer font-medium"
                    >
                      <span className="text-[#7A2E1E] font-semibold tabular-nums mr-1">
                        0{temple.order}.
                      </span>
                      {language === 'ta' ? temple.elementTa : temple.elementEn}
                    </button>
                    {index < PANCHA_BHOOTHA_TEMPLES.length - 1 && (
                      <span className="text-[#A67B5B]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* 5-Card Layout: 3 top + 2 centered bottom on desktop, 2 on tablet, 1 on mobile */}
            <div
              data-testid="pancha-bhootha-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-8"
            >
              {PANCHA_BHOOTHA_TEMPLES.map((temple, index) => {
                const ElementIcon = ELEMENT_ICON[temple.elementKey];
                const desktopSpanClass =
                  index === 3
                    ? 'lg:col-span-2 lg:col-start-2'
                    : index === 4
                    ? 'lg:col-span-2 lg:col-start-4 md:col-span-2 md:max-w-md md:mx-auto lg:max-w-none lg:mx-0 w-full'
                    : 'lg:col-span-2';

                return (
                  <TempleCard
                    key={temple.id}
                    testId={`pancha-temple-card-${temple.elementKey}`}
                    className={desktopSpanClass}
                    language={language}
                    order={temple.order}
                    nameTa={temple.nameTa}
                    nameEn={temple.nameEn}
                    locationTa={temple.locationTa}
                    locationEn={temple.locationEn}
                    shortIntroTa={temple.shortIntroTa}
                    shortIntroEn={temple.shortIntroEn}
                    image={temple.image}
                    overlayLeft={temple.elementTa}
                    overlayRight={temple.elementEn}
                    eyebrowText={`0${temple.order}. ${temple.elementTa} · ${temple.elementEn}`}
                    OverlayIcon={ElementIcon}
                    cropWhiteEdge={temple.cropWhiteEdge}
                    onSelect={() => setSelected({ category: 'pancha', temple })}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Decorative Divider between Categories */}
        {showPancha && showAarupadai && (
          <div className="my-14 sm:my-16 flex items-center justify-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D9A18B] to-[#D9A18B]" />
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#7A2E1E] font-tamil tracking-wider">
              <Landmark className="w-4 h-4 text-[#FF7A59]" />
              <span>{language === 'ta' ? 'முருகப்பெருமான் திருத்தலங்கள்' : 'Sacred Murugan Abodes'}</span>
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D9A18B] to-[#D9A18B]" />
          </div>
        )}

        {/* CATEGORY 2: ஆறுபடை வீடு (Aarupadai Veedu) */}
        {showAarupadai && (
          <div id="kovilgal-aarupadai-veedu" className="scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#D9A18B]">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#7A2E1E] font-tamil">
                  {language === 'ta'
                    ? 'பிரிவு 02 · அறுபடை முருகன் திருக்கோவில்கள்'
                    : 'Category 02 · Six Sacred Abodes of Lord Murugan'}
                </p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#3B1F14]">
                  {language === 'ta'
                    ? 'ஆறுபடை வீடு'
                    : 'ஆறுபடை வீடு · Aarupadai Veedu'}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B3A24] font-sans max-w-2xl">
                  {language === 'ta'
                    ? 'தமிழ்க் கடவுள் முருகப்பெருமான் அருள்பாலிக்கும் ஆறு புண்ணியப் படைவீடு திருத்தலங்கள்.'
                    : 'Discover the six revered Murugan pilgrimage temples celebrated across Tamil Nadu.'}
                </p>
              </div>
              <p className="text-xs font-medium text-[#7A2E1E] font-tamil tabular-nums">
                {language === 'ta' ? '6 புனிதப் படைவீடுகள்' : '6 Sacred Temples'}
              </p>
            </div>

            {/* 6-Card Grid Layout: 3 columns on desktop, 2 on tablet, 1 on mobile */}
            <div
              data-testid="aarupadai-veedu-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {AARUPADAI_VEEDU_TEMPLES.map((temple) => (
                <TempleCard
                  key={temple.id}
                  testId={`aarupadai-temple-card-${temple.order}`}
                  language={language}
                  order={temple.order}
                  nameTa={temple.nameTa}
                  nameEn={temple.nameEn}
                  locationTa={temple.locationTa}
                  locationEn={temple.locationEn}
                  shortIntroTa={temple.shortIntroTa}
                  shortIntroEn={temple.shortIntroEn}
                  image={temple.image}
                  overlayLeft={temple.abodeLabelTa}
                  overlayRight={temple.abodeLabelEn}
                  eyebrowText={`0${temple.order}. ${
                    language === 'ta' ? temple.abodeLabelTa : temple.abodeLabelEn
                  } · ${temple.nameEn}`}
                  OverlayIcon={Sun}
                  onSelect={() => setSelected({ category: 'aarupadai', temple })}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Individual Temple Details Modal (Shared for both Categories) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kovil-detail-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F4E4DC] border-b border-[#D9A18B]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
                  {selected.category === 'pancha'
                    ? `0${selected.temple.order}. ${selected.temple.elementTa} · ${selected.temple.elementEn}`
                    : `0${selected.temple.order}. ${selected.temple.abodeLabelTa} · ${selected.temple.abodeLabelEn}`}
                </p>
                <h3
                  id="kovil-detail-modal-title"
                  className="text-lg sm:text-xl font-heading font-bold text-[#3B1F14] truncate"
                >
                  {selected.temple.nameTa} · {selected.temple.nameEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={language === 'ta' ? 'மூடு' : 'Close temple details'}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#7A2E1E] border border-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] hover:border-[#FF7A59] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 space-y-6">
              <div className="relative rounded-xl overflow-hidden border border-[#D9A18B] h-60 sm:h-80 bg-[#F4E4DC] shadow-sm">
                <img
                  src={selected.temple.image}
                  alt={`${selected.temple.nameTa} (${selected.temple.nameEn})`}
                  className={`w-full h-full object-cover ${
                    selected.category === 'pancha' && selected.temple.cropWhiteEdge
                      ? 'scale-[1.08]'
                      : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#3B1F14]/85 via-[#3B1F14]/35 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 text-[#FFF8F2]">
                  <p className="text-xs font-semibold text-[#F4E4DC] font-tamil">
                    {selected.category === 'pancha'
                      ? `${selected.temple.elementTa} — ${selected.temple.elementEn}`
                      : `${selected.temple.abodeLabelTa} — ${selected.temple.abodeLabelEn}`}
                  </p>
                  <p className="text-xl sm:text-2xl font-heading font-bold">
                    {language === 'ta' ? selected.temple.nameTa : selected.temple.nameEn}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                      {language === 'ta' ? 'திருக்கோவில் அறிமுகம்' : 'Temple Overview'}
                    </h4>
                    <p className="text-sm text-[#6B3A24] leading-relaxed">
                      {language === 'ta'
                        ? selected.temple.fullDescriptionTa
                        : selected.temple.fullDescriptionEn}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] space-y-1.5">
                    <h4 className="text-xs font-bold text-[#3B1F14] font-tamil">
                      {selected.category === 'pancha'
                        ? `${selected.temple.elementTa} · ${selected.temple.elementEn}`
                        : language === 'ta'
                        ? 'ஆன்மீகச் சிறப்பு'
                        : 'Spiritual Significance'}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed">
                      {selected.category === 'pancha'
                        ? language === 'ta'
                          ? selected.temple.elementSignificanceTa
                          : selected.temple.elementSignificanceEn
                        : language === 'ta'
                        ? selected.temple.spiritualSignificanceTa
                        : selected.temple.spiritualSignificanceEn}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                      {language === 'ta' ? 'முக்கிய சிறப்பம்சங்கள்' : 'Sacred Highlights'}
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#6B3A24]">
                      {(language === 'ta'
                        ? selected.temple.highlightsTa
                        : selected.temple.highlightsEn
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[#FF7A59] font-bold mt-0.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-3">
                  <dl className="p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-4 text-xs sm:text-sm">
                    {selected.category === 'aarupadai' && (
                      <div className="pb-3 border-b border-[#D9A18B]/70 space-y-1">
                        <dt className="text-[#7A2E1E] inline-flex items-center gap-1.5 font-medium">
                          <Sun className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                          <span>{language === 'ta' ? 'மூலவர்' : 'Presiding Deity'}</span>
                        </dt>
                        <dd className="font-semibold text-[#3B1F14] pl-5 font-tamil">
                          {language === 'ta'
                            ? selected.temple.presidingDeityTa
                            : selected.temple.presidingDeityEn}
                        </dd>
                      </div>
                    )}

                    <div className="space-y-1">
                      <dt className="text-[#7A2E1E] inline-flex items-center gap-1.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                        <span>{language === 'ta' ? 'அமைவிடம்' : 'Location'}</span>
                      </dt>
                      <dd className="font-semibold text-[#3B1F14] pl-5">
                        {language === 'ta'
                          ? selected.temple.locationTa
                          : selected.temple.locationEn}
                      </dd>
                    </div>

                    <div className="pt-3 border-t border-[#D9A18B]/70 space-y-1">
                      <dt className="text-[#7A2E1E] inline-flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                        <span>{language === 'ta' ? 'தரிசன நேரம்' : 'Darshan Timings'}</span>
                      </dt>
                      <dd className="font-semibold text-[#3B1F14] pl-5 tabular-nums">
                        {language === 'ta'
                          ? selected.temple.timingsTa
                          : selected.temple.timingsEn}
                      </dd>
                    </div>

                    <div className="pt-3 border-t border-[#D9A18B]/70 space-y-1">
                      <dt className="text-[#7A2E1E] inline-flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                        <span>{language === 'ta' ? 'முக்கிய திருவிழா' : 'Major Festival'}</span>
                      </dt>
                      <dd className="font-semibold text-[#3B1F14] pl-5">
                        {language === 'ta'
                          ? selected.temple.majorFestivalTa
                          : selected.temple.majorFestivalEn}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Prev / Next Navigation inside Active Category */}
              <div className="pt-4 border-t border-[#D9A18B] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigateTemple('prev')}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#6B3A24] hover:border-[#FF7A59] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-[#FFF8F2]" />
                  <span>{language === 'ta' ? 'முந்தைய தலம்' : 'Previous Temple'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="min-h-[42px] px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
                >
                  {language === 'ta' ? 'மூடுக' : 'Close'}
                </button>

                <button
                  type="button"
                  onClick={() => navigateTemple('next')}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#6B3A24] hover:border-[#FF7A59] transition-colors cursor-pointer"
                >
                  <span>{language === 'ta' ? 'அடுத்த தலம்' : 'Next Temple'}</span>
                  <ChevronRight className="w-4 h-4 text-[#FFF8F2]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
