import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  BookOpen,
  Calendar,
  CheckCircle2,
  Languages,
  MapPin,
  Star,
  User,
  X,
} from 'lucide-react';
import { Language, PoojaPanditProfile } from '../types';

interface PanditProfileModalProps {
  pandit: PoojaPanditProfile | null;
  language: Language;
  onClose: () => void;
  onBookPooja: (pandit: PoojaPanditProfile) => void;
}

export const PanditProfileModal: React.FC<PanditProfileModalProps> = ({
  pandit,
  language,
  onClose,
  onBookPooja,
}) => {
  const [imgBroken, setImgBroken] = useState(false);

  useEffect(() => {
    setImgBroken(false);
  }, [pandit?.id]);

  useEffect(() => {
    if (!pandit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pandit, onClose]);

  if (!pandit) return null;

  const isAvailableToday = pandit.availability === 'available-today';
  const specs = language === 'ta' ? pandit.specializationsTa : pandit.specializationsEn;
  const langs = language === 'ta' ? pandit.languagesTa : pandit.languages;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pandit-profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F4E4DC] border-b border-[#D9A18B]">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
              {language === 'ta' ? pandit.designationTa : pandit.designationEn}
            </p>
            <h2
              id="pandit-profile-modal-title"
              className="text-lg sm:text-xl font-heading font-bold text-[#3B1F14] truncate"
            >
              {pandit.nameTa}
              {language === 'en' ? ` · ${pandit.nameEn}` : ''}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'சுயவிவரத்தை மூடு' : 'Close pandit profile'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#7A2E1E] border border-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] hover:border-[#FF7A59] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 space-y-7">
          {/* Two-Column Hero */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="relative rounded-xl overflow-hidden border border-[#D9A18B] bg-[#F4E4DC] aspect-[4/3] shadow-sm">
                {!imgBroken ? (
                  <img
                    src={pandit.photo}
                    alt={`${pandit.nameTa} — ${pandit.designationEn}`}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={() => setImgBroken(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <User className="w-14 h-14 text-[#6B3A24] mb-2" />
                    <span className="font-heading font-bold text-[#3B1F14]">{pandit.nameTa}</span>
                  </div>
                )}

                {pandit.verified && (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FFF8F2]/95 border border-[#D9A18B] text-[#3B1F14] text-[11px] font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5 text-[#7A2E1E]" />
                    <span>{language === 'ta' ? 'சரிபார்க்கப்பட்ட பண்டிதர்' : 'Verified Pandit'}</span>
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#3B1F14] tabular-nums whitespace-nowrap">
                  <Star className="w-4 h-4 text-[#FF7A59] fill-[#FF7A59] shrink-0" />
                  <span>{pandit.rating.toFixed(1)} / 5.0</span>
                  <span className="text-[#6B3A24] font-normal">
                    ({pandit.reviewCount} {language === 'ta' ? 'மதிப்புரைகள்' : 'reviews'})
                  </span>
                </div>
                <span className="font-semibold text-[#7A2E1E] tabular-nums whitespace-nowrap">
                  {language === 'ta' ? pandit.consultationFeeTa : pandit.consultationFeeEn}
                </span>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1 pb-3 border-b border-[#D9A18B]">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B1F14]">
                  {pandit.nameTa}
                </h3>
                <p className="text-sm font-medium text-[#A67B5B]">{pandit.nameEn}</p>
                <p className="text-sm font-semibold text-[#7A2E1E]">
                  {language === 'ta' ? pandit.designationTa : pandit.designationEn}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="space-y-0.5">
                  <dt className="text-[#7A2E1E] font-medium">
                    {language === 'ta' ? 'அனுபவம்' : 'Experience'}
                  </dt>
                  <dd className="font-semibold text-[#3B1F14] tabular-nums">
                    {language === 'ta' ? pandit.experienceLabelTa : pandit.experienceLabelEn}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[#7A2E1E] font-medium">
                    {language === 'ta' ? 'கிடைக்கும் நிலை' : 'Availability'}
                  </dt>
                  <dd className="font-semibold text-[#3B1F14] flex items-center gap-1.5">
                    {isAvailableToday ? (
                      <CheckCircle2 className="w-4 h-4 text-[#FF7A59] shrink-0" />
                    ) : (
                      <Calendar className="w-4 h-4 text-[#7A2E1E] shrink-0" />
                    )}
                    <span className="text-[#3B1F14]">
                      {language === 'ta' ? pandit.availabilityLabelTa : pandit.availabilityLabelEn}
                    </span>
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[#7A2E1E] font-medium">
                    {language === 'ta' ? 'சேவை பகுதி' : 'Service Area'}
                  </dt>
                  <dd className="font-semibold text-[#6B3A24] flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0 mt-0.5" />
                    <span>{language === 'ta' ? pandit.serviceAreaTa : pandit.serviceAreaEn}</span>
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[#7A2E1E] font-medium">
                    {language === 'ta' ? 'தெரிந்த மொழிகள்' : 'Languages Known'}
                  </dt>
                  <dd className="font-semibold text-[#6B3A24] flex items-center gap-1.5">
                    <Languages className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                    <span>{langs.join(' · ')}</span>
                  </dd>
                </div>
              </dl>

              <div className="pt-2 border-t border-[#D9A18B]/70 space-y-1.5">
                <p className="text-xs font-semibold text-[#7A2E1E]">
                  {language === 'ta' ? 'வேத மரபு & பயிற்சி' : 'Vedic Lineage'}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#3B1F14] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#FF7A59] shrink-0" />
                  <span>{language === 'ta' ? pandit.vedicLineageTa : pandit.vedicLineageEn}</span>
                </p>
              </div>

              <p className="text-sm text-[#6B3A24] leading-relaxed max-w-prose">
                {language === 'ta' ? pandit.bioTa : pandit.bioEn}
              </p>

              {/* Specializations Grid */}
              <div className="pt-2 border-t border-[#D9A18B]/70 space-y-2">
                <h4 className="text-xs font-bold text-[#7A2E1E]">
                  {language === 'ta' ? 'நடத்தும் முக்கிய பூஜைகள் & ஹோமங்கள்' : 'Pooja & Homam Specializations'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-[#3B1F14]">
                  {specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] flex items-center gap-1.5"
                    >
                      <span className="text-[#FF7A59] shrink-0" aria-hidden="true">
                        ·
                      </span>
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookPooja(pandit)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#FFF8F2]" />
                  <span>
                    {language === 'ta'
                      ? `${pandit.nameTa} மூலம் பூஜை முன்பதிவு செய்க`
                      : `Book Pooja with ${pandit.nameEn}`}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Devotee Reviews */}
          {pandit.reviews.length > 0 && (
            <div className="pt-6 border-t border-[#D9A18B] space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-heading font-bold text-[#3B1F14]">
                  {language === 'ta' ? 'பக்தர்களின் அனுபவங்கள் & மதிப்புரைகள்' : 'Devotee Testimonials & Reviews'}
                </h4>
                <span className="text-xs font-medium text-[#6B3A24] tabular-nums">
                  ★ {pandit.rating.toFixed(1)} · {pandit.reviewCount}{' '}
                  {language === 'ta' ? 'மதிப்புரைகள்' : 'verified reviews'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pandit.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div>
                        <p className="font-bold text-[#3B1F14]">{rev.reviewerName}</p>
                        <p className="text-[#A67B5B]">
                          {language === 'ta' ? rev.cityTa : rev.cityEn} ·{' '}
                          {language === 'ta' ? rev.poojaTa : rev.poojaEn}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 font-bold text-[#3B1F14] tabular-nums">
                        <Star className="w-3.5 h-3.5 text-[#FF7A59] fill-[#FF7A59]" />
                        {rev.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed">
                      “{language === 'ta' ? rev.commentTa : rev.commentEn}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
