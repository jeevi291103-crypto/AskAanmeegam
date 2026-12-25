import React, { useState, useEffect } from 'react';
import { Sparkles, Bell, Calendar, Clock, BookOpen, ArrowRight, X, Info } from 'lucide-react';
import { Language, FestivalItem } from '../types';
import { FESTIVALS } from '../data/spiritualData';
import { isUpcomingFestival } from '../utils/contentRules';

interface FestivalsSectionProps {
  language: Language;
  festivals?: FestivalItem[];
}

export const FestivalsSection: React.FC<FestivalsSectionProps> = ({ language, festivals }) => {
  const [selectedFestival, setSelectedFestival] = useState<FestivalItem | null>(null);
  const items = festivals && festivals.length > 0 ? festivals : FESTIVALS;

  useEffect(() => {
    if (!selectedFestival) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedFestival(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFestival]);

  return (
    <section
      id="festivals"
      className="py-16 sm:py-20 bg-[#F4E4DC] border-t border-[#D9A18B]/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs uppercase font-semibold tracking-widest text-[#7A2E1E] mb-2 font-tamil">
            {language === 'ta' ? 'திவ்ய திருவிழாக்கள் & விசேஷ தினங்கள்' : 'Divine Celebrations & Sacred Days'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta' ? 'பண்டிகைகள் & விரத தினங்கள்' : 'Festivals & Special Days'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto my-3" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans">
            {language === 'ta'
              ? 'தமிழ் திருநாட்களின் தேதி, கிழமை, பாரம்பரிய முக்கியத்துவம், வழிபாட்டு முறைகள் மற்றும் விரத பலன்களின் முழுமையான வழிகாட்டி.'
              : 'Explore festival dates, days, significance, traditional importance, associated rituals, and sacred fasting observances.'}
          </p>
        </div>

        {/* Expanded Festival Cards Grid */}
        <div
          data-testid="festivals-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {items.map((fest) => {
            const dayText = language === 'ta' ? fest.dayTa || fest.tamilMonth : fest.dayEn || fest.tamilMonth;
            const tradText =
              language === 'ta'
                ? fest.traditionalImportanceTa || fest.ritualsTa
                : fest.traditionalImportanceEn || fest.rituals;
            const upcoming = isUpcomingFestival(fest.gregorianDate);

            return (
              <article
                key={fest.id}
                data-testid={`festival-card-${fest.id}`}
                className="group bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D9A18B] shadow-xs hover:shadow-lg hover:border-[#FF7A59] transition-all duration-200 flex flex-col justify-between"
              >
                {fest.imageUrl && (
                  <div className="h-40 overflow-hidden bg-[#FFF8F2] border-b border-[#D9A18B]/60">
                    <img
                      src={fest.imageUrl}
                      alt={language === 'ta' ? fest.nameTa : fest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6 space-y-3 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="p-2 rounded-lg bg-[#7A2E1E] text-[#FFF8F2] group-hover:bg-[#FF7A59] transition-colors shrink-0">
                      <Bell className="w-4 h-4" />
                    </span>
                    <div className="text-right">
                      <span className="text-[11px] font-semibold text-[#6B3A24] font-tamil block">
                        {fest.tamilMonth}
                      </span>
                      {upcoming && (
                        <span className="text-[10.5px] font-bold text-[#FF7A59] font-tamil">
                          {language === 'ta' ? 'வரவிருக்கும் திருநாள்' : 'Upcoming'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-heading font-bold text-[#3B1F14] group-hover:text-[#7A2E1E] transition-colors">
                      {language === 'ta' ? fest.nameTa : fest.name}
                    </h3>
                    <div className="mt-1.5 space-y-1 text-xs text-[#6B3A24] font-sans">
                      <p className="flex items-center gap-1.5 font-semibold text-[#3B1F14]">
                        <Calendar className="w-3.5 h-3.5 text-[#7A2E1E] shrink-0" />
                        <span>{fest.gregorianDate}</span>
                      </p>
                      {dayText && (
                        <p className="flex items-start gap-1.5 text-[11px] text-[#6B3A24]">
                          <Clock className="w-3.5 h-3.5 text-[#FF7A59] shrink-0 mt-0.5" />
                          <span>{dayText}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Significance */}
                  <div className="p-3 rounded-lg bg-[#FFF8F2] border border-[#D9A18B]/70 space-y-1">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#7A2E1E] block">
                      {language === 'ta' ? 'முக்கியத்துவம்' : 'Significance'}
                    </span>
                    <p className="text-xs text-[#6B3A24] font-sans leading-relaxed line-clamp-2">
                      {language === 'ta' ? fest.importanceTa : fest.importance}
                    </p>
                  </div>

                  {/* Traditional Importance Preview */}
                  {tradText && (
                    <div className="space-y-1">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#A67B5B] block">
                        {language === 'ta' ? 'பாரம்பரியச் சிறப்பு' : 'Traditional Importance'}
                      </span>
                      <p className="text-xs text-[#6B3A24] font-sans leading-relaxed line-clamp-2">
                        {tradText}
                      </p>
                    </div>
                  )}
                </div>

                {/* Read More Button */}
                <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-[#D9A18B]/50">
                  <button
                    type="button"
                    onClick={() => setSelectedFestival(fest)}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] transition-colors cursor-pointer"
                  >
                    <span>{language === 'ta' ? 'மேலும் அறிய' : 'Read More'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Complete Festival Details Modal */}
      {selectedFestival && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="festival-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={() => setSelectedFestival(null)}
        >
          <div
            className="bg-[#FFF8F2] rounded-xl max-w-2xl w-full p-6 sm:p-8 border-2 border-[#D9A18B] shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedFestival(null)}
              className="absolute top-4 right-4 p-1.5 text-[#3B1F14] hover:text-[#FFF8F2] rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] transition-colors cursor-pointer"
              aria-label="Close festival modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-3 mb-5 pr-8">
              <span className="p-2.5 rounded-lg bg-[#7A2E1E] text-[#FFF8F2] shrink-0">
                <Sparkles className="w-5 h-5 text-[#FF7A59]" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase text-[#A67B5B] font-tamil">
                  {selectedFestival.tamilMonth}
                </span>
                <h3
                  id="festival-detail-title"
                  className="text-xl sm:text-2xl font-heading font-bold text-[#3B1F14]"
                >
                  {language === 'ta' ? selectedFestival.nameTa : selectedFestival.name}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-[#6B3A24]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#3B1F14]">
                    <Calendar className="w-3.5 h-3.5 text-[#7A2E1E]" />
                    {selectedFestival.gregorianDate}
                  </span>
                  {(language === 'ta' ? selectedFestival.dayTa : selectedFestival.dayEn) && (
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span aria-hidden="true">·</span>
                      <Clock className="w-3.5 h-3.5 text-[#FF7A59]" />
                      {language === 'ta' ? selectedFestival.dayTa : selectedFestival.dayEn}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {selectedFestival.imageUrl && (
              <div className="mb-4 rounded-lg overflow-hidden border border-[#D9A18B] max-h-60 bg-[#F4E4DC]">
                <img
                  src={selectedFestival.imageUrl}
                  alt={language === 'ta' ? selectedFestival.nameTa : selectedFestival.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="space-y-4 my-4 font-sans text-xs sm:text-sm text-[#3B1F14]">
              <div className="p-4 bg-[#F4E4DC] rounded-lg border border-[#D9A18B]">
                <span className="font-bold text-[#3B1F14] block mb-1">
                  {language === 'ta' ? 'முக்கியத்துவம் & தாத்பரியம்' : 'Divine Significance'}
                </span>
                <p className="leading-relaxed text-[#6B3A24]">
                  {language === 'ta' ? selectedFestival.importanceTa : selectedFestival.importance}
                </p>
              </div>

              {(language === 'ta'
                ? selectedFestival.traditionalImportanceTa
                : selectedFestival.traditionalImportanceEn) && (
                <div className="p-4 bg-[#FFFFFF] rounded-lg border border-[#D9A18B]/80">
                  <span className="font-bold text-[#3B1F14] flex items-center gap-1.5 mb-1">
                    <BookOpen className="w-4 h-4 text-[#7A2E1E]" />
                    <span>{language === 'ta' ? 'பாரம்பரிய முக்கியத்துவம்' : 'Traditional Importance'}</span>
                  </span>
                  <p className="leading-relaxed text-[#6B3A24]">
                    {language === 'ta'
                      ? selectedFestival.traditionalImportanceTa
                      : selectedFestival.traditionalImportanceEn}
                  </p>
                </div>
              )}

              <div className="p-4 bg-[#FFFFFF] rounded-lg border border-[#D9A18B]/80">
                <span className="font-bold text-[#3B1F14] block mb-1">
                  {language === 'ta' ? 'வழிபாட்டு நெறி & விரத முறைகள்' : 'Associated Rituals & Fasting'}
                </span>
                <p className="leading-relaxed text-[#6B3A24]">
                  {language === 'ta' ? selectedFestival.ritualsTa : selectedFestival.rituals}
                </p>
              </div>

              {(language === 'ta'
                ? selectedFestival.relevantInfoTa
                : selectedFestival.relevantInfoEn) && (
                <div className="p-4 bg-[#F4E4DC]/70 rounded-lg border border-[#D9A18B]">
                  <span className="font-bold text-[#3B1F14] flex items-center gap-1.5 mb-1">
                    <Info className="w-4 h-4 text-[#7A2E1E]" />
                    <span>{language === 'ta' ? 'தொடர்புடைய கோவில் & நேர விவரங்கள்' : 'Relevant Temple & Timing Information'}</span>
                  </span>
                  <p className="leading-relaxed text-[#6B3A24]">
                    {language === 'ta'
                      ? selectedFestival.relevantInfoTa
                      : selectedFestival.relevantInfoEn}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#D9A18B] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedFestival(null)}
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
              >
                {language === 'ta' ? 'நன்றி' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
