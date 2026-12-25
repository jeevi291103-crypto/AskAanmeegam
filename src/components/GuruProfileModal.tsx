import React, { useState, useEffect } from 'react';
import {
  X,
  MapPin,
  Landmark,
  BookOpen,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  User,
  Sparkles,
} from 'lucide-react';
import { GuruProfile, Language } from '../types';
import { validateEnquiryForm } from '../utils/poojaiLogic';

interface GuruProfileModalProps {
  guru: GuruProfile | null;
  language: Language;
  onClose: () => void;
}

export const GuruProfileModal: React.FC<GuruProfileModalProps> = ({
  guru,
  language,
  onClose,
}) => {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    setSelectedGalleryIndex(0);
    setPortraitFailed(false);
    setShowEnquiryForm(false);
    setEnquirySubmitted(false);
    setEnquiryError(null);
    setFormState({ name: '', phone: '', email: '', message: '' });
  }, [guru?.id]);

  useEffect(() => {
    if (!guru) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guru, onClose]);

  if (!guru) return null;

  const activeGalleryItem = guru.gallery[selectedGalleryIndex] || guru.gallery[0];

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEnquiryForm(formState);
    if (!check.valid) {
      if (check.errorField === 'name') {
        setEnquiryError(
          language === 'ta'
            ? 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.'
            : 'Please enter your full name.'
        );
      } else if (check.errorField === 'phone') {
        setEnquiryError(
          language === 'ta'
            ? 'தயவுசெய்து செல்லுபடியாகும் தொலைபேசி எண்ணை உள்ளிடவும்.'
            : 'Please enter a valid contact phone number.'
        );
      } else {
        setEnquiryError(
          language === 'ta'
            ? 'தயவுசெய்து உங்கள் ஆன்மீக வினவல் அல்லது பூஜை விவரத்தை உள்ளிடவும்.'
            : 'Please enter your spiritual enquiry or pooja details.'
        );
      }
      return;
    }
    setEnquiryError(null);
    setEnquirySubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guru-profile-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F4E4DC]/95 backdrop-blur-sm border-b border-[#D9A18B]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#A67B5B] tracking-wide font-tamil">
              {language === 'ta' ? 'ஆன்மீக குரு சுயவிவரம்' : 'Aanmeegam Guru Profile'}
            </p>
            <h2
              id="guru-profile-dialog-title"
              className="text-base sm:text-xl font-heading font-bold text-[#7A2E1E] truncate"
            >
              {language === 'ta' ? guru.nameTa : guru.nameEn}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'சுயவிவரத்தை மூடு' : 'Close guru profile'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full border border-[#D9A18B] bg-[#FFFFFF] text-[#7A2E1E] hover:bg-[#FF7A59] hover:text-[#FFFFFF] hover:border-[#FF7A59] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Profile Body */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Hero Split: Portrait & Core Biography */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Large Guru Photograph */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-[#D9A18B] bg-[#F4E4DC] shadow-md aspect-[3/4]">
                {!portraitFailed ? (
                  <img
                    src={guru.portrait}
                    alt={`${guru.nameEn} - ${guru.titleEn}`}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF8F2] to-[#F4E4DC]">
                    <User className="w-16 h-16 text-[#7A2E1E] mb-3" />
                    <p className="font-heading font-bold text-[#7A2E1E]">
                      {language === 'ta' ? guru.nameTa : guru.nameEn}
                    </p>
                  </div>
                )}
              </div>
              <p className="mt-2.5 text-xs text-[#6B3A24] text-center font-tamil">
                {language === 'ta' ? guru.organizationTa : guru.organizationEn} ·{' '}
                {language === 'ta' ? guru.locationTa : guru.locationEn}
              </p>
            </div>

            {/* Full Name, Designation, Unboxed Metadata & Full Biography */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2 pb-4 border-b border-[#D9A18B]">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#7A2E1E] leading-snug">
                  {language === 'ta' ? guru.nameTa : guru.nameEn}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#6B3A24]">
                  {language === 'ta' ? guru.nameEn : guru.nameTa}
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#A67B5B]">
                  {language === 'ta' ? guru.titleTa : guru.titleEn}
                </p>
              </div>

              {/* Clean Unboxed Metadata Definition Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm py-1">
                <div className="space-y-0.5">
                  <dt className="text-[#6B3A24] font-medium">
                    {language === 'ta' ? 'மடம் / நிறுவனம்' : 'Madam / Organization'}
                  </dt>
                  <dd className="font-semibold text-[#3B1F14]">
                    {language === 'ta' ? guru.organizationTa : guru.organizationEn}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[#6B3A24] font-medium">
                    {language === 'ta' ? 'இடம்' : 'Location'}
                  </dt>
                  <dd className="font-semibold text-[#3B1F14] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                    <span>{language === 'ta' ? guru.locationTa : guru.locationEn}</span>
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[#6B3A24] font-medium">
                    {language === 'ta' ? 'சிறப்புத் துறை' : 'Specialization'}
                  </dt>
                  <dd className="font-semibold text-[#7A2E1E]">
                    {language === 'ta' ? guru.specializationTa : guru.specializationEn}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[#6B3A24] font-medium">
                    {language === 'ta' ? 'ஆன்மீக சேவை காலம்' : 'Spiritual Service'}
                  </dt>
                  <dd className="font-semibold text-[#3B1F14] tabular-nums">
                    {guru.yearsOfService}
                  </dd>
                </div>
              </dl>

              {/* Detailed Biography */}
              <div className="space-y-2 pt-2 border-t border-[#D9A18B]/50">
                <h4 className="text-sm font-heading font-bold text-[#7A2E1E]">
                  {language === 'ta' ? 'விரிவான வாழ்க்கைக் குறிப்பு' : 'Detailed Biography'}
                </h4>
                <p className="text-sm sm:text-base text-[#3B1F14]/90 leading-relaxed max-w-prose">
                  {language === 'ta' ? guru.fullBioTa : guru.fullBioEn}
                </p>
              </div>

              {/* Spiritual Background & History */}
              <div className="space-y-2 pt-2 border-t border-[#D9A18B]/50">
                <h4 className="text-sm font-heading font-bold text-[#7A2E1E]">
                  {language === 'ta'
                    ? 'ஆன்மீகப் பின்னணி & மரபு வரலாறு'
                    : 'Spiritual Background & Lineage History'}
                </h4>
                <p className="text-sm text-[#3B1F14]/90 leading-relaxed max-w-prose">
                  {language === 'ta' ? guru.spiritualBackgroundTa : guru.spiritualBackgroundEn}
                </p>
              </div>

              {/* Quick Contact & Enquiry Trigger */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowEnquiryForm((prev) => !prev)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-sm transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#F4E4DC]" />
                  <span>
                    {language === 'ta'
                      ? 'குருவிடம் ஆலோசனை / பூஜை வினவல்'
                      : 'Send Spiritual / Pooja Enquiry'}
                  </span>
                </button>
                <a
                  href={`tel:${guru.contactPhone.replace(/\s+/g, '')}`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#3B1F14] bg-[#F4E4DC] hover:bg-[#D9A18B] border border-[#D9A18B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7A2E1E]" />
                  <span className="tabular-nums">{guru.contactPhone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Teachings & Associated Temples Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D9A18B]">
            {/* Teachings & Contributions */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-3">
              <div className="flex items-center gap-2 text-[#7A2E1E]">
                <BookOpen className="w-4 h-4 text-[#FF7A59]" />
                <h4 className="text-base font-heading font-bold">
                  {language === 'ta'
                    ? 'போதனைகள் & ஆன்மீகப் பங்களிப்புகள்'
                    : 'Teachings & Spiritual Contributions'}
                </h4>
              </div>
              <ul className="space-y-2.5 text-sm text-[#3B1F14]/90">
                {(language === 'ta' ? guru.teachingsTa : guru.teachingsEn).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-xs font-semibold text-[#FF7A59] mt-0.5 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Associated Temples / Madams */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-3">
              <div className="flex items-center gap-2 text-[#7A2E1E]">
                <Landmark className="w-4 h-4 text-[#FF7A59]" />
                <h4 className="text-base font-heading font-bold">
                  {language === 'ta'
                    ? 'தொடர்புடைய திருக்கோவில்கள் & மடங்கள்'
                    : 'Associated Temples & Madams'}
                </h4>
              </div>
              <ul className="space-y-2.5 text-sm text-[#3B1F14]/90">
                {(language === 'ta' ? guru.associatedTemplesTa : guru.associatedTemplesEn).map(
                  (temple, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF7A59] mt-1 shrink-0" />
                      <span className="leading-relaxed">{temple}</span>
                    </li>
                  )
                )}
              </ul>
              <div className="pt-2 border-t border-[#D9A18B]/50 text-xs text-[#6B3A24]">
                <span>{language === 'ta' ? 'மின்னஞ்சல்:' : 'Email:'} </span>
                <a
                  href={`mailto:${guru.contactEmail}`}
                  className="text-[#7A2E1E] font-medium hover:text-[#FF7A59] hover:underline"
                >
                  {guru.contactEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Photo Gallery */}
          {guru.gallery.length > 0 && (
            <div className="pt-6 border-t border-[#D9A18B] space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-base sm:text-lg font-heading font-bold text-[#7A2E1E]">
                  {language === 'ta' ? 'ஆன்மீக நிகழ்வு புகைப்படத் தொகுப்பு' : 'Sacred Photo Gallery'}
                </h4>
                <span className="text-xs text-[#6B3A24] tabular-nums">
                  {selectedGalleryIndex + 1} / {guru.gallery.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-8 rounded-xl overflow-hidden border border-[#D9A18B] bg-[#3B1F14] relative aspect-[16/10]">
                  <img
                    src={activeGalleryItem.src}
                    alt={language === 'ta' ? activeGalleryItem.captionTa : activeGalleryItem.captionEn}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-[#3B1F14]/85 via-[#3B1F14]/45 to-transparent">
                    <p className="text-xs sm:text-sm text-[#FFF8F2] font-medium">
                      {language === 'ta'
                        ? activeGalleryItem.captionTa
                        : activeGalleryItem.captionEn}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-4 grid grid-cols-3 md:grid-cols-1 gap-2.5">
                  {guru.gallery.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedGalleryIndex(idx)}
                      className={`group flex items-center gap-3 p-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                        selectedGalleryIndex === idx
                          ? 'border-[#7A2E1E] bg-[#F4E4DC] shadow-xs'
                          : 'border-[#D9A18B] bg-[#FFFFFF] hover:border-[#FF7A59]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={language === 'ta' ? photo.captionTa : photo.captionEn}
                        className="w-full md:w-16 h-16 md:h-12 object-cover rounded shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <span className="hidden md:block text-xs text-[#3B1F14] line-clamp-2 font-medium">
                        {language === 'ta' ? photo.captionTa : photo.captionEn}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Contact / Enquiry Form Panel */}
          {showEnquiryForm && (
            <div className="pt-6 border-t border-[#D9A18B]">
              <div className="p-5 sm:p-6 rounded-xl bg-[#F4E4DC] border border-[#D9A18B]">
                <h4 className="text-base font-heading font-bold text-[#7A2E1E] mb-1">
                  {language === 'ta'
                    ? `${guru.nameTa} — ஆலோசனை வினவல் படிவம்`
                    : `Enquiry for ${guru.nameEn}`}
                </h4>
                <p className="text-xs text-[#6B3A24] mb-4">
                  {language === 'ta'
                    ? 'பூஜை வழிகாட்டுதல், சங்கல்பம் அல்லது சத்சங்க நிகழ்வுகளுக்கான விவரங்களைக் கோரலாம்.'
                    : 'Request guidance for Pooja sankalpam, spiritual consultation, or Satsang schedules.'}
                </p>

                {enquirySubmitted ? (
                  <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#7A2E1E] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-[#7A2E1E]">
                        {language === 'ta'
                          ? 'உங்கள் ஆன்மீக வினவல் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!'
                          : 'Your spiritual enquiry has been received!'}
                      </p>
                      <p className="text-xs text-[#6B3A24] mt-1">
                        {language === 'ta'
                          ? `${guru.organizationTa} அலுவலகப் பிரதிநிதி விரைவில் தொடர்பு கொள்வார்.`
                          : `A coordinator from ${guru.organizationEn} will reach out shortly.`}
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-3" noValidate>
                    {enquiryError && (
                      <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#FF7A59] text-xs font-medium text-[#7A2E1E]">
                        {enquiryError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="guru-enquiry-name"
                          className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                        >
                          {language === 'ta' ? 'உங்கள் பெயர் *' : 'Full Name *'}
                        </label>
                        <input
                          id="guru-enquiry-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder={language === 'ta' ? 'எ.கா: கார்த்திக் சுப்பிரமணியம்' : 'e.g. Karthik Subramanian'}
                          className="w-full px-3 py-2.5 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guru-enquiry-phone"
                          className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                        >
                          {language === 'ta' ? 'தொலைபேசி எண் *' : 'Phone Number *'}
                        </label>
                        <input
                          id="guru-enquiry-phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-3 py-2.5 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guru-enquiry-email"
                          className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                        >
                          {language === 'ta' ? 'மின்னஞ்சல்' : 'Email'}
                        </label>
                        <input
                          id="guru-enquiry-email"
                          type="email"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="devotee@email.com"
                          className="w-full px-3 py-2.5 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="guru-enquiry-msg"
                        className="block text-xs font-semibold text-[#7A2E1E] mb-1"
                      >
                        {language === 'ta' ? 'வினவல் விவரம் *' : 'Enquiry Details *'}
                      </label>
                      <textarea
                        id="guru-enquiry-msg"
                        rows={3}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder={
                          language === 'ta'
                            ? 'பூஜை வகை, நட்சத்திரம் அல்லது ஆலோசனை நேரம் குறித்து எழுதவும்...'
                            : 'Describe the pooja, nakshatra consultation, or satsang enquiry...'
                        }
                        className="w-full px-3 py-2.5 rounded-lg text-sm bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="min-h-[42px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#F4E4DC]" />
                        <span>{language === 'ta' ? 'வினவலை அனுப்புக' : 'Submit Enquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
