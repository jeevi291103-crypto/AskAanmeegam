import React, { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Flame, Sparkles, Clock } from 'lucide-react';
import { GuruProfile, Language, PoojaiCategoryItem } from '../types';
import {
  AANMEEGAM_GURUS,
  POOJAI_ASSETS,
  POOJAI_CATEGORIES,
} from '../data/poojaiGurusData';
import { filterGuruProfiles } from '../utils/poojaiLogic';
import { GuruSlider } from './GuruSlider';
import { GuruProfileModal } from './GuruProfileModal';
import { PoojaiCategoryModal } from './PoojaiCategoryModal';

interface PoojaiPageProps {
  language: Language;
  onBackHome: () => void;
}

export const PoojaiPage: React.FC<PoojaiPageProps> = ({ language, onBackHome }) => {
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');
  const [activeGuru, setActiveGuru] = useState<GuruProfile | null>(null);
  const [activeCategory, setActiveCategory] = useState<PoojaiCategoryItem | null>(null);
  const [brokenCatImages, setBrokenCatImages] = useState<Record<string, boolean>>({});

  const specializationFilters = [
    { key: 'all', labelTa: 'அனைத்து குருமார்கள்', labelEn: 'All Gurus' },
    { key: 'agama-pooja', labelTa: 'சிவாகம பூஜை', labelEn: 'Agama Pooja' },
    { key: 'siddha', labelTa: 'சித்தர் மரபு', labelEn: 'Siddha Tradition' },
    { key: 'vedic-astrology', labelTa: 'வேத ஜோதிடம்', labelEn: 'Vedic Astrology' },
    { key: 'devi-upasana', labelTa: 'சக்தி வழிபாடு', labelEn: 'Devi Upasana' },
    { key: 'vaishnava', labelTa: 'வைணவ ஆகமம்', labelEn: 'Vaishnava' },
    { key: 'thirumurai', labelTa: 'திருமுறை இசை', labelEn: 'Thirumurai' },
  ];

  const filteredGurus = useMemo(
    () => filterGuruProfiles(AANMEEGAM_GURUS, selectedSpecialization),
    [selectedSpecialization]
  );

  return (
    <div className="bg-[#FFF8F2] text-[#3B1F14]">
      {/* 1. Temple-Inspired Page Banner */}
      <section className="relative overflow-hidden border-b border-[#D9A18B] bg-gradient-to-br from-[#3B1F14] via-[#7A2E1E] to-[#6B3A24] text-[#FFF8F2]">
        <img
          src={POOJAI_ASSETS.bannerGopuram}
          alt="South Indian Temple Gopuram Sacred Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3B1F14]/85 via-[#7A2E1E]/75 to-[#6B3A24]/85 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
          {/* Breadcrumb / Back Navigation */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F4E4DC] hover:text-[#FF7A59] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'ta' ? 'முகப்பு பக்கத்திற்குத் திரும்பு' : 'Back to Home'}</span>
            </button>
            <p className="text-xs text-[#F4E4DC] font-tamil">
              அருள் · ஆகமம் · குருவருள்
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#FF7A59] font-tamil">
              {language === 'ta'
                ? 'தென்னிந்திய ஆலய மரபு & குருபரம்பரை'
                : 'South Indian Temple Tradition & Spiritual Lineage'}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#FFF8F2] leading-tight text-balance">
              {language === 'ta'
                ? 'பூஜைகள் & ஆன்மீக குருமார்கள்'
                : 'பூஜைகள் & ஆன்மீக குருமார்கள் · Poojai & Spiritual Gurus'}
            </h1>

            <div className="w-20 h-0.5 bg-gradient-to-r from-[#FF7A59] via-[#D9A18B] to-transparent" />

            {/* Required Tamil Introduction about Poojai & Aanmeegam traditions */}
            <p className="text-sm sm:text-base lg:text-lg text-[#F4E4DC] leading-relaxed font-tamil">
              தொன்மையான தமிழ் ஆன்மீக மரபில் பூஜை என்பது வெறும் சடங்கு மட்டுமல்ல; அது மனித மனதை
              இறைநிலையோடு இணைக்கும் புனிதப் பாலமாகும். தீப ஒளி, மந்திர நாதம், மலர் அர்ச்சனை மற்றும்
              குருமார்களின் ஞான வழிகாட்டல் மூலம் இல்லத்திலும் உள்ளத்திலும் அமைதி, நல்வளம் மற்றும்
              தெய்வீக அருள் நிலைத்திருக்கச் செய்வதே நமது பாரம்பரிய ஆன்மீகத்தின் உயிர்நாடியாகும்.
            </p>

            {language === 'en' && (
              <p className="text-sm sm:text-base text-[#D9A18B] leading-relaxed">
                In timeless Tamil Hindu heritage, Poojai is a sacred bridge uniting devotion, cosmic
                rhythm, and inner stillness under the authentic guidance of realized Aanmeegam Gurus.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Aanmeegam Guru Profiles – Animated Card Slider Section */}
      <section id="aanmeegam-gurus" className="py-12 sm:py-16 bg-[#FFF8F2] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Section Heading */}
          <div className="max-w-3xl space-y-2.5 mb-6">
            <p className="text-xs font-semibold tracking-wider text-[#FF7A59] font-tamil">
              {language === 'ta'
                ? 'குருவருள் இன்றித் திருவருள் இல்லை'
                : 'Revered Acharyas, Siddhars & Vedic Mentors'}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#7A2E1E]">
              {language === 'ta' ? 'ஆன்மீக குருமார்கள்' : 'ஆன்மீக குருமார்கள் · Aanmeegam Gurus'}
            </h2>
            <div className="w-16 h-0.5 bg-[#FF7A59]" />
            <p className="text-sm sm:text-base text-[#6B3A24] leading-relaxed">
              {language === 'ta'
                ? 'ஆகம பூஜை, சித்தர் யோகம், வேத ஜோதிடம், சக்தி உபாசனை மற்றும் திருமுறை இசை மரபுகளைத் தலைமுறைகளாக வழிநடத்தும் ஆன்மீக குருமார்களின் சுயவிவரங்களை அறிந்திடுங்கள்.'
                : 'Meet the seasoned spiritual mentors guiding temple rituals, Siddha meditation, Vedic astrology, and Tamil devotional traditions.'}
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] mb-6 w-fit max-w-full"
            role="group"
            aria-label={language === 'ta' ? 'குரு சிறப்புப் பிரிவுகள்' : 'Filter gurus by specialization'}
          >
            {specializationFilters.map((filter) => {
              const isActive = selectedSpecialization === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setSelectedSpecialization(filter.key)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#7A2E1E] text-[#FFF8F2] shadow-xs'
                      : 'text-[#3B1F14] hover:bg-[#FFF8F2]'
                  }`}
                >
                  {language === 'ta' ? filter.labelTa : filter.labelEn}
                </button>
              );
            })}
          </div>

          {/* Animated Swiper Carousel */}
          <GuruSlider
            gurus={filteredGurus}
            language={language}
            onSelectGuru={(guru) => setActiveGuru(guru)}
          />
        </div>
      </section>

      {/* 3. Additional Poojai Categories Section */}
      <section
        id="poojai-categories"
        className="py-14 sm:py-20 bg-[#F4E4DC] border-t border-[#D9A18B]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#7A2E1E] font-tamil">
              {language === 'ta' ? 'சாஸ்திர முறைப்படி வழிபாட்டு வகைகள்' : 'Sacred Worship & Ritual Traditions'}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#7A2E1E]">
              {language === 'ta' ? 'பூஜை வகைகள் & வழிபாட்டு முறைகள்' : 'Sacred Poojai Categories'}
            </h2>
            <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto" />
            <p className="text-sm sm:text-base text-[#6B3A24]">
              {language === 'ta'
                ? 'அன்றாட இல்லப் பூஜை முதல் ஆலய ஹோமங்கள் மற்றும் பரிகார வழிபாடுகள் வரை அனைத்துப் பூஜை முறைகளையும் விரிவாக அறிந்து கொள்ளுங்கள்.'
                : 'Explore daily home rituals, sacred Kalasa poojas, Vedic homams, temple worship, parihara remedies, and grand festival traditions.'}
            </p>
          </div>

          {/* 6 Poojai Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {POOJAI_CATEGORIES.map((cat) => {
              const isImgBroken = brokenCatImages[cat.id];
              return (
                <article
                  key={cat.id}
                  className="group bg-[#FFFFFF] rounded-xl border border-[#D9A18B] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7A59] hover:shadow-[0_12px_28px_-8px_rgba(59,31,20,0.18)]"
                >
                  <div>
                    {/* Category Image */}
                    <div className="relative h-52 overflow-hidden bg-[#F4E4DC]">
                      {!isImgBroken ? (
                        <img
                          src={cat.image}
                          alt={language === 'ta' ? cat.titleTa : cat.titleEn}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenCatImages((prev) => ({ ...prev, [cat.id]: true }))
                          }
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF8F2] to-[#F4E4DC]">
                          <Flame className="w-10 h-10 text-[#7A2E1E] mb-2" />
                          <span className="font-heading font-bold text-[#7A2E1E]">
                            {language === 'ta' ? cat.titleTa : cat.titleEn}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F14]/60 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Category Body */}
                    <div className="p-6 space-y-3">
                      <div>
                        <p className="text-xs font-medium text-[#A67B5B] font-tamil">
                          {language === 'ta' ? cat.subtitleTa : cat.subtitleEn}
                        </p>
                        <h3 className="text-xl font-heading font-bold text-[#7A2E1E] mt-0.5">
                          {language === 'ta' ? cat.titleTa : cat.titleEn}
                        </h3>
                      </div>

                      <p className="text-sm text-[#6B3A24] leading-relaxed">
                        {language === 'ta' ? cat.descriptionTa : cat.descriptionEn}
                      </p>

                      <div className="pt-2 flex items-start gap-2 text-xs text-[#6B3A24]">
                        <Clock className="w-3.5 h-3.5 text-[#FF7A59] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                          {language === 'ta' ? cat.idealTimingTa : cat.idealTimingEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Explore Button */}
                  <div className="px-6 pb-6 pt-3 border-t border-[#D9A18B]/50">
                    <button
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer group/btn"
                    >
                      <Sparkles className="w-4 h-4 text-[#F4E4DC]" />
                      <span>{language === 'ta' ? 'விவரம் காண்க' : 'Explore'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modals for Individual Guru Profile & Poojai Category Details */}
      <GuruProfileModal
        guru={activeGuru}
        language={language}
        onClose={() => setActiveGuru(null)}
      />

      <PoojaiCategoryModal
        category={activeCategory}
        language={language}
        onClose={() => setActiveCategory(null)}
      />
    </div>
  );
};
