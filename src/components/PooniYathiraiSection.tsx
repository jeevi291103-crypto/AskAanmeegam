import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  Phone,
  Route,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { Language, SpiritualTripItem } from '../types';
import { SPIRITUAL_TRIPS } from '../data/spiritualData';
import { RECENT_DEC_2026_YATHIRAI } from '../data/pooniYathiraiData';

interface PooniYathiraiSectionProps {
  language: Language;
}

export const PooniYathiraiSection: React.FC<PooniYathiraiSectionProps> = ({ language }) => {
  const [selectedTrip, setSelectedTrip] = useState<SpiritualTripItem | null>(null);
  const [showEventDetails, setShowEventDetails] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);
  const [yatriForm, setYatriForm] = useState({
    name: '',
    phone: '',
    passengers: '2',
    boardingCity: 'Chennai',
  });

  const event = RECENT_DEC_2026_YATHIRAI;

  useEffect(() => {
    if (!showEventDetails && !selectedTrip) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowEventDetails(false);
        setSelectedTrip(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showEventDetails, selectedTrip]);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!yatriForm.name || !yatriForm.phone) return;
    setEnquirySent(true);
  };

  const closeDialog = () => {
    setSelectedTrip(null);
    setEnquirySent(false);
    setYatriForm({ name: '', phone: '', passengers: '2', boardingCity: 'Chennai' });
  };

  return (
    <section
      id="poonitha-yathirai"
      className="py-16 sm:py-20 bg-[#FFF8F2] border-b border-[#D9A18B] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <p className="text-xs uppercase font-semibold tracking-widest text-[#7A2E1E] font-tamil">
            {language === 'ta' ? 'சிறப்பு ஆன்மீகப் பயண வழிகாட்டி' : 'Sacred Pilgrimage Yatras'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta' ? 'புனித யாத்திரை' : 'புனித யாத்திரை · Poonitha Yathirai'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans leading-relaxed">
            {language === 'ta'
              ? 'அனுபவம் வாய்ந்த ஆன்மீக அறிஞர்களின் வழிகாட்டலுடன், தூய சாத்விக உணவு மற்றும் பாதுகாப்பான பயண ஏற்பாடுகளுடன் கூடிய தெய்வீக புனித யாத்திரைகள்.'
              : 'Embark on sacred Poonitha Yathirai journeys across holy shrines with comfortable travel arrangements, satvik vegetarian meals, and devotional discourses.'}
          </p>
        </div>

        {/* FEATURED RECENTLY COMPLETED JOURNEY – DECEMBER 06, 2026 (STRICTLY ONE IMAGE) */}
        <div
          data-testid="recent-yathirai-dec-2026"
          className="mb-14 sm:mb-16 rounded-2xl bg-[#FFFFFF] border border-[#D9A18B] shadow-sm overflow-hidden"
        >
          {/* Top Subtle Ribbon */}
          <div className="px-5 sm:px-8 py-3 bg-[#F4E4DC] text-[#3B1F14] border-b border-[#D9A18B] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-[#7A2E1E]">
              <CheckCircle2 className="w-4 h-4 text-[#FF7A59] shrink-0" />
              <span>Recently Completed Yathirai</span>
            </span>
            <span className="text-[#6B3A24] font-semibold tabular-nums">
              {language === 'ta' ? '06 டிசம்பர் 2026 · 06 December 2026' : '06 December 2026'}
            </span>
          </div>

          <div className="px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-3 text-center border-b border-[#D9A18B]/70 bg-[#FFFFFF]">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-heading font-bold text-[#3B1F14] font-tamil">
              {language === 'ta'
                ? event.sectionTitleTa || '🌺 சமீபத்திய ஆன்மீகப் பயணம் 🌺'
                : event.sectionTitleEn || '🌺 Recent Spiritual Journey 🌺'}
            </h3>
          </div>

          <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Single Prominent Clickable Image (No Duplicates) */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setShowEventDetails(true)}
                className="group relative block w-full rounded-2xl overflow-hidden border border-[#D9A18B] bg-[#FFF8F2] shadow-[0_12px_32px_rgba(122,46,30,0.12)] hover:shadow-xl hover:border-[#FF7A59] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A59]"
                aria-label={
                  language === 'ta'
                    ? 'ஸ்ரீ ஐஸ்வர்ய மகாலட்சுமி தரிசனம் நிகழ்ச்சி விவரங்களைக் காண்க'
                    : 'Open Sri Aishwarya Mahalakshmi Darshan event details'
                }
              >
                <div className="aspect-square w-full flex items-center justify-center bg-[#FFFFFF]">
                  <img
                    src={event.posterImage}
                    alt={`${event.titleTa} — 06 December 2026`}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7A2E1E]/95 border border-[#D9A18B] text-[#FFF8F2] text-xs font-semibold shadow-sm">
                  <ZoomIn className="w-3.5 h-3.5 text-[#FF7A59]" />
                  <span>{language === 'ta' ? 'முழு விவரம் காண்க' : 'View Event Details'}</span>
                </span>
              </button>
            </div>

            {/* Right Column: Official Event Information */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2 pb-4 border-b border-[#D9A18B]/70">
                <p className="text-xs sm:text-sm font-bold text-[#7A2E1E] font-tamil tracking-wide">
                  {language === 'ta' ? event.programHeadingTa : event.programHeadingEn}
                </p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#3B1F14] leading-snug text-balance">
                  {language === 'ta' ? event.titleTa : event.titleEn}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#6B3A24] font-tamil">
                  {language === 'ta' ? event.subtitleTa : event.subtitleEn}
                </p>
              </div>

              {/* Exact Travel & Darshan Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] space-y-1">
                  <span className="text-xs font-semibold text-[#7A2E1E] block font-tamil">
                    📅 {language === 'ta' ? event.travelDateLabelTa : event.travelDateLabelEn}
                  </span>
                  <p className="text-sm font-bold text-[#3B1F14] font-tamil tabular-nums">
                    {language === 'ta' ? event.travelDateTa : event.travelDateEn}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] space-y-1">
                  <span className="text-xs font-semibold text-[#7A2E1E] block font-tamil">
                    📅 {language === 'ta' ? event.darshanDateLabelTa : event.darshanDateLabelEn}
                  </span>
                  <p className="text-sm font-bold text-[#3B1F14] font-tamil tabular-nums">
                    {language === 'ta' ? event.darshanDateTa : event.darshanDateEn}
                  </p>
                </div>
              </div>

              {/* Venue */}
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6B3A24]">
                <MapPin className="w-4 h-4 text-[#FF7A59] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#3B1F14]">
                    {language === 'ta' ? 'இடம்: ' : 'Venue: '}
                  </span>
                  <span className="font-tamil">
                    {language === 'ta' ? event.venueTa : event.venueEn}
                  </span>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-sm text-[#6B3A24] leading-relaxed font-sans max-w-prose">
                {language === 'ta' ? event.shortDescriptionTa : event.shortDescriptionEn}
              </p>

              {/* Key Highlights */}
              <div className="pt-3 border-t border-[#D9A18B]/70 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                  {language === 'ta' ? 'நிகழ்ச்சியின் சிறப்பம்சங்கள்' : 'Journey Highlights'}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#6B3A24]">
                  {(language === 'ta' ? event.highlightsTa : event.highlightsEn).map(
                    (highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#FF7A59] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Action CTA */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowEventDetails(true)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer group/btn"
                >
                  <span>
                    {language === 'ta'
                      ? 'முழு நிகழ்ச்சி விவரம் காண்க'
                      : 'View Full Event Details'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#FFF8F2] transition-transform group-hover/btn:translate-x-0.5" />
                </button>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B3A24] tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-[#FF7A59]" />
                  <span>{event.contacts.join(' | ')}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Subheading for Other Pooni Yathirai Cards */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7 pb-3 border-b border-[#D9A18B]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7A2E1E]">
              {language === 'ta' ? 'பயணத் தொகுப்புகள்' : 'Pilgrimage Batches'}
            </p>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#3B1F14]">
              {language === 'ta'
                ? 'மேலும் புனித யாத்திரை பயணங்கள்'
                : 'More Poonitha Yathirai Journeys'}
            </h3>
          </div>
          <p className="text-xs text-[#6B3A24]">
            {language === 'ta'
              ? 'தற்போதைய, நிறைவடைந்த & வரவிருக்கும் பயணங்கள்'
              : 'Available, completed & upcoming spiritual trips'}
          </p>
        </div>

        {/* 3 Preserved Travel Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SPIRITUAL_TRIPS.map((trip) => {
            const isVisited = trip.type === 'visited';

            return (
              <div
                key={trip.id}
                className="group bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D9A18B] shadow-sm hover:shadow-[0_12px_30px_-10px_rgba(122,46,30,0.16)] hover:border-[#FF7A59] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Trip Image */}
                <div className="relative h-56 overflow-hidden bg-[#F4E4DC]">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F14]/85 via-[#3B1F14]/30 to-transparent pointer-events-none" />

                  {/* Status Label */}
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 text-xs font-bold rounded-md uppercase tracking-wide shadow-sm border bg-[#FFF8F2]/95 text-[#3B1F14] border-[#D9A18B]">
                      {language === 'ta'
                        ? trip.type === 'available'
                          ? 'தற்போது கிடைக்கும் பயணம்'
                          : trip.type === 'visited'
                          ? 'பயணித்து நிறைவடைந்தது'
                          : 'அடுத்து வரவிருக்கும் பயணம்'
                        : trip.type === 'available'
                        ? 'Currently Available'
                        : trip.type === 'visited'
                        ? 'Already Visited'
                        : 'Upcoming Trip'}
                    </span>
                  </div>

                  {/* Route ribbon */}
                  <div className="absolute bottom-3 left-3 right-3 text-[#FFF8F2]">
                    <span className="text-[11px] uppercase tracking-wider text-[#F4E4DC] font-bold block mb-0.5">
                      {trip.nextDate}
                    </span>
                    <h4 className="text-base sm:text-lg font-heading font-bold text-[#FFF8F2] line-clamp-1">
                      {language === 'ta' ? trip.titleTa : trip.title}
                    </h4>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 font-sans text-xs sm:text-sm text-[#6B3A24]">
                    {/* Route detail */}
                    <div className="p-3 bg-[#F4E4DC] rounded-lg border border-[#D9A18B] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#3B1F14] font-semibold">
                        <Route className="w-3.5 h-3.5 text-[#FF7A59]" />
                        <span>{language === 'ta' ? 'பயண வழிப்பாதை:' : 'Yatra Route:'}</span>
                      </div>
                      <p className="text-xs text-[#6B3A24] leading-relaxed font-sans">
                        {language === 'ta' ? trip.routeTa : trip.route}
                      </p>
                    </div>

                    {/* Metadata specs */}
                    <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                      <div className="flex items-center gap-1.5 text-[#6B3A24]">
                        <Calendar className="w-3.5 h-3.5 text-[#FF7A59]" />
                        <span>{trip.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#6B3A24]">
                        <Users className="w-3.5 h-3.5 text-[#FF7A59]" />
                        <span className="truncate">{trip.members}</span>
                      </div>
                    </div>

                    {/* Estimated Cost */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-[#7A2E1E] uppercase font-semibold">
                        {language === 'ta' ? 'உத்தேச கட்டணம்:' : 'Estimated Cost:'}
                      </span>
                      <span className="text-sm font-bold text-[#3B1F14] tabular-nums">
                        {trip.estimatedCost}
                      </span>
                    </div>

                    {/* Key Highlights list */}
                    <ul className="space-y-1.5 pt-2 text-xs text-[#6B3A24]">
                      {(language === 'ta' ? trip.highlightsTa : trip.highlights).map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#FF7A59] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4 border-t border-[#D9A18B]/70">
                    <button
                      type="button"
                      onClick={() => setSelectedTrip(trip)}
                      className="w-full min-h-[42px] py-2.5 px-4 rounded-md text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer border bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] border-[#7A2E1E] hover:border-[#FF7A59]"
                    >
                      {isVisited
                        ? language === 'ta'
                          ? 'அடுத்த முறைக்கு பதிவு செய்க'
                          : 'Notify Me for Next Batch'
                        : language === 'ta'
                        ? 'யாத்திரை விவரம் / முன்பதிவு'
                        : 'Book / Enquire Yatra'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Event Details Modal – December 06, 2026 Pooni Yathirai */}
      {showEventDetails && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recent-yathirai-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={() => setShowEventDetails(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFF8F2] border-2 border-[#D9A18B] shadow-2xl text-[#3B1F14]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F4E4DC] text-[#3B1F14] border-b border-[#D9A18B]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#7A2E1E] font-tamil">
                  {language === 'ta' ? event.badgeTa : event.badgeEn}
                </p>
                <h3
                  id="recent-yathirai-modal-title"
                  className="text-base sm:text-xl font-heading font-bold text-[#3B1F14] truncate"
                >
                  {language === 'ta' ? event.titleTa : event.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEventDetails(false)}
                aria-label={language === 'ta' ? 'மூடு' : 'Close event details'}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#7A2E1E] border border-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] hover:border-[#FF7A59] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Full Original Poster */}
              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-[#D9A18B] bg-[#FFFFFF] shadow-sm">
                  <img
                    src={event.posterImage}
                    alt={`${event.titleTa} — ${event.darshanDateTa}`}
                    className="w-full h-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Complete Programme Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-1.5 pb-4 border-b border-[#D9A18B]">
                  <p className="text-xs sm:text-sm font-bold text-[#7A2E1E] font-tamil">
                    {language === 'ta' ? event.programHeadingTa : event.programHeadingEn}
                  </p>
                  <h4 className="text-xl sm:text-2xl font-heading font-bold text-[#3B1F14]">
                    {language === 'ta' ? event.titleTa : event.titleEn}
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-[#6B3A24] font-tamil">
                    {language === 'ta' ? event.subtitleTa : event.subtitleEn}
                  </p>
                </div>

                {/* Dates & Venue */}
                <dl className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-3 text-xs sm:text-sm">
                  <div className="space-y-0.5">
                    <dt className="text-[#7A2E1E] font-medium font-tamil">
                      📅 {language === 'ta' ? event.travelDateLabelTa : event.travelDateLabelEn}
                    </dt>
                    <dd className="font-bold text-[#3B1F14] font-tamil tabular-nums">
                      {language === 'ta' ? event.travelDateTa : event.travelDateEn}
                    </dd>
                  </div>
                  <div className="pt-2.5 border-t border-[#D9A18B]/70 space-y-0.5">
                    <dt className="text-[#7A2E1E] font-medium font-tamil">
                      📅 {language === 'ta' ? event.darshanDateLabelTa : event.darshanDateLabelEn}
                    </dt>
                    <dd className="font-bold text-[#3B1F14] font-tamil tabular-nums">
                      {language === 'ta' ? event.darshanDateTa : event.darshanDateEn}
                    </dd>
                  </div>
                  <div className="pt-2.5 border-t border-[#D9A18B]/70 space-y-0.5">
                    <dt className="text-[#7A2E1E] font-medium font-tamil">
                      {language === 'ta' ? 'திருக்கோவில் இடம்' : 'Temple Venue'}
                    </dt>
                    <dd className="font-semibold text-[#3B1F14] font-tamil leading-relaxed">
                      {language === 'ta' ? event.venueTa : event.venueEn}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed">
                  {language === 'ta' ? event.shortDescriptionTa : event.shortDescriptionEn}
                </p>

                {/* Special Programmes */}
                <div className="space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                    {language === 'ta' ? 'சிறப்பு நிகழ்ச்சிகள்' : 'Special Programmes'}
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#6B3A24]">
                    {(language === 'ta'
                      ? event.specialProgramsTa
                      : event.specialProgramsEn
                    ).map((prog, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#FF7A59] font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{prog}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlights */}
                <div className="space-y-2 pt-2 border-t border-[#D9A18B]/70">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#7A2E1E]">
                    {language === 'ta'
                      ? 'நிகழ்ச்சியின் சிறப்பம்சங்கள்'
                      : 'Event Arrangements & Highlights'}
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#6B3A24]">
                    {(language === 'ta' ? event.highlightsTa : event.highlightsEn).map(
                      (item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#FF7A59] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {/* Contact Info from Poster */}
                <div className="p-3.5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-[#3B1F14] inline-flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-[#FF7A59]" />
                    <span>{language === 'ta' ? 'தொடர்புக்கு:' : 'Contact:'}</span>
                  </span>
                  <span className="font-bold text-[#7A2E1E] tabular-nums">
                    {event.contacts.join(' | ')}
                  </span>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowEventDetails(false)}
                    className="min-h-[44px] px-6 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
                  >
                    {language === 'ta' ? 'மூடுக' : 'Close Details'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Yatra Enquiry Modal */}
      {selectedTrip && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs"
          onClick={closeDialog}
        >
          <div
            className="bg-[#FFF8F2] rounded-xl max-w-lg w-full p-6 sm:p-8 border-2 border-[#D9A18B] shadow-2xl relative max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeDialog}
              className="absolute top-4 right-4 p-1.5 text-[#FFF8F2] rounded-full bg-[#7A2E1E] border border-[#7A2E1E] hover:bg-[#FF7A59] hover:border-[#FF7A59] transition-colors cursor-pointer"
              aria-label="Close enquiry modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!enquirySent ? (
              <div>
                <span className="text-xs uppercase font-semibold text-[#7A2E1E]">
                  {language === 'ta' ? 'புனித யாத்திரை முன்பதிவு வழிகாட்டி' : 'Poonitha Yathirai Enquiry'}
                </span>
                <h3 className="text-xl font-heading font-bold text-[#3B1F14] mt-1">
                  {language === 'ta' ? selectedTrip.titleTa : selectedTrip.title}
                </h3>
                <p className="text-xs text-[#6B3A24] font-bold mt-1">{selectedTrip.estimatedCost}</p>

                <form onSubmit={handleEnquiry} className="mt-5 space-y-4 font-sans text-xs sm:text-sm">
                  <div>
                    <label className="block font-semibold text-[#3B1F14] mb-1">
                      {language === 'ta' ? 'யாத்திரிகர் பெயர் *' : 'Devotee / Lead Passenger Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={yatriForm.name}
                      onChange={(e) => setYatriForm({ ...yatriForm, name: e.target.value })}
                      placeholder={language === 'ta' ? 'எ.கா: முத்துக்குமாரசாமி' : 'e.g. S. Muthukumar'}
                      className="w-full px-3.5 py-2 rounded border border-[#D9A18B] bg-[#FFFFFF] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#3B1F14] mb-1">
                        {language === 'ta' ? 'அலைபேசி எண் (WhatsApp) *' : 'WhatsApp Number *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={yatriForm.phone}
                        onChange={(e) => setYatriForm({ ...yatriForm, phone: e.target.value })}
                        placeholder="+91 94440 12345"
                        className="w-full px-3.5 py-2 rounded border border-[#D9A18B] bg-[#FFFFFF] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#3B1F14] mb-1">
                        {language === 'ta' ? 'பயணிகள் எண்ணிக்கை' : 'No. of Devotees'}
                      </label>
                      <select
                        value={yatriForm.passengers}
                        onChange={(e) => setYatriForm({ ...yatriForm, passengers: e.target.value })}
                        className="w-full px-3.5 py-2 rounded border border-[#D9A18B] bg-[#FFFFFF] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 Persons</option>
                        <option value="3">3 Persons</option>
                        <option value="4+">Family (4+ Persons)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#3B1F14] mb-1">
                      {language === 'ta' ? 'தொடக்க நகரம்' : 'Boarding City'}
                    </label>
                    <input
                      type="text"
                      value={yatriForm.boardingCity}
                      onChange={(e) => setYatriForm({ ...yatriForm, boardingCity: e.target.value })}
                      className="w-full px-3.5 py-2 rounded border border-[#D9A18B] bg-[#FFFFFF] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-xs transition-all cursor-pointer"
                  >
                    {language === 'ta' ? 'யாத்திரை விவரங்களை பெறுக' : 'Send Yatra Enquiry'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 space-y-3">
                <div className="w-14 h-14 bg-[#F4E4DC] border border-[#D9A18B] rounded-full flex items-center justify-center mx-auto text-[#7A2E1E]">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-heading font-bold text-[#3B1F14]">
                  {language === 'ta' ? 'யாத்திரை கோரிக்கை பெறப்பட்டது!' : 'Yatra Enquiry Received!'}
                </h4>
                <p className="text-sm text-[#6B3A24] font-sans">
                  {language === 'ta'
                    ? `நன்றி ${yatriForm.name}. எங்கள் புனித யாத்திரை ஒருங்கிணைப்பாளர் உங்களை தொடர்பு கொள்வார்.`
                    : `Thank you ${yatriForm.name}. Our Poonitha Yathirai coordinator will share the detailed itinerary shortly.`}
                </p>
                <button
                  type="button"
                  onClick={closeDialog}
                  className="px-6 py-2 rounded bg-[#7A2E1E] text-[#FFF8F2] text-xs font-semibold hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] cursor-pointer transition-colors"
                >
                  {language === 'ta' ? 'நிறைவு செய்க' : 'Close'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
