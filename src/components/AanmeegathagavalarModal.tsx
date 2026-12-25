import React, { useEffect, useState } from 'react';
import { BookOpen, Compass, MapPin, Mic, User, X } from 'lucide-react';
import { AanmeegathagavalarProfile, Language } from '../types';

interface AanmeegathagavalarModalProps {
  speaker: AanmeegathagavalarProfile | null;
  language: Language;
  onClose: () => void;
}

export const AanmeegathagavalarModal: React.FC<AanmeegathagavalarModalProps> = ({
  speaker,
  language,
  onClose,
}) => {
  const [imgBroken, setImgBroken] = useState(false);

  useEffect(() => {
    setImgBroken(false);
  }, [speaker?.id]);

  useEffect(() => {
    if (!speaker) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [speaker, onClose]);

  if (!speaker) return null;

  const knowledgeAreas =
    language === 'ta' ? speaker.knowledgeAreasTa : speaker.knowledgeAreasEn;
  const featuredTopics =
    language === 'ta' ? speaker.featuredTopicsTa : speaker.featuredTopicsEn;
  const city = language === 'ta' ? speaker.cityTa : speaker.cityEn;
  const experience =
    language === 'ta' ? speaker.experienceLabelTa : speaker.experienceLabelEn;
  const bio = language === 'ta' ? speaker.fullBioTa : speaker.fullBioEn;
  const background =
    language === 'ta' ? speaker.spiritualBackgroundTa : speaker.spiritualBackgroundEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="aanmeegathagavalar-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F4E4DC] border-b border-[#D9A18B]">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
              {language === 'ta' ? speaker.designationTa : speaker.designationEn}
            </p>
            <h2
              id="aanmeegathagavalar-modal-title"
              className="text-lg sm:text-xl font-heading font-bold text-[#3B1F14] truncate"
            >
              {speaker.nameTa} · {speaker.nameEn}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'சுயவிவரத்தை மூடு' : 'Close speaker profile'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#7A2E1E] border border-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] hover:border-[#FF7A59] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="relative rounded-xl overflow-hidden border-2 border-[#D9A18B] bg-[#F4E4DC] aspect-[4/5] shadow-sm">
                {!imgBroken ? (
                  <img
                    src={speaker.portrait}
                    alt={`${speaker.nameTa} (${speaker.nameEn}) — ${speaker.designationTa}`}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={() => setImgBroken(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <User className="w-14 h-14 text-[#6B3A24] mb-2" />
                    <span className="font-heading font-bold text-[#3B1F14]">
                      {speaker.nameTa}
                    </span>
                  </div>
                )}
              </div>

              {(city || experience) && (
                <dl className="p-3.5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] space-y-2.5 text-xs">
                  {city && (
                    <div className="space-y-0.5">
                      <dt className="text-[#6B3A24] inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                        <span>{language === 'ta' ? 'பகுதி' : 'Location'}</span>
                      </dt>
                      <dd className="font-semibold text-[#3B1F14] pl-5">{city}</dd>
                    </div>
                  )}
                  {experience && (
                    <div className="pt-2 border-t border-[#D9A18B]/70 space-y-0.5">
                      <dt className="text-[#6B3A24] inline-flex items-center gap-1.5">
                        <Mic className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                        <span>{language === 'ta' ? 'பணி' : 'Role'}</span>
                      </dt>
                      <dd className="font-semibold text-[#3B1F14] pl-5 tabular-nums">
                        {experience}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="space-y-0.5 pb-2.5 border-b border-[#D9A18B]">
                <h3 className="text-2xl font-heading font-bold text-[#3B1F14]">
                  {speaker.nameTa}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#A67B5B]">{speaker.nameEn}</p>
                <p className="text-xs sm:text-sm font-semibold text-[#7A2E1E]">
                  {language === 'ta' ? speaker.designationTa : speaker.designationEn}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                  {language === 'ta' ? 'ஆன்மீக அறிமுகம்' : 'Spiritual Overview'}
                </h4>
                <p className="text-xs sm:text-sm text-[#3B1F14] leading-relaxed max-w-prose">
                  {bio || (language === 'ta' ? speaker.shortIntroTa : speaker.shortIntroEn)}
                </p>
              </div>

              {background && (
                <div className="pt-2.5 border-t border-[#D9A18B]/70 space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E] inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#FF7A59]" />
                    <span>{language === 'ta' ? 'பயிற்சி & பின்னணி' : 'Spiritual Background'}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed">
                    {background}
                  </p>
                </div>
              )}

              {knowledgeAreas.length > 0 && (
                <div className="pt-2.5 border-t border-[#D9A18B]/70 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E] inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#FF7A59]" />
                    <span>{language === 'ta' ? 'அறிவுத் துறைகள்' : 'Areas of Knowledge'}</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-[#3B1F14]">
                    {knowledgeAreas.map((area, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] flex items-center gap-1.5"
                      >
                        <span className="text-[#FF7A59] shrink-0" aria-hidden="true">
                          ·
                        </span>
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {featuredTopics.length > 0 && (
            <div className="pt-4 border-t border-[#D9A18B] space-y-2.5">
              <h4 className="text-sm sm:text-base font-heading font-bold text-[#7A2E1E]">
                {language === 'ta'
                  ? 'முக்கிய ஆன்மீகச் சொற்பொழிவுத் தலைப்புகள்'
                  : 'Featured Spiritual Discourse Topics'}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {featuredTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-1"
                  >
                    <span className="text-xs font-semibold text-[#FF7A59] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#3B1F14] leading-snug">
                      {topic}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-[#D9A18B] flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-6 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
            >
              {language === 'ta' ? 'மூடுக' : 'Close Profile'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
