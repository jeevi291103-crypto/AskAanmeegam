import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  Camera,
  MapPin,
  Mic,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  AanmeegathagavalarProfile,
  Language,
  SpeakerGalleryPhoto,
} from '../types';
import { getDefaultGalleryPhotos } from '../utils/aanmeegathagavalarLogic';

interface AanmeegathagavalarProfilePageProps {
  speaker: AanmeegathagavalarProfile;
  language: Language;
  onBack: () => void;
}

export const AanmeegathagavalarProfilePage: React.FC<
  AanmeegathagavalarProfilePageProps
> = ({ speaker, language, onBack }) => {
  const [imgBroken, setImgBroken] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<SpeakerGalleryPhoto | null>(
    null
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    setImgBroken(false);
    setLightboxPhoto(null);
  }, [speaker]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxPhoto) {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto]);

  const gallery = speaker.galleryPhotos?.length
    ? speaker.galleryPhotos
    : getDefaultGalleryPhotos(speaker);

  const city = language === 'ta' ? speaker.cityTa : speaker.cityEn;
  const experience =
    language === 'ta' ? speaker.experienceLabelTa : speaker.experienceLabelEn;
  const introText =
    language === 'ta' ? speaker.shortIntroTa : speaker.shortIntroEn;
  const bioText = language === 'ta' ? speaker.fullBioTa : speaker.fullBioEn;
  const activitiesText =
    language === 'ta'
      ? speaker.spiritualActivitiesTa || speaker.spiritualBackgroundTa
      : speaker.spiritualActivitiesEn || speaker.spiritualBackgroundEn;
  const contributionsText =
    language === 'ta' ? speaker.contributionsTa : speaker.contributionsEn;
  const eventsText =
    language === 'ta' ? speaker.relatedEventsTa : speaker.relatedEventsEn;
  const featuredTopics =
    language === 'ta' ? speaker.featuredTopicsTa : speaker.featuredTopicsEn;
  const knowledgeAreas =
    language === 'ta' ? speaker.knowledgeAreasTa : speaker.knowledgeAreasEn;

  const fallbackNote =
    language === 'ta'
      ? 'கூடுதல் தகவல்கள் விரைவில் பதிவேற்றப்படும்.'
      : 'Additional details will be updated soon.';

  return (
    <div
      data-testid="speaker-profile-page"
      className="bg-[#FFF8F2] text-[#3B1F14] min-h-screen"
    >
      {/* Top Read-Only Navigation Strip + Soft Brown Cream Profile Summary */}
      <section className="border-b border-[#D9A18B] bg-[#FFF8F2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D9A18B]">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#FFF8F2]" />
              <span>
                {language === 'ta'
                  ? 'ஆன்மீகத் தகவலாளர்கள் பகுதிக்குத் திரும்பு'
                  : 'Back to Aanmeega Thagavalargal'}
              </span>
            </button>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#7A2E1E] font-tamil">
              {language === 'ta'
                ? 'அதிகாரப்பூர்வ சுயவிவரம்'
                : 'Verified Speaker Profile'}
            </span>
          </div>

          {/* 1. Profile Photograph + 2. Tamil & English Name + 3. Introduction */}
          <div className="rounded-2xl bg-[#F4E4DC] border-2 border-[#D9A18B] p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Profile Photograph */}
              <div className="md:col-span-4 flex justify-center md:justify-start">
                <div className="w-full max-w-[300px] aspect-[4/5] rounded-xl overflow-hidden border-2 border-[#D9A18B] bg-[#FFFFFF] shadow-md">
                  {!imgBroken && speaker.portrait ? (
                    <img
                      src={speaker.portrait}
                      alt={`${speaker.nameTa} (${speaker.nameEn})`}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                      onError={() => setImgBroken(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4E4DC]">
                      <User className="w-16 h-16 text-[#6B3A24] mb-2" />
                      <span className="font-heading font-bold text-[#3B1F14]">
                        {speaker.nameTa}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Name in Tamil & English + Introduction */}
              <div className="md:col-span-8 space-y-4">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#7A2E1E] font-tamil">
                  {language === 'ta'
                    ? speaker.designationTa
                    : speaker.designationEn}
                </p>

                <div className="space-y-1">
                  <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#3B1F14] leading-tight">
                    {speaker.nameTa}
                  </h1>
                  <p className="text-lg sm:text-xl font-medium text-[#6B3A24]">
                    {speaker.nameEn}
                  </p>
                </div>

                <div className="w-20 h-0.5 bg-[#FF7A59]" />

                {(city || experience) && (
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#6B3A24] font-medium">
                    {city && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#FF7A59]" />
                        <span>{city}</span>
                      </span>
                    )}
                    {experience && (
                      <span className="inline-flex items-center gap-1.5">
                        <Mic className="w-4 h-4 text-[#FF7A59]" />
                        <span>{experience}</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Introduction Section */}
                <div
                  data-testid="profile-introduction-section"
                  className="p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-1.5"
                >
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                    {language === 'ta' ? 'அறிமுகம்' : 'Introduction'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#3B1F14] leading-relaxed">
                    {introText || fallbackNote}
                  </p>
                </div>

                {knowledgeAreas.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#6B3A24] pt-1">
                    {knowledgeAreas.map((area, idx) => (
                      <React.Fragment key={idx}>
                        {idx > 0 && (
                          <span className="text-[#FF7A59]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{area}</span>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Read-Only Profile Details Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12 space-y-7">
        {/* Biography Section */}
        <article
          data-testid="profile-biography-section"
          className="rounded-xl bg-[#FFFFFF] border border-[#D9A18B] p-6 sm:p-8 shadow-xs space-y-3"
        >
          <div className="pb-3 border-b border-[#D9A18B]/70">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#7A2E1E] inline-flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-[#FF7A59]" />
              <span>{language === 'ta' ? 'வாழ்க்கை வரலாறு' : 'Biography'}</span>
            </h2>
          </div>
          <p
            className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
              bioText ? 'text-[#3B1F14]' : 'text-[#A67B5B] italic'
            }`}
          >
            {bioText || fallbackNote}
          </p>
        </article>

        {/* Spiritual Activities & Contributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          <article
            data-testid="profile-activities-section"
            className="rounded-xl bg-[#FFFFFF] border border-[#D9A18B] p-6 sm:p-8 shadow-xs space-y-3"
          >
            <div className="pb-3 border-b border-[#D9A18B]/70">
              <h2 className="text-lg sm:text-xl font-heading font-bold text-[#7A2E1E] inline-flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF7A59]" />
                <span>
                  {language === 'ta'
                    ? 'ஆன்மீகப் பணிகள்'
                    : 'Spiritual Activities'}
                </span>
              </h2>
            </div>
            <p
              className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                activitiesText ? 'text-[#3B1F14]' : 'text-[#A67B5B] italic'
              }`}
            >
              {activitiesText || fallbackNote}
            </p>
          </article>

          <article
            data-testid="profile-contributions-section"
            className="rounded-xl bg-[#FFFFFF] border border-[#D9A18B] p-6 sm:p-8 shadow-xs space-y-3"
          >
            <div className="pb-3 border-b border-[#D9A18B]/70">
              <h2 className="text-lg sm:text-xl font-heading font-bold text-[#7A2E1E] inline-flex items-center gap-2">
                <Award className="w-5 h-5 text-[#FF7A59]" />
                <span>
                  {language === 'ta' ? 'பங்களிப்புகள்' : 'Contributions'}
                </span>
              </h2>
            </div>
            <p
              className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                contributionsText ? 'text-[#3B1F14]' : 'text-[#A67B5B] italic'
              }`}
            >
              {contributionsText || fallbackNote}
            </p>
          </article>
        </div>

        {/* Related Events and Programmes */}
        <article
          data-testid="profile-events-section"
          className="rounded-xl bg-[#FFFFFF] border border-[#D9A18B] p-6 sm:p-8 shadow-xs space-y-4"
        >
          <div className="pb-3 border-b border-[#D9A18B]/70">
            <h2 className="text-lg sm:text-xl font-heading font-bold text-[#7A2E1E] inline-flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#FF7A59]" />
              <span>
                {language === 'ta'
                  ? 'தொடர்புடைய நிகழ்வுகள் & நிகழ்ச்சிகள்'
                  : 'Related Events & Programmes'}
              </span>
            </h2>
          </div>
          <p
            className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
              eventsText ? 'text-[#3B1F14]' : 'text-[#A67B5B] italic'
            }`}
          >
            {eventsText || fallbackNote}
          </p>

          {featuredTopics.length > 0 && (
            <ul className="pt-3 border-t border-[#D9A18B]/60 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#3B1F14]">
              {featuredTopics.map((topic, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-[#FF7A59] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          )}
        </article>

        {/* Read-Only Photo Gallery Section */}
        <article
          data-testid="profile-gallery-section"
          className="rounded-xl bg-[#FFFFFF] border border-[#D9A18B] p-6 sm:p-8 shadow-xs space-y-5"
        >
          <div className="pb-3 border-b border-[#D9A18B]/70">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#7A2E1E] inline-flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-[#FF7A59]" />
              <span>
                {language === 'ta' ? 'புகைப்படத் தொகுப்பு' : 'Photo Gallery'}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#6B3A24] mt-0.5">
              {language === 'ta'
                ? 'புகைப்படத்தைப் பெரிதாக்கி காணக் கிளிக் செய்யவும்.'
                : 'Click a photograph to view in full size.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((photo) => (
              <div
                key={photo.id}
                className="group relative rounded-xl overflow-hidden border border-[#D9A18B] bg-[#FFF8F2] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={
                    language === 'ta'
                      ? `${photo.captionTa} படத்தைப் பெரிதாக்கவும்`
                      : `View ${photo.captionEn} photo larger`
                  }
                  className="aspect-[4/5] w-full overflow-hidden bg-[#FFF8F2] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#FF7A59]"
                >
                  <img
                    src={photo.src}
                    alt={language === 'ta' ? photo.captionTa : photo.captionEn}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="px-4 py-3 bg-[#F4E4DC] border-t border-[#D9A18B]">
                  <p className="text-xs sm:text-sm font-medium text-[#3B1F14] truncate">
                    {language === 'ta' ? photo.captionTa : photo.captionEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Fullscreen Photo Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/85 backdrop-blur-xs"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label={language === 'ta' ? 'மூடு' : 'Close photo'}
              className="absolute top-3 right-3 z-10 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] border border-[#D9A18B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={
                language === 'ta' ? lightboxPhoto.captionTa : lightboxPhoto.captionEn
              }
              className="w-full max-h-[75vh] object-contain bg-[#F4E4DC]"
            />
            <div className="px-5 py-3 bg-[#F4E4DC] border-t border-[#D9A18B]">
              <p className="text-sm font-semibold text-[#3B1F14]">
                {language === 'ta' ? lightboxPhoto.captionTa : lightboxPhoto.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
