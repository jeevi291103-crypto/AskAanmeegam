import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, A11y } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight, MapPin, Landmark, ArrowRight, User } from 'lucide-react';
import { GuruProfile, Language } from '../types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface GuruSliderProps {
  gurus: GuruProfile[];
  language: Language;
  onSelectGuru: (guru: GuruProfile) => void;
}

export const GuruSlider: React.FC<GuruSliderProps> = ({
  gurus,
  language,
  onSelectGuru,
}) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [isPaused, setIsPaused] = useState(false);

  const handleMouseEnter = () => {
    setIsPaused(true);
    swiperRef.current?.autoplay?.stop();
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    swiperRef.current?.autoplay?.start();
  };

  if (gurus.length === 0) {
    return (
      <div className="p-10 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] text-center space-y-2">
        <p className="text-base font-heading font-bold text-[#7A2E1E]">
          {language === 'ta'
            ? 'தேர்ந்தெடுக்கப்பட்ட பிரிவில் குருமார்கள் விவரம் இல்லை'
            : 'No Guru profiles matched the selected filter'}
        </p>
        <p className="text-sm text-[#6B3A24]">
          {language === 'ta'
            ? 'அனைத்து ஆன்மீக குருமார்களையும் காண "அனைத்தும்" என்பதைத் தேர்ந்தெடுக்கவும்.'
            : 'Select "All" to view all Aanmeegam Gurus.'}
        </p>
      </div>
    );
  }

  // Duplicate slides only if fewer than 4 items exist after filtering so infinite loop stays seamless
  const loopEnabled = gurus.length > 3;

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-testid="guru-carousel-region"
      data-autoplay-paused={isPaused ? 'true' : 'false'}
    >
      {/* Top Controls Row: Left/Right Arrows & Subtle Direction Caption */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <p className="text-xs sm:text-sm text-[#6B3A24] font-tamil">
          {language === 'ta'
            ? 'கார்டின் மீது கர்சரை வைத்தால் நகர்வு நிற்கும் · சுயவிவரத்தைக் காண கிளிக் செய்யவும்'
            : 'Hover any card to pause · Swipe or use arrows to explore'}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={language === 'ta' ? 'முந்தைய குரு' : 'Previous Guru'}
            className="guru-slider-prev min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-full bg-[#FFFFFF] border border-[#D9A18B] text-[#7A2E1E] hover:bg-[#FF7A59] hover:text-[#FFFFFF] hover:border-[#FF7A59] transition-colors shadow-xs cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={language === 'ta' ? 'அடுத்த குரு' : 'Next Guru'}
            className="guru-slider-next min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-full bg-[#FFFFFF] border border-[#D9A18B] text-[#7A2E1E] hover:bg-[#FF7A59] hover:text-[#FFFFFF] hover:border-[#FF7A59] transition-colors shadow-xs cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Swiper Horizontal Carousel */}
      <Swiper
        key={`${gurus.length}-${language}`}
        modules={[Autoplay, Navigation, Pagination, A11y]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={1}
        slidesPerGroup={1}
        spaceBetween={20}
        speed={750}
        loop={loopEnabled}
        grabCursor={true}
        simulateTouch={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          el: '.guru-slider-pagination',
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: Math.min(2, gurus.length),
            spaceBetween: 22,
          },
          1024: {
            slidesPerView: Math.min(3, gurus.length),
            spaceBetween: 28,
          },
        }}
        className="!pb-4 !pt-2"
      >
        {gurus.map((guru) => {
          const isImgBroken = brokenImages[guru.id];
          return (
            <SwiperSlide key={guru.id} className="!h-auto flex">
              <article
                className="group w-full bg-[#FFFFFF] rounded-xl border border-[#D9A18B] overflow-hidden flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF7A59] hover:shadow-[0_14px_32px_-10px_rgba(59,31,20,0.18)]"
                data-testid={`guru-card-${guru.id}`}
              >
                {/* Guru Portrait */}
                <div className="relative h-64 sm:h-[260px] overflow-hidden bg-[#F4E4DC]">
                  {!isImgBroken ? (
                    <img
                      src={guru.portrait}
                      alt={`${guru.nameEn} - ${guru.titleEn}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [guru.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF8F2] to-[#F4E4DC]">
                      <User className="w-14 h-14 text-[#7A2E1E] mb-2" />
                      <span className="text-sm font-heading font-bold text-[#7A2E1E]">
                        {language === 'ta' ? guru.nameTa : guru.nameEn}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#3B1F14]/60 via-[#3B1F14]/15 to-transparent pointer-events-none" />
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    {/* Specialization Text Kicker */}
                    <p className="text-xs font-semibold text-[#A67B5B] tracking-wide font-tamil">
                      {language === 'ta' ? guru.specializationTa : guru.specializationEn}
                    </p>

                    {/* Guru Name in Tamil & English */}
                    <div>
                      <h3 className="text-base sm:text-lg font-heading font-bold text-[#7A2E1E] leading-snug">
                        {language === 'ta' ? guru.nameTa : guru.nameEn}
                      </h3>
                      <p className="text-xs font-medium text-[#6B3A24] mt-0.5">
                        {language === 'ta' ? guru.nameEn : guru.nameTa}
                      </p>
                    </div>

                    {/* Title / Spiritual Designation */}
                    <p className="text-xs sm:text-sm font-semibold text-[#3B1F14]">
                      {language === 'ta' ? guru.titleTa : guru.titleEn}
                    </p>

                    {/* Organization & Location */}
                    <div className="space-y-1 text-xs text-[#6B3A24] pt-1 border-t border-[#D9A18B]/50">
                      <div className="flex items-start gap-1.5">
                        <Landmark className="w-3.5 h-3.5 text-[#FF7A59] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">
                          {language === 'ta' ? guru.organizationTa : guru.organizationEn}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                        <span>{language === 'ta' ? guru.locationTa : guru.locationEn}</span>
                      </div>
                    </div>

                    {/* Short Biography */}
                    <p className="text-xs sm:text-sm text-[#6B3A24] leading-relaxed line-clamp-3 pt-0.5">
                      {language === 'ta' ? guru.shortBioTa : guru.shortBioEn}
                    </p>
                  </div>

                  {/* View Profile Action */}
                  <div className="pt-2.5 border-t border-[#D9A18B]/50">
                    <button
                      type="button"
                      onClick={() => onSelectGuru(guru)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] transition-colors cursor-pointer group/btn"
                    >
                      <span>{language === 'ta' ? 'சுயவிவரம் காண்க' : 'View Profile'}</span>
                      <ArrowRight className="w-4 h-4 text-[#F4E4DC] transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Pagination Dots */}
      <div className="guru-slider-pagination flex items-center justify-center gap-2 mt-4" />
    </div>
  );
};
