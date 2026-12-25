import React, { useState } from 'react';
import {
  BadgeCheck,
  Briefcase,
  Calendar,
  CheckCircle2,
  Languages,
  MapPin,
  Star,
  User,
} from 'lucide-react';
import { Language, PoojaPanditProfile } from '../types';

interface PanditCardProps {
  pandit: PoojaPanditProfile;
  language: Language;
  onViewProfile: (pandit: PoojaPanditProfile) => void;
  onBookPooja: (pandit: PoojaPanditProfile) => void;
}

export const PanditCard: React.FC<PanditCardProps> = ({
  pandit,
  language,
  onViewProfile,
  onBookPooja,
}) => {
  const [imgBroken, setImgBroken] = useState(false);

  const isAvailableToday = pandit.availability === 'available-today';
  const availabilityColorClass = isAvailableToday
    ? 'text-[#7A2E1E]'
    : pandit.availability === 'this-week'
    ? 'text-[#6B3A24]'
    : 'text-[#A67B5B]';

  const specs = language === 'ta' ? pandit.specializationsTa : pandit.specializationsEn;
  const langs = language === 'ta' ? pandit.languagesTa : pandit.languages;

  return (
    <article
      data-testid={`pandit-card-${pandit.id}`}
      className="group bg-[#FFFFFF] rounded-xl border border-[#D9A18B] overflow-hidden shadow-sm hover:-translate-y-1 hover:border-[#FF7A59] hover:shadow-[0_14px_30px_-10px_rgba(122,46,30,0.16)] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Portrait Header */}
        <div className="relative h-56 sm:h-60 overflow-hidden bg-[#F4E4DC]">
          {!imgBroken ? (
            <img
              src={pandit.photo}
              alt={`${pandit.nameTa} (${pandit.nameEn}) — ${pandit.designationEn}`}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4E4DC]">
              <User className="w-12 h-12 text-[#6B3A24] mb-2" />
              <span className="text-sm font-heading font-bold text-[#3B1F14]">
                {language === 'ta' ? pandit.nameTa : pandit.nameEn}
              </span>
            </div>
          )}

          {/* Contrast Scrim */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3B1F14]/75 via-[#3B1F14]/25 to-transparent pointer-events-none" />

          {/* Verified Pandit Badge */}
          {pandit.verified && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FFF8F2]/95 border border-[#D9A18B] text-[#3B1F14] text-[11px] font-semibold shadow-sm backdrop-blur-xs">
              <BadgeCheck className="w-3.5 h-3.5 text-[#7A2E1E] shrink-0" />
              <span>{language === 'ta' ? 'சரிபார்க்கப்பட்ட பண்டிதர்' : 'Verified Pandit'}</span>
            </div>
          )}

          {/* Rating overlay */}
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF8F2]/95 border border-[#D9A18B] text-[#3B1F14] text-xs font-semibold tabular-nums shadow-xs">
            <Star className="w-3.5 h-3.5 text-[#FF7A59] fill-[#FF7A59] shrink-0" />
            <span>{pandit.rating.toFixed(1)}</span>
            <span className="text-[#6B3A24] text-[11px]">
              ({pandit.reviewCount})
            </span>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-5 sm:p-6 space-y-3.5">
          {/* Designation & Full Name in Tamil */}
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#7A2E1E] tracking-wide font-tamil">
              {language === 'ta' ? pandit.designationTa : pandit.designationEn}
            </p>
            <h3 className="text-xl font-heading font-bold text-[#3B1F14] leading-snug">
              {pandit.nameTa}
            </h3>
            {language === 'en' && (
              <p className="text-xs font-medium text-[#A67B5B]">{pandit.nameEn}</p>
            )}
          </div>

          {/* Experience & Availability */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#D9A18B]/60 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#3B1F14] tabular-nums">
              <Briefcase className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
              <span>
                {language === 'ta' ? pandit.experienceLabelTa : pandit.experienceLabelEn}
              </span>
            </span>

            <span className={`inline-flex items-center gap-1 font-semibold ${availabilityColorClass}`}>
              {isAvailableToday ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
              ) : (
                <Calendar className="w-3.5 h-3.5 text-[#7A2E1E] shrink-0" />
              )}
              <span>
                {language === 'ta' ? pandit.availabilityLabelTa : pandit.availabilityLabelEn}
              </span>
            </span>
          </div>

          {/* Location & Languages */}
          <div className="space-y-1.5 text-xs text-[#6B3A24]">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0 mt-0.5" />
              <span className="text-[#6B3A24] leading-snug">
                {language === 'ta' ? pandit.serviceAreaTa : pandit.serviceAreaEn}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Languages className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
              <span className="text-[#6B3A24]">
                <strong className="font-semibold text-[#3B1F14]">
                  {language === 'ta' ? 'மொழிகள்:' : 'Languages:'}
                </strong>{' '}
                {langs.join(' · ')}
              </span>
            </div>
          </div>

          {/* Specializations */}
          <div className="pt-2.5 border-t border-[#D9A18B]/60 space-y-1.5">
            <p className="text-xs font-semibold text-[#7A2E1E]">
              {language === 'ta' ? 'சிறப்புப் பூஜைகள்' : 'Pooja Specializations'}
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs font-medium text-[#6B3A24]">
              {specs.slice(0, 4).map((spec, idx) => (
                <span key={idx} className="truncate flex items-center gap-1.5">
                  <span className="text-[#FF7A59] font-bold" aria-hidden="true">
                    ·
                  </span>
                  <span className="truncate">{spec}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#D9A18B]/60 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-[#6B3A24]">
          <span className="font-medium text-[#3B1F14] tabular-nums">
            ★ {pandit.rating.toFixed(1)} · {pandit.reviewCount}{' '}
            {language === 'ta' ? 'மதிப்புரைகள்' : 'reviews'}
          </span>
          <span className="font-semibold text-[#7A2E1E] tabular-nums">
            {language === 'ta' ? pandit.consultationFeeTa : pandit.consultationFeeEn}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewProfile(pandit)}
            className="min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-semibold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#6B3A24] hover:border-[#FF7A59] transition-colors cursor-pointer whitespace-nowrap"
          >
            {language === 'ta' ? 'சுயவிவரம் காண்க' : 'View Profile'}
          </button>
          <button
            type="button"
            onClick={() => onBookPooja(pandit)}
            className="min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            {language === 'ta' ? 'பூஜை முன்பதிவு' : 'Book Pooja'}
          </button>
        </div>
      </div>
    </article>
  );
};
