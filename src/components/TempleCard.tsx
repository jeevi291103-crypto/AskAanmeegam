import React, { useState } from 'react';
import { ArrowRight, Landmark, MapPin } from 'lucide-react';
import { Language } from '../types';

export interface TempleCardProps {
  language: Language;
  order: number;
  nameTa: string;
  nameEn: string;
  locationTa: string;
  locationEn: string;
  shortIntroTa: string;
  shortIntroEn: string;
  image: string;
  overlayLeft: string;
  overlayRight: string;
  eyebrowText: string;
  OverlayIcon?: React.ComponentType<{ className?: string }>;
  cropWhiteEdge?: boolean;
  className?: string;
  testId?: string;
  onSelect: () => void;
}

export const TempleCard: React.FC<TempleCardProps> = ({
  language,
  nameTa,
  nameEn,
  locationTa,
  locationEn,
  shortIntroTa,
  shortIntroEn,
  image,
  overlayLeft,
  overlayRight,
  eyebrowText,
  OverlayIcon,
  cropWhiteEdge = false,
  className = '',
  testId,
  onSelect,
}) => {
  const [isBroken, setIsBroken] = useState(false);

  return (
    <article
      data-testid={testId}
      className={`${className} group bg-[#FFFFFF] rounded-xl border border-[#D9A18B] overflow-hidden shadow-sm hover:-translate-y-1 hover:border-[#FF7A59] hover:shadow-[0_14px_30px_-10px_rgba(122,46,30,0.16)] transition-all duration-300 flex flex-col justify-between`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`${nameTa} (${nameEn}) — ${language === 'ta' ? 'மேலும் அறிய' : 'Know More'}`}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF7A59]"
      >
        {/* Temple Photograph */}
        <div className="relative h-56 sm:h-60 overflow-hidden bg-[#F4E4DC]">
          {!isBroken ? (
            <img
              src={image}
              alt={`${nameTa} (${nameEn}) — ${overlayLeft}`}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                cropWhiteEdge
                  ? 'scale-[1.08] group-hover:scale-[1.13]'
                  : 'group-hover:scale-105'
              }`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setIsBroken(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4E4DC]">
              <Landmark className="w-12 h-12 text-[#6B3A24] mb-2" />
              <span className="text-sm font-heading font-bold text-[#3B1F14]">
                {language === 'ta' ? nameTa : nameEn}
              </span>
            </div>
          )}

          {/* Subtle Bottom Scrim for Contrast */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3B1F14]/80 via-[#3B1F14]/30 to-transparent pointer-events-none" />

          {/* Element / Abode Overlay Strip */}
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-[#FFF8F2]">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold font-tamil min-w-0">
              {OverlayIcon && (
                <OverlayIcon className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
              )}
              <span className="truncate">{overlayLeft}</span>
            </div>
            <span className="text-[11px] font-medium text-[#FFF8F2]/90 tracking-wide shrink-0">
              {overlayRight}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 sm:p-6 space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#7A2E1E] tracking-wide tabular-nums font-tamil">
              {eyebrowText}
            </p>
            <h4 className="text-lg sm:text-xl font-heading font-bold text-[#3B1F14] leading-snug group-hover:text-[#7A2E1E] transition-colors">
              {nameTa}
            </h4>
            <p className="text-xs font-medium text-[#A67B5B]">{nameEn}</p>
          </div>

          <div className="flex items-center gap-1.5 pt-2 border-t border-[#D9A18B]/60 text-xs text-[#6B3A24]">
            <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
            <span className="text-[#6B3A24]">
              {language === 'ta' ? locationTa : locationEn}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed font-sans">
            {language === 'ta' ? shortIntroTa : shortIntroEn}
          </p>
        </div>
      </button>

      {/* Card Footer Action */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#D9A18B]/60">
        <button
          type="button"
          onClick={onSelect}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer group/btn"
        >
          <span>{language === 'ta' ? 'மேலும் அறிய' : 'Know More'}</span>
          <ArrowRight className="w-4 h-4 text-[#FFF8F2] transition-transform group-hover/btn:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
};
