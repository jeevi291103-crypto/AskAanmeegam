import React, { useMemo, useState } from 'react';
import {
  Flame,
  Calendar,
  Sparkles,
  Sun,
  HeartHandshake,
  ShieldCheck,
  ChevronRight,
  CheckCircle,
  X,
} from 'lucide-react';
import { CategoryItem, DailyUpdateItem, Language } from '../types';
import { DAILY_UPDATES, TODAY_PANCHANGAM } from '../data/spiritualData';
import {
  filterAllowedCategories,
  filterAllowedDailyUpdates,
} from '../utils/contentRules';

interface DailyUpdatesSectionProps {
  language: Language;
  dailyUpdates?: DailyUpdateItem[];
  categories?: CategoryItem[];
}

export const DailyUpdatesSection: React.FC<DailyUpdatesSectionProps> = ({
  language,
  dailyUpdates,
  categories,
}) => {
  const [selectedItem, setSelectedItem] = useState<DailyUpdateItem | null>(null);
  const [showFullPanchangamModal, setShowFullPanchangamModal] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const safeCategories = useMemo(
    () => filterAllowedCategories(categories || []),
    [categories]
  );

  const safeItems = useMemo(() => {
    const source = dailyUpdates && dailyUpdates.length > 0 ? dailyUpdates : DAILY_UPDATES;
    return filterAllowedDailyUpdates(source);
  }, [dailyUpdates]);

  const visibleItems = useMemo(() => {
    if (selectedCategoryId === 'all') return safeItems;
    return safeItems.filter((item) => item.categoryId === selectedCategoryId);
  }, [safeItems, selectedCategoryId]);

  const renderIcon = (name: string) => {
    const props = {
      className: 'w-5 h-5 text-[#7A2E1E] group-hover:text-[#FFF8F2] transition-colors',
    };
    switch (name) {
      case 'Flame':
        return <Flame {...props} />;
      case 'Calendar':
        return <Calendar {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Sun':
        return <Sun {...props} />;
      case 'HeartHandshake':
        return <HeartHandshake {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section id="daily-updates" className="py-16 sm:py-20 bg-[#F4E4DC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase font-semibold tracking-widest text-[#7A2E1E] mb-2 font-tamil">
            {language === 'ta' ? 'தினசரி நற்பலன்கள் & வழிகாட்டுதல்' : 'Daily Spiritual Guidance'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta' ? 'இன்றைய ஆன்மீக தகவல்கள்' : 'Daily Spiritual Updates'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto my-3" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans">
            {language === 'ta'
              ? 'ஒவ்வொரு நாளும் தெய்வீக சிந்தனையுடன் தொடங்குங்கள். இன்றைய திதி, நட்சத்திரம் மற்றும் சுப விரதத் தகவல்கள்.'
              : 'Begin each morning aligned with cosmic wisdom, auspicious nakshatra timings, Vedic panchangam, and uplifting spiritual insights.'}
          </p>
        </div>

        {/* Category Filter Bar (Only Active Allowed Categories) */}
        {safeCategories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button
              type="button"
              onClick={() => setSelectedCategoryId('all')}
              className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategoryId === 'all'
                  ? 'bg-[#7A2E1E] text-[#FFF8F2] border-[#7A2E1E]'
                  : 'bg-[#FFF8F2] text-[#3B1F14] border-[#D9A18B] hover:bg-[#FF7A59] hover:text-[#FFF8F2] hover:border-[#FF7A59]'
              }`}
            >
              {language === 'ta' ? 'அனைத்தும்' : 'All'}
            </button>
            {safeCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategoryId === cat.id
                    ? 'bg-[#7A2E1E] text-[#FFF8F2] border-[#7A2E1E]'
                    : 'bg-[#FFF8F2] text-[#3B1F14] border-[#D9A18B] hover:bg-[#FF7A59] hover:text-[#FFF8F2] hover:border-[#FF7A59]'
                }`}
              >
                {language === 'ta' ? cat.nameTa : cat.nameEn}
              </button>
            ))}
          </div>
        )}

        {/* Cards Grid */}
        <div
          data-testid="daily-updates-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {visibleItems.map((item, index) => {
            const isPanchangam = item.id === 'panchangam-card';
            const openCard = () =>
              isPanchangam ? setShowFullPanchangamModal(true) : setSelectedItem(item);

            return (
              <article
                key={item.id}
                className="group relative bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D9A18B] shadow-xs hover:shadow-lg hover:border-[#FF7A59] transition-all duration-200 flex flex-col justify-between"
              >
                {item.imageUrl && (
                  <div className="h-36 overflow-hidden bg-[#FFF8F2] border-b border-[#D9A18B]/60">
                    <img
                      src={item.imageUrl}
                      alt={language === 'ta' ? item.titleTa : item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="p-2 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] group-hover:bg-[#7A2E1E] group-hover:border-[#7A2E1E] transition-colors">
                        {renderIcon(item.iconName)}
                      </div>
                      <span className="text-[11px] font-semibold text-[#A67B5B] tracking-wider uppercase font-sans text-right">
                        {language === 'ta' ? item.categoryTa : item.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="text-xs font-mono font-bold text-[#FF7A59] tabular-nums mt-1">
                          0{index + 1}.
                        </span>
                        <h3 className="text-base sm:text-lg font-heading font-bold text-[#3B1F14] leading-snug">
                          <button
                            type="button"
                            onClick={openCard}
                            className="text-left hover:text-[#7A2E1E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A59]"
                          >
                            {language === 'ta' ? item.titleTa : item.title}
                          </button>
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed font-sans line-clamp-3">
                        {language === 'ta' ? item.summaryTa : item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3.5 mt-4 border-t border-[#D9A18B]/50 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#3B1F14] font-tamil truncate">
                      {language === 'ta' ? item.highlightTextTa : item.highlightText}
                    </span>
                    <button
                      type="button"
                      onClick={openCard}
                      aria-label={
                        language === 'ta'
                          ? `${item.titleTa} — விவரம்`
                          : `View details for ${item.title}`
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#7A2E1E] hover:text-[#FFF8F2] font-semibold transition-colors shrink-0 cursor-pointer"
                    >
                      <span>{language === 'ta' ? 'விவரம்' : 'Details'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Panchangam Action */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowFullPanchangamModal(true)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg text-sm font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-sm transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#FFF8F2]" />
            <span>
              {language === 'ta'
                ? 'அனைத்து பஞ்சாங்க தகவல்களையும் காண்க'
                : 'View All Updates & Full Panchangam'}
            </span>
          </button>
        </div>
      </div>

      {/* Detail Modal for Selected Daily Update */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#FFF8F2] rounded-xl max-w-lg w-full p-6 sm:p-8 border-2 border-[#D9A18B] shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-1.5 text-[#3B1F14] hover:text-[#FFF8F2] rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="p-2.5 rounded-lg bg-[#7A2E1E] text-[#FFF8F2]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase text-[#A67B5B] font-semibold">
                  {language === 'ta' ? selectedItem.categoryTa : selectedItem.category}
                </span>
                <h3 className="text-xl font-heading font-bold text-[#3B1F14]">
                  {language === 'ta' ? selectedItem.titleTa : selectedItem.title}
                </h3>
              </div>
            </div>

            {selectedItem.imageUrl && (
              <div className="mb-4 rounded-lg overflow-hidden border border-[#D9A18B] max-h-56 bg-[#F4E4DC]">
                <img
                  src={selectedItem.imageUrl}
                  alt={language === 'ta' ? selectedItem.titleTa : selectedItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="space-y-4 my-4 font-sans text-sm text-[#3B1F14] leading-relaxed">
              <p className="p-3.5 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] italic text-[#3B1F14]">
                {language === 'ta' ? selectedItem.summaryTa : selectedItem.summary}
              </p>
              <p className="whitespace-pre-line text-[#6B3A24]">
                {language === 'ta' ? selectedItem.detailsTa : selectedItem.details}
              </p>
            </div>

            <div className="pt-4 border-t border-[#D9A18B] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
              >
                {language === 'ta' ? 'நன்றி' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Panchangam Breakdown Modal */}
      {showFullPanchangamModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={() => setShowFullPanchangamModal(false)}
        >
          <div
            className="bg-[#FFF8F2] rounded-xl max-w-2xl w-full p-6 sm:p-8 border-2 border-[#D9A18B] shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowFullPanchangamModal(false)}
              className="absolute top-4 right-4 p-1.5 text-[#3B1F14] hover:text-[#FFF8F2] rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex p-2.5 rounded-full bg-[#7A2E1E] text-[#FFF8F2] mb-2">
                <Sun className="w-6 h-6 text-[#FF7A59]" />
              </div>
              <p className="text-xs uppercase tracking-widest text-[#A67B5B] font-semibold">
                {language === 'ta' ? 'வைதீக தினசரி பஞ்சாங்கம்' : 'Sacred Daily Panchangam'}
              </p>
              <h3 className="text-2xl font-heading font-bold text-[#3B1F14]">
                {TODAY_PANCHANGAM.tamilDate}
              </h3>
              <p className="text-xs text-[#6B3A24] mt-1">{TODAY_PANCHANGAM.date}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-6 text-xs sm:text-sm font-sans">
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#D9A18B]">
                <span className="text-[#7A2E1E] block text-[11px] uppercase font-semibold">
                  {language === 'ta' ? 'திதி' : 'Tithi'}
                </span>
                <span className="font-bold text-[#3B1F14]">{TODAY_PANCHANGAM.thithi}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#D9A18B]">
                <span className="text-[#7A2E1E] block text-[11px] uppercase font-semibold">
                  {language === 'ta' ? 'நட்சத்திரம்' : 'Nakshatra'}
                </span>
                <span className="font-bold text-[#3B1F14]">{TODAY_PANCHANGAM.nakshatra}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#D9A18B]">
                <span className="text-[#7A2E1E] block text-[11px] uppercase font-semibold">
                  {language === 'ta' ? 'யோகம் & கரணம்' : 'Yogam & Karanam'}
                </span>
                <span className="font-bold text-[#3B1F14]">
                  {TODAY_PANCHANGAM.yogam} · {TODAY_PANCHANGAM.karanam}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#D9A18B]">
                <span className="text-[#7A2E1E] block text-[11px] uppercase font-semibold">
                  {language === 'ta' ? 'நல்ல நேரம்' : 'Good Timings (Nalla Neram)'}
                </span>
                <span className="font-bold text-[#3B1F14]">{TODAY_PANCHANGAM.goodTime}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B]">
                <span className="text-[#7A2E1E] block text-[11px] uppercase font-semibold">
                  {language === 'ta' ? 'ராகு காலம்' : 'Rahu Kalam'}
                </span>
                <span className="font-bold text-[#3B1F14]">{TODAY_PANCHANGAM.rahuKalam}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B]">
                <span className="text-[#7A2E1E] block text-[11px] uppercase font-semibold">
                  {language === 'ta' ? 'எமகண்டம்' : 'Yamagandam'}
                </span>
                <span className="font-bold text-[#3B1F14]">{TODAY_PANCHANGAM.yamagandam}</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#3B1F14] text-[#FFF8F2] text-xs sm:text-sm flex items-center justify-between border border-[#D9A18B]">
              <div>
                <span className="text-[#FF7A59] block font-semibold">
                  {language === 'ta' ? 'இன்றைய வழிபாட்டு தெய்வம்' : 'Today Presiding Deity'}
                </span>
                <p className="mt-0.5 font-medium">{TODAY_PANCHANGAM.deityToday}</p>
              </div>
              <CheckCircle className="w-6 h-6 text-[#FF7A59] shrink-0" />
            </div>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowFullPanchangamModal(false)}
                className="px-6 py-2.5 text-xs font-bold rounded-lg bg-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
              >
                {language === 'ta' ? 'சரி, நிறைவு செய்க' : 'Done'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
