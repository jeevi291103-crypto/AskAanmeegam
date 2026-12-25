import React, { useState, useEffect } from 'react';
import { X, Clock, CheckCircle2, Flame, Send } from 'lucide-react';
import { Language, PoojaiCategoryItem } from '../types';
import { validateEnquiryForm } from '../utils/poojaiLogic';

interface PoojaiCategoryModalProps {
  category: PoojaiCategoryItem | null;
  language: Language;
  onClose: () => void;
}

export const PoojaiCategoryModal: React.FC<PoojaiCategoryModalProps> = ({
  category,
  language,
  onClose,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    setImgFailed(false);
    setShowBooking(false);
    setSubmitted(false);
    setErrorMsg(null);
    setFormState({ name: '', phone: '', message: '' });
  }, [category?.id]);

  useEffect(() => {
    if (!category) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [category, onClose]);

  if (!category) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateEnquiryForm(formState);
    if (!res.valid) {
      setErrorMsg(
        language === 'ta'
          ? 'பெயர், செல்லுபடியாகும் தொலைபேசி எண் மற்றும் சங்கல்ப விவரத்தை உள்ளிடவும்.'
          : 'Please provide your name, valid phone number, and pooja details.'
      );
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="poojai-category-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative h-52 sm:h-64 bg-[#F4E4DC] overflow-hidden">
          {!imgFailed ? (
            <img
              src={category.image}
              alt={language === 'ta' ? category.titleTa : category.titleEn}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4E4DC] to-[#FFF8F2]">
              <Flame className="w-12 h-12 text-[#7A2E1E] mb-2" />
              <span className="font-heading font-bold text-[#7A2E1E]">
                {language === 'ta' ? category.titleTa : category.titleEn}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F14]/80 via-[#3B1F14]/30 to-transparent pointer-events-none" />

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'மூடு' : 'Close category details'}
            className="absolute top-3 right-3 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#3B1F14]/90 border border-[#D9A18B] text-[#FFF8F2] hover:bg-[#FF7A59] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-[#FFF8F2]">
            <p className="text-xs font-medium text-[#F4E4DC] font-tamil">
              {language === 'ta' ? category.subtitleTa : category.subtitleEn}
            </p>
            <h3
              id="poojai-category-dialog-title"
              className="text-xl sm:text-2xl font-heading font-bold text-[#FFF8F2]"
            >
              {language === 'ta' ? category.titleTa : category.titleEn}
            </h3>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-5 sm:p-7 space-y-5">
          <p className="text-sm sm:text-base text-[#3B1F14]/90 leading-relaxed">
            {language === 'ta' ? category.descriptionTa : category.descriptionEn}
          </p>

          <div className="p-3.5 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] flex items-start gap-2.5 text-xs sm:text-sm">
            <Clock className="w-4 h-4 text-[#7A2E1E] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#7A2E1E]">
                {language === 'ta' ? 'உகந்த நேரம்: ' : 'Auspicious Timing: '}
              </span>
              <span className="text-[#3B1F14]">
                {language === 'ta' ? category.idealTimingTa : category.idealTimingEn}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-heading font-bold text-[#7A2E1E]">
              {language === 'ta' ? 'முக்கிய வழிபாட்டு முறைகள்' : 'Key Sacred Rituals'}
            </h4>
            <ul className="space-y-2 text-sm text-[#3B1F14]/90">
              {(language === 'ta' ? category.ritualsTa : category.ritualsEn).map((ritual, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-xs font-semibold text-[#FF7A59] mt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{ritual}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking / Enquiry Toggle */}
          {!showBooking ? (
            <div className="pt-3 border-t border-[#D9A18B] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowBooking(true)}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] cursor-pointer transition-colors"
              >
                <Flame className="w-4 h-4 text-[#F4E4DC]" />
                <span>
                  {language === 'ta'
                    ? 'இந்த பூஜைக்கு முன்பதிவு / வினவல் செய்க'
                    : 'Request Poojai Sankalpam'}
                </span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium text-[#3B1F14] bg-[#F4E4DC] hover:bg-[#D9A18B] border border-[#D9A18B] cursor-pointer transition-colors"
              >
                {language === 'ta' ? 'மூடு' : 'Close'}
              </button>
            </div>
          ) : submitted ? (
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#7A2E1E] shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-[#7A2E1E]">
                  {language === 'ta'
                    ? 'பூஜை வினவல் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!'
                    : 'Poojai request registered successfully!'}
                </p>
                <p className="text-xs text-[#6B3A24] mt-1">
                  {language === 'ta'
                    ? 'ஆன்மீக வழிகாட்டிகள் உங்களை விரைவில் தொடர்பு கொண்டு சுப முகூர்த்த நேரம் வழங்குவார்கள்.'
                    : 'Our temple coordinators will contact you with auspicious timings and samagri details.'}
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-4 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] space-y-3"
              noValidate
            >
              {errorMsg && (
                <p className="text-xs font-medium text-[#7A2E1E] bg-[#FFFFFF] p-2.5 rounded border border-[#FF7A59]">
                  {errorMsg}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cat-name"
                    className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                  >
                    {language === 'ta' ? 'பெயர் *' : 'Name *'}
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cat-phone"
                    className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                  >
                    {language === 'ta' ? 'தொலைபேசி *' : 'Phone *'}
                  </label>
                  <input
                    id="cat-phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="cat-msg"
                  className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                >
                  {language === 'ta' ? 'நட்சத்திரம் & தேதி குறிப்பு *' : 'Nakshatra & Preferred Date *'}
                </label>
                <textarea
                  id="cat-msg"
                  rows={2}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBooking(false)}
                  className="px-4 py-2 text-xs font-medium text-[#3B1F14] bg-[#FFFFFF] hover:bg-[#D9A18B]/35 border border-[#D9A18B] rounded-lg cursor-pointer transition-colors"
                >
                  {language === 'ta' ? 'ரத்து' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-[#F4E4DC]" />
                  <span>{language === 'ta' ? 'முன்பதிவு அனுப்புக' : 'Submit Request'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
