import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  MapPin,
  Send,
  User,
  X,
} from 'lucide-react';
import { Language, PoojaPanditProfile } from '../types';
import {
  PANDIT_POOJA_TYPES,
  POOJA_PANDITS,
  POOJA_TIME_SLOTS,
} from '../data/poojaPanditsData';
import { validatePanditBookingForm } from '../utils/panditLogic';

interface PanditBookingModalProps {
  pandit: PoojaPanditProfile | null;
  language: Language;
  onClose: () => void;
}

export const PanditBookingModal: React.FC<PanditBookingModalProps> = ({
  pandit,
  language,
  onClose,
}) => {
  const [selectedPanditId, setSelectedPanditId] = useState<string>('');
  const [poojaType, setPoojaType] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>(POOJA_TIME_SLOTS[0].key);
  const [devoteeName, setDevoteeName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [gothramNakshatra, setGothramNakshatra] = useState<string>('');
  const [samagriByPandit, setSamagriByPandit] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (!pandit) return;
    setSelectedPanditId(pandit.id);
    setPoojaType(pandit.specializationsTa[0] || 'கணபதி ஹோமம்');
    setPreferredDate('');
    setTimeSlot(POOJA_TIME_SLOTS[0].key);
    setDevoteeName('');
    setPhone('');
    setAddress('');
    setGothramNakshatra('');
    setSamagriByPandit(true);
    setErrorMsg(null);
    setBookingRef(null);
  }, [pandit?.id]);

  useEffect(() => {
    if (!pandit) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [pandit, onClose]);

  if (!pandit) return null;

  const currentPandit =
    POOJA_PANDITS.find((p) => p.id === selectedPanditId) || pandit;

  const poojaOptions = PANDIT_POOJA_TYPES.filter((p) => p.key !== 'all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validatePanditBookingForm({
      panditId: currentPandit.id,
      poojaType,
      preferredDate,
      devoteeName,
      phone,
      address,
    });

    if (!result.valid) {
      if (result.errorField === 'preferredDate') {
        setErrorMsg(
          language === 'ta'
            ? 'தயவுசெய்து பூஜைக்கான விருப்பத் தேதியைத் தேர்ந்தெடுக்கவும்.'
            : 'Please select your preferred Pooja date.'
        );
      } else if (result.errorField === 'devoteeName') {
        setErrorMsg(
          language === 'ta'
            ? 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.'
            : 'Please enter your full name.'
        );
      } else if (result.errorField === 'phone') {
        setErrorMsg(
          language === 'ta'
            ? 'தயவுசெய்து செல்லுபடியாகும் தொலைபேசி / வாட்ஸ்அப் எண்ணை உள்ளிடவும்.'
            : 'Please enter a valid 10-digit phone or WhatsApp number.'
        );
      } else {
        setErrorMsg(
          language === 'ta'
            ? 'பூஜை நடைபெறும் இல்லம் அல்லது பகுதி முகவரியை உள்ளிடவும்.'
            : 'Please enter the ceremony address / locality.'
        );
      }
      return;
    }

    setErrorMsg(null);
    const code = `AAN-${currentPandit.location.slice(0, 3).toUpperCase()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setBookingRef(code);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pandit-booking-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#F4E4DC] border-b border-[#D9A18B]">
          <div>
            <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
              {language === 'ta' ? 'இல்லப் பூஜை & ஹோம முன்பதிவு' : 'Home Pooja & Homam Booking'}
            </p>
            <h2
              id="pandit-booking-dialog-title"
              className="text-lg sm:text-xl font-heading font-bold text-[#3B1F14]"
            >
              {language === 'ta' ? 'பூஜை முன்பதிவு படிவம்' : 'Book Your Pooja Pandit'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'முன்பதிவு படிவத்தை மூடு' : 'Close booking form'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#7A2E1E] border border-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] hover:border-[#FF7A59] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          {/* Selected Pandit Summary Card */}
          <div className="p-3.5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] flex items-center gap-3.5">
            <img
              src={currentPandit.photo}
              alt={currentPandit.nameTa}
              className="w-14 h-14 rounded-lg object-cover object-top border border-[#D9A18B] shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm sm:text-base font-heading font-bold text-[#3B1F14] truncate">
                  {currentPandit.nameTa}
                </h3>
                {currentPandit.verified && (
                  <BadgeCheck className="w-4 h-4 text-[#7A2E1E] shrink-0" />
                )}
              </div>
              <p className="text-xs text-[#6B3A24] flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                <span>
                  {language === 'ta'
                    ? `${currentPandit.locationTa} · ${currentPandit.experienceLabelTa}`
                    : `${currentPandit.location} · ${currentPandit.experienceLabelEn}`}
                </span>
              </p>
            </div>
          </div>

          {bookingRef ? (
            <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F4E4DC] border border-[#D9A18B] flex items-center justify-center text-[#7A2E1E]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#7A2E1E] tabular-nums">
                  {language === 'ta' ? 'முன்பதிவு எண்:' : 'Booking Reference:'} {bookingRef}
                </p>
                <h3 className="text-xl font-heading font-bold text-[#3B1F14]">
                  {language === 'ta'
                    ? 'பூஜை முன்பதிவு வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!'
                    : 'Pooja Booking Request Confirmed!'}
                </h3>
              </div>
              <p className="text-sm text-[#6B3A24] leading-relaxed max-w-md mx-auto">
                {language === 'ta'
                  ? `நன்றி ${devoteeName}. ${currentPandit.nameTa} (${poojaType}, ${preferredDate}) பூஜைக்கான சுப முகூர்த்தம் மற்றும் பூஜை சாமான்கள் பட்டியல் உங்கள் ${phone} எண்ணிற்கு அனுப்பப்படும்.`
                  : `Thank you, ${devoteeName}. Your request with ${currentPandit.nameEn} for ${poojaType} on ${preferredDate} is logged. Samagri details and confirmation will be shared via ${phone}.`}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-6 py-2 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] cursor-pointer"
              >
                {language === 'ta' ? 'நிறைவு செய்க' : 'Done'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#F4E4DC] border border-[#7A2E1E] text-xs font-semibold text-[#7A2E1E]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="booking-pandit-select"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'பண்டிதர் தேர்வு *' : 'Selected Pandit *'}
                  </label>
                  <select
                    id="booking-pandit-select"
                    value={currentPandit.id}
                    onChange={(e) => setSelectedPanditId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  >
                    {POOJA_PANDITS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {language === 'ta'
                          ? `${p.nameTa} (${p.locationTa})`
                          : `${p.nameEn} (${p.location})`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-pooja-type"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'பூஜை / ஹோம வகை *' : 'Pooja / Homam Type *'}
                  </label>
                  <select
                    id="booking-pooja-type"
                    value={poojaType}
                    onChange={(e) => setPoojaType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  >
                    {poojaOptions.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {language === 'ta' ? opt.labelTa : opt.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'பூஜை நடைபெறும் தேதி *' : 'Preferred Pooja Date *'}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-timeslot"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'சுப முகூர்த்த நேரம்' : 'Preferred Muhurtham Slot'}
                  </label>
                  <select
                    id="booking-timeslot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  >
                    {POOJA_TIME_SLOTS.map((slot) => (
                      <option key={slot.key} value={slot.key}>
                        {language === 'ta' ? slot.labelTa : slot.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="booking-devotee-name"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'உங்கள் முழுப் பெயர் *' : 'Devotee Full Name *'}
                  </label>
                  <input
                    id="booking-devotee-name"
                    type="text"
                    required
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    placeholder={language === 'ta' ? 'எ.கா: கார்த்திக் சுப்பிரமணியம்' : 'e.g. Karthik Subramanian'}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'அலைபேசி / வாட்ஸ்அப் எண் *' : 'Phone / WhatsApp Number *'}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 12345"
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'பூஜை நடைபெறும் முகவரி & நகரம் *' : 'Ceremony Address & City *'}
                  </label>
                  <input
                    id="booking-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      language === 'ta'
                        ? 'எ.கா: மயிலாப்பூர், சென்னை'
                        : 'e.g. Mylapore, Chennai'
                    }
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-gothram"
                    className="block text-xs font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta'
                      ? 'கோத்திரம் & நட்சத்திரம் (விருப்பம்)'
                      : 'Gothram & Nakshatra (Optional)'}
                  </label>
                  <input
                    id="booking-gothram"
                    type="text"
                    value={gothramNakshatra}
                    onChange={(e) => setGothramNakshatra(e.target.value)}
                    placeholder={language === 'ta' ? 'எ.கா: கௌசிகம், ரோகிணி' : 'e.g. Kousika, Rohini'}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={samagriByPandit}
                  onChange={(e) => setSamagriByPandit(e.target.checked)}
                  className="w-4 h-4 accent-[#7A2E1E]"
                />
                <span className="font-medium text-[#3B1F14]">
                  {language === 'ta'
                    ? 'பூஜை சாமான்கள் & ஹோம திரவியங்களையும் பண்டிதர் கொண்டு வர வேண்டும்'
                    : 'Include complete Pooja Samagri & Homam items arranged by Pandit'}
                </span>
              </label>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#6B3A24] hover:border-[#FF7A59] cursor-pointer transition-colors"
                >
                  {language === 'ta' ? 'ரத்து செய்க' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#FFF8F2]" />
                  <span>
                    {language === 'ta' ? 'முன்பதிவை உறுதி செய்க' : 'Confirm Pooja Booking'}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
