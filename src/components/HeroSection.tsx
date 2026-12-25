import React from 'react';
import { ArrowRight, Compass, Sparkles, Sun } from 'lucide-react';
import { Language, WebsiteContentMap } from '../types';
import { ASSETS } from '../data/spiritualData';

interface HeroSectionProps {
  language: Language;
  websiteContent?: WebsiteContentMap;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language, websiteContent }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroTagline =
    (language === 'ta'
      ? websiteContent?.hero_tagline?.valueTa
      : websiteContent?.hero_tagline?.valueEn) || 'அருள் · அறிவு · ஆன்மீகம்';
  const heroWelcome =
    language === 'ta'
      ? websiteContent?.hero_welcome?.valueTa || 'அன்புடன் வரவேற்கிறோம்'
      : websiteContent?.hero_welcome?.valueEn || 'Welcome to Ask Aanmeegam';
  const heroTitle =
    language === 'ta'
      ? websiteContent?.hero_title?.valueTa || 'ஆன்மீகத்தின் அற்புத அழகை உணருங்கள்'
      : websiteContent?.hero_title?.valueEn || 'Discover the Beauty of Spirituality';
  const heroDescription =
    language === 'ta'
      ? websiteContent?.hero_description?.valueTa ||
        'ஆன்மீகத்தின் பேரழகு, தொன்மையான தமிழ் மரபுகளின் மெய்யறிவு மற்றும் திருக்கோவில்களின் தெய்வீக வரலாற்றுப் பெட்டகத்தை ஒருங்கே அறிந்திடுங்கள். பஞ்சபூத ஸ்தலங்கள், ஆறுபடை வீடு, விரதங்கள், பூஜைகள், சித்தர்களின் வழிபாடு மற்றும் வழிபாட்டு நெறிகளால் வாழ்வில் நிம்மதியும் நேர்மறை ஆற்றலும் நிறையட்டும்.'
      : websiteContent?.hero_description?.valueEn ||
        'Discover the beauty of spirituality, the wisdom of ancient traditions, and the divine knowledge of Tamil culture. Explore Pancha Bhootha Thalangal, Aarupadai Veedu, festivals, poojas, Sitharalin Vazhipadu, spiritual practices, and sacred traditions that bring peace, positivity, and meaning to everyday life.';
  const heroImage = websiteContent?.hero_image?.imageUrl || ASSETS.heroGopuram;

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-10 pb-16 lg:py-20 bg-[#FFF8F2] text-[#3B1F14] border-b border-[#D9A18B]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headings, description, CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Sacred Tagline Text Kicker */}
            <div className="inline-flex items-center flex-wrap justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-lg border border-[#D9A18B] bg-[#F4E4DC] text-[#3B1F14] text-xs font-semibold max-w-full">
              <Sun className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
              <span className="font-tamil tracking-wide text-[#7A2E1E] shrink-0">
                {heroTagline}
              </span>
              <span className="text-[#A67B5B] hidden xs:inline" aria-hidden="true">·</span>
              <span className="text-[#6B3A24] font-medium hidden xs:inline">
                Grace · Wisdom · Spirituality
              </span>
            </div>

            {/* Sub-heading & Main Heading */}
            <div className="space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#A67B5B]">
                {heroWelcome}
              </p>
              <h1
                className={`font-heading font-bold text-[#3B1F14] break-words text-balance ${
                  language === 'ta'
                    ? 'text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] leading-[1.3]'
                    : 'text-2xl xs:text-3xl sm:text-4xl lg:text-5xl leading-tight'
                }`}
              >
                {heroTitle}
              </h1>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-[#6B3A24] leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0">
              {heroDescription}
            </p>

            {/* Action Buttons: Deep Brown Primary & Rich Chocolate Secondary -> Warm Coral Hover */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full">
              <button
                type="button"
                onClick={() => scrollTo('daily-updates')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-sm transition-colors duration-200 cursor-pointer group whitespace-nowrap"
              >
                <span>{language === 'ta' ? 'ஆன்மீகத்தை அறிய' : 'Explore Spirituality'}</span>
                <ArrowRight className="w-4 h-4 text-[#FFF8F2] transition-transform group-hover:translate-x-1 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('kovilgal')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs sm:text-sm font-semibold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#6B3A24] hover:border-[#FF7A59] shadow-xs transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#FFF8F2] shrink-0" />
                <span>{language === 'ta' ? 'திருக்கோவில்களை காண' : 'Discover Kovilgal'}</span>
              </button>
            </div>

            {/* Cultural Trust Markers */}
            <div className="pt-4 border-t border-[#D9A18B]/60 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 text-xs text-[#6B3A24]">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                <span>{language === 'ta' ? '100,000+ ஆன்மீக அன்பர்கள்' : '100,000+ Devotees'}</span>
              </div>
              <span className="text-[#D9A18B]" aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[#3B1F14] tabular-nums">450+</span>
                <span>{language === 'ta' ? 'ஆலய வழிகாட்டிகள்' : 'Temples Documented'}</span>
              </div>
              <span className="text-[#D9A18B]" aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[#3B1F14] tabular-nums">18</span>
                <span>{language === 'ta' ? 'சித்தர் மரபு' : 'Siddhar Lineage'}</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Quality South Indian Temple Gopuram */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-xl overflow-hidden shadow-lg border-2 border-[#D9A18B] bg-[#3B1F14] group">
                <img
                  src={heroImage}
                  alt="Magnificent South Indian Temple Gopuram in Golden Sunrise"
                  className="w-full h-[280px] xs:h-[340px] sm:h-[420px] lg:h-[460px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Contrast scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F14]/90 via-[#3B1F14]/25 to-transparent pointer-events-none" />

                {/* Floating Divine Inscription Badge */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3.5 sm:p-4 rounded-lg bg-[#3B1F14]/95 border border-[#D9A18B]/70 text-[#FFF8F2] shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs uppercase tracking-wider text-[#FF7A59] font-semibold">
                        {language === 'ta' ? 'புண்ணிய பூமி' : 'Sacred Heritage'}
                      </p>
                      <h3 className="text-sm sm:text-base lg:text-lg font-heading font-bold text-[#FFF8F2] truncate">
                        {language === 'ta' ? 'தென்னாடுடைய சிவனே போற்றி' : 'Sanctuary of Eternal Divinity'}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#F4E4DC] mt-0.5 font-tamil line-clamp-2">
                        {language === 'ta'
                          ? 'எந்நாட்டவர்க்கும் இறைவா போற்றி · கோபுர தரிசனம் கோடி புண்ணியம்'
                          : 'Where ancient stone murmurs the songs of eternal liberation'}
                      </p>
                    </div>
                    <div className="hidden sm:block p-2 rounded-full bg-[#7A2E1E] border border-[#D9A18B]/60 text-[#FF7A59] shrink-0">
                      <Sun className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
