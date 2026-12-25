import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  Sparkles,
  X,
} from 'lucide-react';
import { Language, SiddharWorshipProfile } from '../types';
import { INITIAL_SIDDHAR_PROFILES } from '../data/sitharalinVazhipaduData';

interface SitharalinVazhipaduSectionProps {
  language: Language;
  profiles?: SiddharWorshipProfile[];
}

export const SitharalinVazhipaduSection: React.FC<SitharalinVazhipaduSectionProps> = ({
  language,
  profiles: externalProfiles,
}) => {
  const profiles =
    externalProfiles && externalProfiles.length > 0
      ? externalProfiles
      : INITIAL_SIDDHAR_PROFILES;

  const [viewingProfile, setViewingProfile] = useState<SiddharWorshipProfile | null>(null);

  useEffect(() => {
    if (!viewingProfile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewingProfile(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewingProfile]);

  const emptyFieldLabel =
    language === 'ta'
      ? 'விவரங்கள் விரைவில் சேர்க்கப்படும்.'
      : 'Details will be updated soon.';

  return (
    <section
      id="sitharalin-vazhipadu"
      className="py-16 sm:py-20 bg-[#F4E4DC] border-t border-[#D9A18B]/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7A2E1E] font-tamil">
            {language === 'ta'
              ? 'சித்தர் வழிபாட்டு & ஆன்மீகத் தகவல் பக்கம்'
              : 'Dedicated Siddhar Worship & Spiritual Directory'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta'
              ? 'சித்தர்களின் வழிபாடு'
              : 'சித்தர்களின் வழிபாடு · Sitharalin Vazhipadu'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans leading-relaxed">
            {language === 'ta'
              ? 'சித்தர்களின் வழிபாட்டுத் தகவல்கள், ஆன்மீகப் பின்னணி மற்றும் பாரம்பரிய ஞானப் பொக்கிஷங்களைத் தொகுக்கும் சிறப்புப் பகுதி.'
              : 'A dedicated space presenting verified Siddhar worship details, spiritual background, and sacred heritage.'}
          </p>
        </div>

        {/* Siddhar Profile Cards Grid */}
        <div
          data-testid="sitharalin-vazhipadu-grid"
          className={
            profiles.length === 1
              ? 'max-w-4xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'
          }
        >
          {profiles.map((profile) => {
            const isSingle = profiles.length === 1;
            const intro =
              (language === 'ta' ? profile.introductionTa : profile.introductionEn) ||
              profile.introductionTa ||
              profile.introductionEn;
            const background =
              (language === 'ta'
                ? profile.spiritualBackgroundTa
                : profile.spiritualBackgroundEn) ||
              profile.spiritualBackgroundTa ||
              profile.spiritualBackgroundEn;
            const worship =
              (language === 'ta' ? profile.worshipInfoTa : profile.worshipInfoEn) ||
              profile.worshipInfoTa ||
              profile.worshipInfoEn;
            const related =
              (language === 'ta' ? profile.relatedContentTa : profile.relatedContentEn) ||
              profile.relatedContentTa ||
              profile.relatedContentEn;

            return (
              <article
                key={profile.id}
                data-testid={`siddhar-profile-card-${profile.id}`}
                className={`bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] hover:border-[#FF7A59] shadow-xs hover:shadow-lg transition-all duration-200 overflow-hidden ${
                  isSingle ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col justify-between'
                }`}
              >
                {/* Profile Image Section */}
                <div
                  className={`relative bg-[#FFF8F2] flex flex-col items-center justify-center overflow-hidden ${
                    isSingle
                      ? 'md:col-span-5 min-h-[280px] sm:min-h-[340px] border-b md:border-b-0 md:border-r border-[#D9A18B]/70'
                      : 'h-56 border-b border-[#D9A18B]/70'
                  }`}
                >
                  {profile.imageUrl ? (
                    <img
                      src={profile.imageUrl}
                      alt={`${profile.nameTa || profile.nameEn}`}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="p-8 text-center flex flex-col items-center justify-center space-y-3">
                      <div className="w-24 h-24 rounded-full bg-[#F4E4DC] border-2 border-[#D9A18B] flex items-center justify-center shadow-xs">
                        <Flame className="w-10 h-10 text-[#7A2E1E]" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-lg font-heading font-bold text-[#3B1F14]">
                          {profile.nameTa || profile.nameEn}
                        </p>
                        {profile.nameTa && profile.nameEn && (
                          <p className="text-xs font-medium text-[#6B3A24]">
                            {profile.nameEn}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Content Section */}
                <div
                  className={`p-6 sm:p-8 flex flex-col justify-between space-y-5 ${
                    isSingle ? 'md:col-span-7' : 'flex-1'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="space-y-1 pb-3 border-b border-[#D9A18B]/60">
                      <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
                        {language === 'ta' ? 'சித்தர்களின் வழிபாடு' : 'Sitharalin Vazhipadu'}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B1F14]">
                        {profile.nameTa || profile.nameEn}
                      </h3>
                      {profile.nameTa && profile.nameEn && (
                        <p className="text-sm font-medium text-[#6B3A24]">{profile.nameEn}</p>
                      )}
                    </div>

                    <div className="space-y-3.5 text-xs sm:text-sm">
                      <div className="space-y-1">
                        <h4 className="font-bold text-[#3B1F14] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-[#7A2E1E]" />
                          <span>{language === 'ta' ? 'அறிமுகம்' : 'Introduction'}</span>
                        </h4>
                        <p
                          className={`leading-relaxed ${
                            intro ? 'text-[#6B3A24]' : 'text-[#A67B5B] italic'
                          }`}
                        >
                          {intro || emptyFieldLabel}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#D9A18B]/40 space-y-1">
                        <h4 className="font-bold text-[#3B1F14] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <Compass className="w-3.5 h-3.5 text-[#7A2E1E]" />
                          <span>
                            {language === 'ta'
                              ? 'ஆன்மீகப் பின்னணி & விவரங்கள்'
                              : 'Spiritual Background & Details'}
                          </span>
                        </h4>
                        <p
                          className={`leading-relaxed ${
                            background ? 'text-[#6B3A24]' : 'text-[#A67B5B] italic'
                          }`}
                        >
                          {background || emptyFieldLabel}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#D9A18B]/40 space-y-1">
                        <h4 className="font-bold text-[#3B1F14] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <Flame className="w-3.5 h-3.5 text-[#7A2E1E]" />
                          <span>
                            {language === 'ta' ? 'வழிபாட்டுத் தகவல்கள்' : 'Worship Information'}
                          </span>
                        </h4>
                        <p
                          className={`leading-relaxed ${
                            worship ? 'text-[#6B3A24]' : 'text-[#A67B5B] italic'
                          }`}
                        >
                          {worship || emptyFieldLabel}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#D9A18B]/40 space-y-1">
                        <h4 className="font-bold text-[#3B1F14] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <BookOpen className="w-3.5 h-3.5 text-[#7A2E1E]" />
                          <span>
                            {language === 'ta'
                              ? 'தொடர்புடைய ஆன்மீகத் தகவல்கள்'
                              : 'Related Spiritual Content'}
                          </span>
                        </h4>
                        <p
                          className={`leading-relaxed ${
                            related ? 'text-[#6B3A24]' : 'text-[#A67B5B] italic'
                          }`}
                        >
                          {related || emptyFieldLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Read-Only View Profile Action */}
                  <div className="pt-4 border-t border-[#D9A18B]/50 flex items-center">
                    <button
                      type="button"
                      onClick={() => setViewingProfile(profile)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
                    >
                      <span>{language === 'ta' ? 'மேலும் அறிய' : 'View Profile'}</span>
                      <ArrowRight className="w-4 h-4 text-[#FFF8F2]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Read-Only Profile View Modal */}
      {viewingProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="siddhar-view-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={() => setViewingProfile(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#FFF8F2]/95 border-b border-[#D9A18B]">
              <div>
                <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
                  {language === 'ta' ? 'சித்தர்களின் வழிபாடு' : 'Sitharalin Vazhipadu'}
                </p>
                <h3
                  id="siddhar-view-modal-title"
                  className="text-xl font-heading font-bold text-[#3B1F14]"
                >
                  {viewingProfile.nameTa}
                  {viewingProfile.nameTa && viewingProfile.nameEn ? ' · ' : ''}
                  {viewingProfile.nameEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingProfile(null)}
                aria-label={language === 'ta' ? 'மூடு' : 'Close'}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#F4E4DC] border border-[#D9A18B] text-[#3B1F14] hover:bg-[#FF7A59] hover:text-[#FFF8F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              <div className="rounded-xl overflow-hidden border border-[#D9A18B] bg-[#F4E4DC] min-h-[220px] flex items-center justify-center">
                {viewingProfile.imageUrl ? (
                  <img
                    src={viewingProfile.imageUrl}
                    alt={viewingProfile.nameTa || viewingProfile.nameEn}
                    className="w-full max-h-80 object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="py-10 px-6 text-center space-y-2">
                    <div className="w-20 h-20 rounded-full bg-[#FFF8F2] border-2 border-[#D9A18B] flex items-center justify-center mx-auto">
                      <Flame className="w-9 h-9 text-[#7A2E1E]" />
                    </div>
                  </div>
                )}
              </div>

              {[
                {
                  titleTa: 'அறிமுகம்',
                  titleEn: 'Introduction',
                  ta: viewingProfile.introductionTa,
                  en: viewingProfile.introductionEn,
                },
                {
                  titleTa: 'ஆன்மீகப் பின்னணி & விவரங்கள்',
                  titleEn: 'Spiritual Background & Details',
                  ta: viewingProfile.spiritualBackgroundTa,
                  en: viewingProfile.spiritualBackgroundEn,
                },
                {
                  titleTa: 'வழிபாட்டுத் தகவல்கள்',
                  titleEn: 'Worship Information',
                  ta: viewingProfile.worshipInfoTa,
                  en: viewingProfile.worshipInfoEn,
                },
                {
                  titleTa: 'தொடர்புடைய ஆன்மீகத் தகவல்கள்',
                  titleEn: 'Related Spiritual Content',
                  ta: viewingProfile.relatedContentTa,
                  en: viewingProfile.relatedContentEn,
                },
              ].map((block) => {
                const value =
                  (language === 'ta' ? block.ta : block.en) || block.ta || block.en;
                return (
                  <div
                    key={block.titleEn}
                    className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-1.5"
                  >
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B1F14]">
                      {language === 'ta' ? block.titleTa : block.titleEn}
                    </h4>
                    <p
                      className={`text-sm leading-relaxed whitespace-pre-line ${
                        value ? 'text-[#6B3A24]' : 'text-[#A67B5B] italic'
                      }`}
                    >
                      {value || emptyFieldLabel}
                    </p>
                  </div>
                );
              })}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setViewingProfile(null)}
                  className="min-h-[42px] px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] cursor-pointer transition-colors"
                >
                  {language === 'ta' ? 'மூடுக' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
