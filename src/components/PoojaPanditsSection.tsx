import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react';
import { Language, PoojaPanditProfile, WebsiteContentMap } from '../types';
import {
  PANDIT_AVAILABILITY_FILTERS,
  PANDIT_LOCATIONS,
  PANDIT_POOJA_TYPES,
  POOJA_PANDITS,
} from '../data/poojaPanditsData';
import { filterPanditProfiles, paginatePandits } from '../utils/panditLogic';
import { getStrictPanditsCategoryTitle } from '../utils/contentRules';
import { PanditCard } from './PanditCard';
import { PanditProfileModal } from './PanditProfileModal';
import { PanditBookingModal } from './PanditBookingModal';

interface PoojaPanditsSectionProps {
  language: Language;
  websiteContent?: WebsiteContentMap;
}

const PAGE_SIZE = 3;

export const PoojaPanditsSection: React.FC<PoojaPanditsSectionProps> = ({
  language,
  websiteContent,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedPoojaType, setSelectedPoojaType] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllPandits, setShowAllPandits] = useState(false);

  const [profileModalPandit, setProfileModalPandit] =
    useState<PoojaPanditProfile | null>(null);
  const [bookingModalPandit, setBookingModalPandit] =
    useState<PoojaPanditProfile | null>(null);

  const filteredPandits = useMemo(
    () =>
      filterPanditProfiles(POOJA_PANDITS, {
        searchQuery,
        location: selectedLocation,
        poojaType: selectedPoojaType,
        availability: selectedAvailability,
      }),
    [searchQuery, selectedLocation, selectedPoojaType, selectedAvailability]
  );

  const { items: visiblePandits, totalPages, safePage } = useMemo(
    () => paginatePandits(filteredPandits, currentPage, PAGE_SIZE, showAllPandits),
    [filteredPandits, currentPage, showAllPandits]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedLocation !== 'all' ||
    selectedPoojaType !== 'all' ||
    selectedAvailability !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLocation('all');
    setSelectedPoojaType('all');
    setSelectedAvailability('all');
    setCurrentPage(1);
  };

  const handleOpenBookingFromProfile = (pandit: PoojaPanditProfile) => {
    setProfileModalPandit(null);
    setBookingModalPandit(pandit);
  };

  const categoryTitle = getStrictPanditsCategoryTitle(
    language === 'ta'
      ? websiteContent?.pandits_category_title?.valueTa
      : websiteContent?.pandits_category_title?.valueEn
  );

  return (
    <section
      id="pooja-pandits"
      className="py-16 sm:py-20 bg-[#FFF8F2] border-t border-[#D9A18B]/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Heading — Strictly "பண்டிதர்கள்" only */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A67B5B] font-tamil">
            {language === 'ta'
              ? 'சாஸ்திர சுத்தமான இல்ல வழிபாடுகள்'
              : 'Verified Vedic Priests & Agamic Acharyas'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {categoryTitle}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans leading-relaxed">
            {language === 'ta'
              ? 'உங்கள் இல்லத்தின் ஆன்மீக நிகழ்வுகளுக்கு அனுபவம் வாய்ந்த பண்டிதர்களைத் தேர்வு செய்யுங்கள்.'
              : 'Select experienced Vedic priests for your home ceremonies and homams.'}
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mb-8 p-4 sm:p-5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] shadow-xs space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            {/* Search by Pandit Name */}
            <div className="lg:col-span-3">
              <label
                htmlFor="pandit-search-input"
                className="block text-[11px] font-semibold text-[#3B1F14] mb-1"
              >
                {language === 'ta' ? 'பண்டிதர் பெயர் தேடல்' : 'Search by Pandit Name'}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#7A2E1E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="pandit-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder={
                    language === 'ta'
                      ? 'பெயர் தேடுக (எ.கா: ராமன்)...'
                      : 'Search name (e.g. Raman)...'
                  }
                  className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] placeholder-[#6B3A24]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>
            </div>

            {/* Filter by Location */}
            <div className="lg:col-span-3">
              <label
                htmlFor="pandit-location-filter"
                className="block text-[11px] font-semibold text-[#3B1F14] mb-1"
              >
                {language === 'ta' ? 'நகரம் / பகுதி' : 'Location / Service Area'}
              </label>
              <select
                id="pandit-location-filter"
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59] cursor-pointer"
              >
                {PANDIT_LOCATIONS.map((loc) => (
                  <option key={loc.key} value={loc.key}>
                    {language === 'ta' ? loc.labelTa : loc.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Pooja Type */}
            <div className="lg:col-span-3">
              <label
                htmlFor="pandit-pooja-filter"
                className="block text-[11px] font-semibold text-[#3B1F14] mb-1"
              >
                {language === 'ta' ? 'பூஜை வகை' : 'Pooja Type'}
              </label>
              <select
                id="pandit-pooja-filter"
                value={selectedPoojaType}
                onChange={(e) => {
                  setSelectedPoojaType(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59] cursor-pointer"
              >
                {PANDIT_POOJA_TYPES.map((pooja) => (
                  <option key={pooja.key} value={pooja.key}>
                    {language === 'ta' ? pooja.labelTa : pooja.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Availability */}
            <div className="lg:col-span-3">
              <label
                htmlFor="pandit-availability-filter"
                className="block text-[11px] font-semibold text-[#3B1F14] mb-1"
              >
                {language === 'ta' ? 'கிடைக்கும் நிலை' : 'Availability'}
              </label>
              <select
                id="pandit-availability-filter"
                value={selectedAvailability}
                onChange={(e) => {
                  setSelectedAvailability(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59] cursor-pointer"
              >
                {PANDIT_AVAILABILITY_FILTERS.map((avail) => (
                  <option key={avail.key} value={avail.key}>
                    {language === 'ta' ? avail.labelTa : avail.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Summary & Quick Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#D9A18B]/60 text-xs text-[#6B3A24]">
            <span className="tabular-nums font-medium">
              {language === 'ta'
                ? `${filteredPandits.length} அனுபவம் வாய்ந்த பண்டிதர்கள் காண்பிக்கப்படுகிறார்கள்`
                : `Showing ${visiblePandits.length} of ${filteredPandits.length} verified Pooja Pandits`}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-[#7A2E1E] hover:text-[#FF7A59] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FF7A59]" />
                <span>{language === 'ta' ? 'வடிகட்டிகளை நீக்குக' : 'Reset Filters'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Pandit Profile Cards Grid: 3 desktop, 2 tablet, 1 mobile */}
        {visiblePandits.length > 0 ? (
          <div
            data-testid="pandits-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {visiblePandits.map((pandit) => (
              <PanditCard
                key={pandit.id}
                pandit={pandit}
                language={language}
                onViewProfile={(item) => setProfileModalPandit(item)}
                onBookPooja={(item) => setBookingModalPandit(item)}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] text-center space-y-3">
            <p className="text-base font-heading font-bold text-[#3B1F14]">
              {language === 'ta'
                ? 'உங்கள் தேடலுக்குப் பொருத்தமான பண்டிதர்கள் இல்லை'
                : 'No Pooja Pandits match the selected filters'}
            </p>
            <p className="text-xs sm:text-sm text-[#6B3A24]">
              {language === 'ta'
                ? 'தயவுசெய்து வேறு இடம் அல்லது பூஜை வகையைத் தேர்ந்தெடுக்கவும்.'
                : 'Try adjusting your location, pooja type, or search query.'}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-[#FFF8F2]" />
              <span>{language === 'ta' ? 'அனைத்தையும் காண்பி' : 'Show All Pandits'}</span>
            </button>
          </div>
        )}

        {/* Pagination & View All Pandits Bar */}
        {filteredPandits.length > PAGE_SIZE && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#D9A18B]/60">
            {!showAllPandits ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label={language === 'ta' ? 'முந்தைய பக்கம்' : 'Previous page'}
                  className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] hover:border-[#FF7A59] hover:bg-[#F4E4DC] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const active = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`min-h-[42px] min-w-[42px] px-3 rounded-lg text-xs sm:text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7A2E1E] text-[#FFF8F2] border border-[#7A2E1E]'
                          : 'bg-[#FFFFFF] text-[#3B1F14] border border-[#D9A18B] hover:border-[#FF7A59] hover:bg-[#F4E4DC]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label={language === 'ta' ? 'அடுத்த பக்கம்' : 'Next page'}
                  className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] hover:border-[#FF7A59] hover:bg-[#F4E4DC] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <p className="text-xs sm:text-sm font-medium text-[#3B1F14] tabular-nums">
                {language === 'ta'
                  ? `அனைத்து ${filteredPandits.length} பண்டிதர்களும் காண்பிக்கப்படுகிறார்கள்`
                  : `Viewing all ${filteredPandits.length} Pandits`}
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                setShowAllPandits((prev) => !prev);
                setCurrentPage(1);
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#6B3A24] hover:border-[#FF7A59] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Users className="w-4 h-4 text-[#FFF8F2]" />
              <span>
                {showAllPandits
                  ? language === 'ta'
                    ? 'பக்க வாரியாகக் காண்க (3)'
                    : 'Show Paginated View (3 per page)'
                  : language === 'ta'
                  ? `அனைத்து பண்டிதர்களையும் காண்க (${filteredPandits.length})`
                  : `View All Pandits (${filteredPandits.length})`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Detailed Profile Modal */}
      <PanditProfileModal
        pandit={profileModalPandit}
        language={language}
        onClose={() => setProfileModalPandit(null)}
        onBookPooja={handleOpenBookingFromProfile}
      />

      {/* Pooja Booking Form Modal */}
      <PanditBookingModal
        pandit={bookingModalPandit}
        language={language}
        onClose={() => setBookingModalPandit(null)}
      />
    </section>
  );
};
