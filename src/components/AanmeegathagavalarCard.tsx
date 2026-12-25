import React, { useState } from 'react';
import { ArrowRight, MapPin, User } from 'lucide-react';
import { AanmeegathagavalarProfile, Language } from '../types';

interface AanmeegathagavalarCardProps {
  speaker: AanmeegathagavalarProfile;
  language: Language;
  onViewProfile: (speaker: AanmeegathagavalarProfile) => void;
}

export const AanmeegathagavalarCard: React.FC<AanmeegathagavalarCardProps> = ({
  speaker,
  language,
  onViewProfile,
}) => {
  const [imgBroken, setImgBroken] = useState(false);

  const city = language === 'ta' ? speaker.cityTa : speaker.cityEn;
  const areas =
    language === 'ta' ? speaker.knowledgeAreasTa : speaker.knowledgeAreasEn;

  const handleOpenProfile = (e: React.MouseEvent) => {
    e.preventDefault();
    onViewProfile(speaker);
  };

  return (
    <article
      data-testid={`speaker-card-${speaker.id}`}
      className="group bg-[#FFFFFF] rounded-xl border border-[#D9A18B] overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-[#FF7A59] hover:shadow-[0_12px_26px_-8px_rgba(122,46,30,0.16)] transition-all duration-300 flex flex-col justify-between h-full"
    >
      <div>
        {/* Compact Uniform Portrait Container */}
        <a
          href={`#speaker/${encodeURIComponent(speaker.id)}`}
          onClick={handleOpenProfile}
          className="block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF7A59]"
        >
          <div className="relative h-48 sm:h-52 overflow-hidden bg-[#F4E4DC] border-b border-[#D9A18B]/75">
            {!imgBroken ? (
              <img
                src={speaker.portrait}
                alt={`${speaker.nameTa} (${speaker.nameEn}) — ${speaker.designationTa}`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgBroken(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#F4E4DC]">
                <User className="w-10 h-10 text-[#6B3A24] mb-1.5" />
                <span className="text-xs font-heading font-bold text-[#3B1F14]">
                  {language === 'ta' ? speaker.nameTa : speaker.nameEn}
                </span>
              </div>
            )}
          </div>

          {/* Compact Card Header */}
          <div className="px-4 pt-3.5 pb-1.5 space-y-1">
            <div className="flex items-center justify-between gap-1.5 text-[11px]">
              <p className="font-semibold text-[#7A2E1E] tracking-wide font-tamil truncate">
                {language === 'ta'
                  ? speaker.designationTa
                  : speaker.designationEn}
              </p>
              {city && (
                <span className="inline-flex items-center gap-0.5 text-[#6B3A24] font-medium shrink-0">
                  <MapPin className="w-3 h-3 text-[#FF7A59] shrink-0" />
                  <span>{city}</span>
                </span>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-heading font-bold text-[#3B1F14] leading-snug group-hover:text-[#7A2E1E] transition-colors truncate">
              {speaker.nameTa}
            </h3>
            <p className="text-xs font-medium text-[#A67B5B] truncate">
              {speaker.nameEn}
            </p>
            <div className="w-10 h-0.5 bg-[#FF7A59]" />
          </div>
        </a>

        {/* Short Introduction & Concise Areas of Knowledge */}
        <div className="px-4 pt-1.5 pb-3 space-y-2">
          <p className="text-xs text-[#6B3A24] leading-relaxed line-clamp-2 min-h-[2.5rem]">
            {language === 'ta' ? speaker.shortIntroTa : speaker.shortIntroEn}
          </p>

          {areas.length > 0 && (
            <div className="pt-2 border-t border-[#D9A18B]/50 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium text-[#6B3A24]">
              {areas.slice(0, 2).map((area, idx) => (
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

      {/* Compact Footer CTA */}
      <div className="px-4 pb-3.5 pt-2.5 border-t border-[#D9A18B]/55 mt-auto">
        <button
          type="button"
          onClick={() => onViewProfile(speaker)}
          aria-label={
            language === 'ta'
              ? `${speaker.nameTa} — மேலும் அறிய`
              : `Know More about ${speaker.nameEn}`
          }
          className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer group/btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A59]"
        >
          <span>{language === 'ta' ? 'மேலும் அறிய' : 'Know More'}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#FFF8F2] transition-transform group-hover/btn:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
};
