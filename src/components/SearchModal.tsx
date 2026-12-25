import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  MapPin,
  Calendar,
  BookOpen,
  Compass,
  ChevronRight,
  User,
  Flame,
} from 'lucide-react';
import {
  AanmeegathagavalarProfile,
  DailyUpdateItem,
  FestivalItem,
  Language,
  SiddharWorshipProfile,
} from '../types';
import { DAILY_UPDATES, FESTIVALS } from '../data/spiritualData';
import { AANMEEGAM_GURUS, POOJAI_CATEGORIES } from '../data/poojaiGurusData';
import { POOJA_PANDITS } from '../data/poojaPanditsData';
import { AANMEEGATHAGAVALARGAL } from '../data/aanmeegathagavalarData';
import { PANCHA_BHOOTHA_TEMPLES } from '../data/panchaBhoothaData';
import { AARUPADAI_VEEDU_TEMPLES } from '../data/aarupadaiVeeduData';
import { RECENT_DEC_2026_YATHIRAI } from '../data/pooniYathiraiData';
import { INITIAL_SIDDHAR_PROFILES } from '../data/sitharalinVazhipaduData';
import { filterAllowedDailyUpdates } from '../utils/contentRules';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  dailyUpdates?: DailyUpdateItem[];
  festivals?: FestivalItem[];
  speakers?: AanmeegathagavalarProfile[];
  siddharProfiles?: SiddharWorshipProfile[];
  onOpenPoojaiPage?: () => void;
  onNavigateHome?: (sectionHash?: string) => void;
  onOpenSpeakerProfile?: (speakerId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  language,
  dailyUpdates,
  festivals,
  speakers,
  siddharProfiles,
  onOpenPoojaiPage,
  onNavigateHome,
  onOpenSpeakerProfile,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const q = searchTerm.toLowerCase().trim();

    const activeUpdates = filterAllowedDailyUpdates(
      dailyUpdates && dailyUpdates.length > 0 ? dailyUpdates : DAILY_UPDATES
    );
    const activeFestivals = festivals && festivals.length > 0 ? festivals : FESTIVALS;
    const activeSpeakers =
      speakers && speakers.length > 0 ? speakers : AANMEEGATHAGAVALARGAL;
    const activeSiddhars =
      siddharProfiles && siddharProfiles.length > 0
        ? siddharProfiles
        : INITIAL_SIDDHAR_PROFILES;

    const matchedTemples = PANCHA_BHOOTHA_TEMPLES.filter(
      (t) =>
        t.nameEn.toLowerCase().includes(q) ||
        t.nameTa.toLowerCase().includes(q) ||
        t.elementEn.toLowerCase().includes(q) ||
        t.elementTa.toLowerCase().includes(q) ||
        t.elementTranslit.toLowerCase().includes(q) ||
        t.locationEn.toLowerCase().includes(q) ||
        t.locationTa.toLowerCase().includes(q)
    ).map((item) => ({
      type: 'temple' as const,
      id: item.id,
      title: language === 'ta' ? item.nameTa : item.nameEn,
      subtitle:
        language === 'ta'
          ? `${item.elementTa} · ${item.locationTa}`
          : `${item.elementEn} · ${item.locationEn}`,
      targetSection: '#kovilgal-pancha-bhootha',
    }));

    const matchedAarupadai = AARUPADAI_VEEDU_TEMPLES.filter(
      (t) =>
        t.nameEn.toLowerCase().includes(q) ||
        t.nameTa.toLowerCase().includes(q) ||
        t.abodeLabelEn.toLowerCase().includes(q) ||
        t.abodeLabelTa.toLowerCase().includes(q) ||
        t.locationEn.toLowerCase().includes(q) ||
        t.locationTa.toLowerCase().includes(q) ||
        'ஆறுபடை வீடு'.includes(q) ||
        'aarupadai veedu'.includes(q)
    ).map((item) => ({
      type: 'temple' as const,
      id: item.id,
      title: language === 'ta' ? item.nameTa : item.nameEn,
      subtitle:
        language === 'ta'
          ? `ஆறுபடை வீடு · ${item.abodeLabelTa}`
          : `Aarupadai Veedu · ${item.abodeLabelEn}`,
      targetSection: '#kovilgal-aarupadai-veedu',
    }));

    const yathiraiSearchText = [
      RECENT_DEC_2026_YATHIRAI.titleTa,
      RECENT_DEC_2026_YATHIRAI.titleEn,
      RECENT_DEC_2026_YATHIRAI.subtitleTa,
      RECENT_DEC_2026_YATHIRAI.subtitleEn,
      RECENT_DEC_2026_YATHIRAI.venueTa,
      RECENT_DEC_2026_YATHIRAI.venueEn,
      RECENT_DEC_2026_YATHIRAI.darshanDateTa,
      RECENT_DEC_2026_YATHIRAI.darshanDateEn,
      'புனித யாத்திரை',
      'poonitha yathirai',
    ]
      .join(' ')
      .toLowerCase();

    const matchedYathirai = yathiraiSearchText.includes(q)
      ? [
          {
            type: 'festival' as const,
            id: RECENT_DEC_2026_YATHIRAI.id,
            title:
              language === 'ta'
                ? 'புனித யாத்திரை – ஸ்ரீ ஐஸ்வர்ய மகாலட்சுமி தரிசனம்'
                : 'Poonitha Yathirai – Sri Aishwarya Mahalakshmi Darshan',
            subtitle:
              language === 'ta'
                ? `${RECENT_DEC_2026_YATHIRAI.darshanDateTa} · கீழவேளூர்`
                : `${RECENT_DEC_2026_YATHIRAI.darshanDateEn} · Keezhavelur`,
            targetSection: '#poonitha-yathirai',
          },
        ]
      : [];

    const matchedUpdates = activeUpdates
      .filter(
        (u) =>
          u.title.toLowerCase().includes(q) ||
          u.titleTa.toLowerCase().includes(q) ||
          u.summary.toLowerCase().includes(q) ||
          u.summaryTa.toLowerCase().includes(q)
      )
      .map((item) => ({
        type: 'update' as const,
        id: item.id,
        title: language === 'ta' ? item.titleTa : item.title,
        subtitle: language === 'ta' ? item.categoryTa : item.category,
        targetSection: '#daily-updates',
      }));

    const matchedFestivals = activeFestivals
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.nameTa.toLowerCase().includes(q) ||
          f.tamilMonth.toLowerCase().includes(q)
      )
      .map((item) => ({
        type: 'festival' as const,
        id: item.id,
        title: language === 'ta' ? item.nameTa : item.name,
        subtitle: `${item.tamilMonth} · ${item.gregorianDate}`,
        targetSection: '#festivals',
      }));

    const matchedSiddhars = activeSiddhars
      .filter(
        (s) =>
          s.nameTa.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          'சித்தர்களின் வழிபாடு'.includes(q) ||
          'sitharalin vazhipadu'.includes(q)
      )
      .map((item) => ({
        type: 'wisdom' as const,
        id: item.id,
        title: language === 'ta' ? item.nameTa : item.nameEn,
        subtitle:
          language === 'ta'
            ? 'சித்தர்களின் வழிபாடு (Sitharalin Vazhipadu)'
            : 'Sitharalin Vazhipadu',
        targetSection: '#sitharalin-vazhipadu',
      }));

    const matchedGurus = AANMEEGAM_GURUS.filter(
      (g) =>
        g.nameEn.toLowerCase().includes(q) ||
        g.nameTa.toLowerCase().includes(q) ||
        g.specializationEn.toLowerCase().includes(q) ||
        g.specializationTa.toLowerCase().includes(q) ||
        g.locationEn.toLowerCase().includes(q) ||
        g.locationTa.toLowerCase().includes(q)
    ).map((item) => ({
      type: 'guru' as const,
      id: item.id,
      title: language === 'ta' ? item.nameTa : item.nameEn,
      subtitle: `${language === 'ta' ? item.titleTa : item.titleEn} · ${language === 'ta' ? item.locationTa : item.locationEn}`,
      targetSection: '#poojai',
    }));

    const matchedPoojais = POOJAI_CATEGORIES.filter(
      (p) =>
        p.titleEn.toLowerCase().includes(q) ||
        p.titleTa.toLowerCase().includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        p.descriptionTa.toLowerCase().includes(q)
    ).map((item) => ({
      type: 'poojai' as const,
      id: item.id,
      title: language === 'ta' ? item.titleTa : item.titleEn,
      subtitle: language === 'ta' ? item.subtitleTa : item.subtitleEn,
      targetSection: '#poojai',
    }));

    const matchedPandits = POOJA_PANDITS.filter(
      (p) =>
        p.nameTa.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.locationTa.toLowerCase().includes(q) ||
        'பண்டிதர்கள்'.includes(q) ||
        p.specializationsTa.some((s) => s.toLowerCase().includes(q)) ||
        p.specializationsEn.some((s) => s.toLowerCase().includes(q))
    ).map((item) => ({
      type: 'guru' as const,
      id: item.id,
      title: language === 'ta' ? item.nameTa : `${item.nameTa} (${item.nameEn})`,
      subtitle: `${language === 'ta' ? 'பண்டிதர்கள்' : item.designationEn} · ${language === 'ta' ? item.locationTa : item.location}`,
      targetSection: '#pooja-pandits',
    }));

    const matchedSpeakers = activeSpeakers
      .filter(
        (s) =>
          s.nameTa.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.cityTa.toLowerCase().includes(q) ||
          s.cityEn.toLowerCase().includes(q) ||
          s.knowledgeAreasTa.some((k) => k.toLowerCase().includes(q)) ||
          s.knowledgeAreasEn.some((k) => k.toLowerCase().includes(q))
      )
      .map((item) => {
        const city = language === 'ta' ? item.cityTa : item.cityEn;
        const designation =
          language === 'ta' ? item.designationTa : item.designationEn;
        return {
          type: 'guru' as const,
          id: item.id,
          speakerId: item.id,
          title: language === 'ta' ? item.nameTa : `${item.nameTa} (${item.nameEn})`,
          subtitle: city ? `${designation} · ${city}` : designation,
          targetSection: '#aanmeegathagavalar',
        };
      });

    return [
      ...matchedSpeakers,
      ...matchedPandits,
      ...matchedGurus,
      ...matchedPoojais,
      ...matchedTemples,
      ...matchedAarupadai,
      ...matchedYathirai,
      ...matchedUpdates,
      ...matchedFestivals,
      ...matchedSiddhars,
    ];
  }, [searchTerm, language, dailyUpdates, festivals, speakers, siddharProfiles]);

  if (!isOpen) return null;

  const handleSelectResult = (targetSection: string, speakerId?: string) => {
    onClose();
    setSearchTerm('');
    if (speakerId && onOpenSpeakerProfile) {
      onOpenSpeakerProfile(speakerId);
      return;
    }
    if (targetSection === '#poojai' && onOpenPoojaiPage) {
      onOpenPoojaiPage();
      return;
    }
    if (onNavigateHome) {
      onNavigateHome(targetSection);
      return;
    }
    const el = document.querySelector(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#FFF8F2] rounded-xl max-w-2xl w-full border-2 border-[#D9A18B] shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#D9A18B] flex items-center gap-3 bg-[#F4E4DC]">
          <Search className="w-5 h-5 text-[#7A2E1E] shrink-0" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              language === 'ta'
                ? 'கோவில்கள், ஆறுபடை வீடு, புனித யாத்திரை, பண்டிதர்கள் தேடுக...'
                : 'Search Kovilgal, Aarupadai Veedu, Poonitha Yathirai, Naaga Deepa...'
            }
            className="w-full bg-transparent text-sm sm:text-base text-[#3B1F14] placeholder-[#A67B5B] focus:outline-none font-sans"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="p-1 text-[#6B3A24] hover:text-[#3B1F14] rounded-full cursor-pointer"
              aria-label="Clear search input"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] rounded transition-colors cursor-pointer"
            aria-label="Close search"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        {!searchTerm && (
          <div className="p-6 space-y-4 font-sans">
            <span className="text-xs uppercase font-semibold text-[#7A2E1E] tracking-wider">
              {language === 'ta' ? 'அடிக்கடி தேடப்படுபவை:' : 'Popular Devotional Topics:'}
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { ta: 'அண்ணாமலை கோவில்', en: 'Annamalai' },
                { ta: 'பழனி', en: 'Palani' },
                { ta: 'திருச்செந்தூர்', en: 'Tiruchendur' },
                { ta: 'புனித யாத்திரை', en: 'Poonitha Yathirai' },
                { ta: 'பண்டிதர்கள்', en: 'பண்டிதர்கள்' },
                { ta: 'பஞ்சாங்கம்', en: 'Panchangam' },
              ].map((topic, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSearchTerm(language === 'ta' ? topic.ta : topic.en)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#FF7A59] hover:text-[#FFF8F2] border border-[#D9A18B] hover:border-[#FF7A59] text-[#3B1F14] font-medium transition-colors cursor-pointer"
                >
                  {language === 'ta' ? topic.ta : topic.en}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results List */}
        {searchTerm && (
          <div className="max-h-80 overflow-y-auto divide-y divide-[#D9A18B]/50 p-2 font-sans">
            {searchResults.length > 0 ? (
              searchResults.map((result) => (
                <button
                  key={`${result.type}-${result.id}`}
                  type="button"
                  onClick={() =>
                    handleSelectResult(
                      result.targetSection,
                      'speakerId' in result && typeof result.speakerId === 'string'
                        ? result.speakerId
                        : undefined
                    )
                  }
                  className="w-full text-left p-3 hover:bg-[#F4E4DC] rounded-lg transition-colors cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="p-2 rounded bg-[#F4E4DC] text-[#7A2E1E] group-hover:bg-[#7A2E1E] group-hover:text-[#FFF8F2] transition-colors shrink-0">
                      {result.type === 'guru' && <User className="w-4 h-4" />}
                      {result.type === 'poojai' && <Flame className="w-4 h-4" />}
                      {result.type === 'temple' && <MapPin className="w-4 h-4" />}
                      {result.type === 'update' && <Calendar className="w-4 h-4" />}
                      {result.type === 'festival' && <Compass className="w-4 h-4" />}
                      {result.type === 'wisdom' && <BookOpen className="w-4 h-4" />}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#3B1F14] group-hover:text-[#7A2E1E] truncate">
                        {result.title}
                      </h4>
                      <p className="text-xs text-[#6B3A24] truncate">{result.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#FF7A59] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </button>
              ))
            ) : (
              <div className="p-8 text-center text-[#6B3A24] text-xs sm:text-sm">
                {language === 'ta'
                  ? 'பொருத்தமான தகவல்கள் எதுவும் கிடைக்கவில்லை. வேறு சொற்களைக் கொண்டு முயற்சிக்கவும்.'
                  : `No results found matching "${searchTerm}".`}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
