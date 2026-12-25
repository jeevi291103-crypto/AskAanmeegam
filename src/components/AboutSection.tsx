import React from 'react';
import { Sun, Heart, BookOpen } from 'lucide-react';
import { Language, WebsiteContentMap } from '../types';
import { ASSETS } from '../data/spiritualData';

interface AboutSectionProps {
  language: Language;
  websiteContent?: WebsiteContentMap;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language, websiteContent }) => {
  const aboutTitleTa = websiteContent?.about_title?.valueTa || 'ஆஸ்க் ஆன்மீகம் பற்றி';
  const aboutTitleEn = websiteContent?.about_title?.valueEn || 'About Ask Aanmeegam';
  const aboutQuoteTa =
    websiteContent?.about_description?.valueTa ||
    '"பாரம்பரிய ஆன்மீக அறிவையும், நமது முன்னோர்களின் வாழ்க்கை நெறிகளையும் நவீன தலைமுறையினருக்கு எளிமையாகவும் தூய்மையாகவும் கொண்டு சேர்ப்பதே எங்கள் பிரதான லட்சியம்."';
  const aboutDescEn =
    websiteContent?.about_description?.valueEn ||
    'Ask Aanmeegam is a platform dedicated to sharing the richness of Indian spirituality, Tamil traditions, temple heritage, and ancient wisdom.';
  const aboutImage = websiteContent?.about_description?.imageUrl || ASSETS.heroGopuram;

  const pillars = [
    {
      title: 'அருள் (Divine Grace)',
      titleTa: 'அருள்',
      subtitle: 'Surrender & Inner Peace',
      description:
        'Fostering deep devotional connection with the divine presence through temple worship, daily prayers, and sacred sanctification.',
      descriptionTa:
        'ஆலய வழிபாடு, கூட்டுப் பிரார்த்தனைகள் மற்றும் ஆன்மீக அர்ப்பணிப்பின் மூலம் மனத்தூய்மையையும் இறையருளையும் பெறுதல்.',
      icon: Sun,
    },
    {
      title: 'அறிவு (Divine Wisdom)',
      titleTa: 'அறிவு',
      subtitle: 'Siddhar Sciences & Philosophy',
      description:
        'Preserving and deciphering ancient Tamil Siddhar wisdom, Vedic principles, and the astronomical science behind festivals.',
      descriptionTa:
        'சித்தர்களின் மெய்ஞ்ஞானம், வேத நெறிகள் மற்றும் பண்டிகைகளின் பின்னணியில் உள்ள வானியல், அறிவியல் உண்மைகளை அறிதல்.',
      icon: BookOpen,
    },
    {
      title: 'ஆன்மீகம் (Spiritual Living)',
      titleTa: 'ஆன்மீகம்',
      subtitle: 'Righteous Conduct & Harmony',
      description:
        'Translating spiritual teachings into peaceful, compassionate, and meaningful daily living that uplifts families and society.',
      descriptionTa:
        'ஆன்மீக நெறிகளை அன்றாட வாழ்வில் பின்பற்றி, அமைதியான, தர்ம சிந்தனையுடன் கூடிய உன்னத வாழ்வை அமைத்துக்கொள்ளுதல்.',
      icon: Heart,
    },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-[#F4E4DC] border-t border-[#D9A18B]/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Organization Story and Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase font-semibold tracking-widest text-[#7A2E1E] font-tamil">
                {language === 'ta' ? 'எங்கள் நோக்கம் & பண்பாடு' : 'Our Sacred Mission & Lineage'}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
                {language === 'ta' ? aboutTitleTa : aboutTitleEn}
              </h2>
              <div className="w-16 h-0.5 bg-[#FF7A59] my-3" />
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#3B1F14] font-sans leading-relaxed">
              <p className="text-[#6B3A24]">{aboutDescEn}</p>
              <p className="text-sm sm:text-base text-[#6B3A24]">
                Our mission is to make spiritual knowledge accessible to everyone through
                meaningful content, educational programs, and digital experiences.
              </p>
              {language === 'ta' && (
                <p className="text-sm sm:text-base font-tamil text-[#3B1F14] p-4 bg-[#FFF8F2] rounded-xl border border-[#D9A18B]">
                  {aboutQuoteTa}
                </p>
              )}
            </div>

            {/* Three Divine Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-2 shadow-xs"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#7A2E1E] text-[#FFF8F2] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#FF7A59]" />
                    </div>
                    <h3 className="text-sm font-heading font-bold text-[#3B1F14]">
                      {language === 'ta' ? p.titleTa : p.title}
                    </h3>
                    <p className="text-xs text-[#6B3A24] leading-relaxed font-sans">
                      {language === 'ta' ? p.descriptionTa : p.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Trust Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#D9A18B] shadow-xl bg-[#3B1F14] group">
              <img
                src={aboutImage}
                alt="Ask Aanmeegam Spiritual Center"
                className="w-full h-80 sm:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F14]/85 via-[#3B1F14]/30 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-[#3B1F14]/95 border border-[#D9A18B] text-[#FFF8F2] shadow-lg space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#7A2E1E] text-[#FF7A59] border border-[#D9A18B] flex items-center justify-center font-bold">
                    ॐ
                  </div>
                  <div>
                    <h4 className="text-base font-heading font-bold text-[#FFF8F2]">
                      Ask Aanmeegam
                    </h4>
                    <p className="text-xs text-[#FF7A59] font-tamil font-semibold">
                      அருள் · அறிவு · ஆன்மீகம்
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#D9A18B]/35 grid grid-cols-2 gap-2 text-xs text-[#F4E4DC]">
                  <div>
                    <span className="block text-[#FF7A59] font-bold text-sm tabular-nums">450+</span>
                    <span>Temples Explored</span>
                  </div>
                  <div>
                    <span className="block text-[#FF7A59] font-bold text-sm tabular-nums">100K+</span>
                    <span>Active Community</span>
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
