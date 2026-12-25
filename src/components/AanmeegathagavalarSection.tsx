import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  AanmeegathagavalarCategory,
  AanmeegathagavalarProfile,
  Language,
} from '../types';
import { AANMEEGATHAGAVALAR_CATEGORIES } from '../data/aanmeegathagavalarData';
import { filterAanmeegathagavalar } from '../utils/aanmeegathagavalarLogic';
import { AanmeegathagavalarCard } from './AanmeegathagavalarCard';
import { AanmeegathagavalarModal } from './AanmeegathagavalarModal';

interface AanmeegathagavalarSectionProps {
  language: Language;
  speakers: AanmeegathagavalarProfile[];
  onOpenSpeakerProfile?: (speakerId: string) => void;
}

export const AanmeegathagavalarSection: React.FC<AanmeegathagavalarSectionProps> = ({
  language,
  speakers,
  onOpenSpeakerProfile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | AanmeegathagavalarCategory
  >('all');
  const [activeSpeakerModal, setActiveSpeakerModal] =
    useState<AanmeegathagavalarProfile | null>(null);

  const filteredSpeakers = useMemo(
    () =>
      filterAanmeegathagavalar(speakers, {
        searchQuery,
        category: selectedCategory,
      }),
    [speakers, searchQuery, selectedCategory]
  );

  const handleViewProfile = (speaker: AanmeegathagavalarProfile) => {
    if (onOpenSpeakerProfile) {
      onOpenSpeakerProfile(speaker.id);
    } else {
      setActiveSpeakerModal(speaker);
    }
  };

  const hasFilters = searchQuery.trim() !== '' || selectedCategory !== 'all';

  return (
    <section
      id="aanmeegathagavalar"
      className="py-16 sm:py-20 bg-[#FFF8F2] border-y border-[#D9A18B] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7A2E1E] font-tamil">
            {language === 'ta'
              ? 'ஆன்மீகச் சொற்பொழிவு & மரபு வழிகாட்டுதல்'
              : 'Traditional Spiritual Wisdom & Guidance'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta'
              ? 'ஆன்மீகத் தகவலாளர்கள்'
              : 'ஆன்மீகத் தகவலாளர்கள் · Aanmeega Thagavalargal'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans leading-relaxed">
            {language === 'ta'
              ? 'ஆன்மீகத் தகவல்கள், திருமுறைச் சிறப்புகள் மற்றும் பாரம்பரிய வழிபாட்டு நெறிகளை பக்தர்களுக்கு வழங்கும் அனுபவம் மிக்க ஆன்மீகத் தகவலாளர்கள்.'
              : 'Dedicated spiritual communicators sharing temple heritage, devotional literature, and timeless spiritual guidance.'}
          </p>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="mb-8 p-4 sm:p-5 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {AANMEEGATHAGAVALAR_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                      isActive
                        ? 'bg-[#7A2E1E] text-[#FFF8F2] border-[#7A2E1E]'
                        : 'bg-[#FFFFFF] text-[#3B1F14] border-[#D9A18B] hover:bg-[#FF7A59] hover:text-[#FFF8F2] hover:border-[#FF7A59]'
                    }`}
                  >
                    {language === 'ta' ? cat.labelTa : cat.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#6B3A24] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={
                  language === 'ta'
                    ? 'ஆன்மீகத் தகவலாளர்கள் தேடல்'
                    : 'Search Aanmeega Thagavalargal'
                }
                placeholder={
                  language === 'ta'
                    ? 'பெயர் அல்லது துறை தேடுக...'
                    : 'Search name or topic...'
                }
                className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FFFFFF] border border-[#D9A18B] text-[#3B1F14] placeholder-[#A67B5B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
              />
            </div>
          </div>

          {/* Count & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#D9A18B]/70 text-xs text-[#6B3A24]">
            <span className="tabular-nums font-medium">
              {language === 'ta'
                ? `${filteredSpeakers.length} ஆன்மீகத் தகவலாளர்கள் காண்பிக்கப்படுகிறார்கள்`
                : `Showing ${filteredSpeakers.length} of ${speakers.length} spiritual communicators`}
            </span>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#7A2E1E] hover:text-[#FF7A59] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FF7A59]" />
                <span>{language === 'ta' ? 'வடிகட்டியை மீட்டமை' : 'Reset Filter'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Compact Uniform Multi-Profile Responsive Grid (1 mobile, 2 tablet, 3-4 desktop) */}
        {filteredSpeakers.length > 0 ? (
          <div
            data-testid="aanmeegathagavalar-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch"
          >
            {filteredSpeakers.map((speaker) => (
              <AanmeegathagavalarCard
                key={speaker.id}
                speaker={speaker}
                language={language}
                onViewProfile={handleViewProfile}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] text-center space-y-3">
            <p className="text-base font-heading font-bold text-[#3B1F14]">
              {language === 'ta'
                ? 'உங்கள் தேடலுக்குப் பொருத்தமான ஆன்மீகத் தகவலாளர் இல்லை'
                : 'No spiritual speakers match your search'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#FFF8F2]" />
              <span>{language === 'ta' ? 'அனைவரையும் காண்க' : 'Show All Speakers'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Fallback Modal if dedicated page callback is omitted */}
      <AanmeegathagavalarModal
        speaker={activeSpeakerModal}
        language={language}
        onClose={() => setActiveSpeakerModal(null)}
      />
    </section>
  );
};
