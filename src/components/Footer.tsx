import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import { Language } from '../types';
import { ASSETS } from '../data/spiritualData';

interface FooterProps {
  language: Language;
  onNavigateHome?: (sectionHash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onNavigateHome,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterDone(true);
  };

  const scrollTo = (id: string) => {
    if (onNavigateHome) {
      onNavigateHome(id);
      return;
    }
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="pt-16 pb-12 relative bg-[#3B1F14] text-[#FFF8F2] border-t-2 border-[#D9A18B]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center justify-center px-3 py-2 rounded-lg border bg-[#FFF8F2] border-[#D9A18B] max-w-full">
              <img
                src={ASSETS.logo}
                alt="Ask Aanmeegam Brand"
                className="h-[52px] sm:h-[56px] w-auto max-w-full object-contain"
              />
            </div>

            <p className="text-xs uppercase font-semibold tracking-wider font-tamil text-[#FF7A59]">
              அருள் · அறிவு · ஆன்மீகம்
            </p>

            <p className="text-xs sm:text-sm font-sans leading-relaxed text-[#F4E4DC]">
              {language === 'ta'
                ? 'இந்திய ஆன்மீகம், தமிழ் பண்பாடு, கோவில் வரலாறு மற்றும் சித்தர்களின் அரிய மெய்ஞ்ஞானத்தை உலகெங்கும் பரப்பும் முதன்மையான தமிழ் ஆன்மீக தளம்.'
                : 'Dedicated to sharing the profound beauty of Indian spirituality, ancient Tamil temple heritage, and timeless Siddhar wisdom with devotees worldwide.'}
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <span className="block text-xs font-semibold mb-1.5 uppercase tracking-wide text-[#D9A18B]">
                {language === 'ta' ? 'தினசரி ஆன்மீக மடல் பெற' : 'Subscribe to Daily Devotional Digest'}
              </span>
              {!newsletterDone ? (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full px-3 py-2 rounded-lg text-xs focus:outline-none focus:ring-2 bg-[#6B3A24]/60 border border-[#D9A18B]/50 text-[#FFF8F2] placeholder-[#F4E4DC]/60 focus:ring-[#FF7A59]"
                  />
                  <button
                    type="submit"
                    aria-label={language === 'ta' ? 'மடலில் இணையுங்கள்' : 'Subscribe'}
                    className="px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 transition-colors cursor-pointer border bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] border-[#D9A18B]/60 hover:border-[#FF7A59]"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="p-2.5 rounded-lg border text-xs flex items-center gap-2 bg-[#6B3A24] border-[#FF7A59]/70 text-[#FFF8F2]">
                  <Check className="w-4 h-4 text-[#FF7A59] shrink-0" />
                  <span>
                    {language === 'ta'
                      ? 'இணைந்தமைக்கு நன்றி! தினசரி ஆன்மீக தகவல்கள் அனுப்பப்படும்.'
                      : 'Subscribed! Blessings for your inbox.'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-heading font-bold uppercase tracking-wider pb-1.5 border-b text-[#FFF8F2] border-[#D9A18B]/35">
              {language === 'ta' ? 'விரைவு இணைப்புகள்' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-sans text-[#F4E4DC]">
              {[
                { id: '#hero', ta: 'முகப்பு', en: 'Home' },
                { id: '#daily-updates', ta: 'இன்றைய பஞ்சாங்கம் & தகவல்கள்', en: 'Daily Panchangam & Updates' },
                { id: '#kovilgal', ta: 'கோவில்கள்', en: 'Kovilgal' },
                { id: '#festivals', ta: 'பண்டிகைகள் & விரதங்கள்', en: 'Festivals & Special Days' },
                { id: '#poonitha-yathirai', ta: 'புனித யாத்திரை', en: 'Poonitha Yathirai' },
                { id: '#sitharalin-vazhipadu', ta: 'சித்தர்களின் வழிபாடு', en: 'Sitharalin Vazhipadu' },
                { id: '#youtube-reels', ta: 'யூடியூப் & காணொளிகள்', en: 'YouTube & Videos' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="transition-colors cursor-pointer text-left hover:text-[#FF7A59]"
                  >
                    {language === 'ta' ? link.ta : link.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Temple Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-heading font-bold uppercase tracking-wider pb-1.5 border-b text-[#FFF8F2] border-[#D9A18B]/35">
              {language === 'ta' ? 'ஆலய வகைகள்' : 'Temple Types'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-sans text-[#F4E4DC]">
              {[
                { id: '#kovilgal-pancha-bhootha', ta: 'பஞ்சபூத ஸ்தலங்கள்', en: 'Pancha Bhootha Thalangal' },
                { id: '#kovilgal-aarupadai-veedu', ta: 'ஆறுபடை வீடு', en: 'Aarupadai Veedu' },
                { id: '#kovilgal', ta: 'பாடல் பெற்ற சிவாலயங்கள்', en: 'Great Shiva Temples' },
                { id: '#kovilgal', ta: 'சக்தி பீடங்கள்', en: 'Amman Shakthi Peedams' },
                { id: '#kovilgal', ta: '108 திவ்ய தேசங்கள்', en: '108 Divya Desams' },
                { id: '#kovilgal', ta: 'நவக்கிரக தலங்கள்', en: 'Navagraha Temples' },
              ].map((temple) => (
                <li key={temple.en}>
                  <button
                    type="button"
                    onClick={() => scrollTo(temple.id)}
                    className="transition-colors text-left cursor-pointer hover:text-[#FF7A59]"
                  >
                    {language === 'ta' ? temple.ta : temple.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-heading font-bold uppercase tracking-wider pb-1.5 border-b text-[#FFF8F2] border-[#D9A18B]/35">
              {language === 'ta' ? 'தொடர்பு & முகவரி' : 'Sacred Contact'}
            </h4>
            <div className="space-y-2.5 text-xs font-sans text-[#F4E4DC]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#FF7A59]" />
                <span>Mylapore Sannidhi Street, Chennai, Tamil Nadu 600004</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-[#FF7A59]" />
                <span className="tabular-nums">+91 94440 10808 / +91 44 2464 1008</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-[#FF7A59]" />
                <span>contact@askaanmeegam.org</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-wider font-semibold block mb-2 text-[#D9A18B]">
                {language === 'ta' ? 'சமூக வலைத்தளங்கள்' : 'Follow Our Devotional Pages'}
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  { name: 'YouTube', href: 'https://www.youtube.com/@ASKAANMEEGAM' },
                  { name: 'Instagram', href: 'https://instagram.com' },
                  { name: 'Facebook', href: 'https://facebook.com' },
                ].map((network) => (
                  <a
                    key={network.name}
                    href={network.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 text-[11px] font-medium rounded-md border transition-colors bg-[#6B3A24] border-[#D9A18B]/45 text-[#FFF8F2] hover:bg-[#FF7A59] hover:border-[#FF7A59]"
                  >
                    {network.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 mt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans border-[#D9A18B]/30 text-[#F4E4DC]">
          <div className="flex flex-wrap items-center gap-3 text-center sm:text-left">
            <span>Copyright © {new Date().getFullYear()} Ask Aanmeegam. All rights reserved.</span>
            <span className="text-[#D9A18B]/50" aria-hidden="true">|</span>
            <span className="font-tamil font-semibold text-[#FF7A59]">
              அருள் · அறிவு · ஆன்மீகம்
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveLegalModal('privacy')}
              className="transition-colors underline-offset-2 hover:underline cursor-pointer hover:text-[#FF7A59]"
            >
              Privacy Policy
            </button>
            <span className="text-[#D9A18B]/40" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveLegalModal('terms')}
              className="transition-colors underline-offset-2 hover:underline cursor-pointer hover:text-[#FF7A59]"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Information Modal */}
      {activeLegalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs bg-[#3B1F14]/75"
        >
          <div className="rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative bg-[#FFF8F2] text-[#3B1F14] border-2 border-[#D9A18B]">
            <h3 className="text-xl font-heading font-bold mb-3 text-[#7A2E1E]">
              {activeLegalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <div className="text-xs sm:text-sm space-y-3 max-h-60 overflow-y-auto pr-2 leading-relaxed font-sans text-[#6B3A24]">
              <p>
                <strong className="text-[#3B1F14]">Ask Aanmeegam</strong> respects the sanctity of
                devotee personal information. Any details submitted for pooja sankalpam,
                workshops, or pilgrimage registration are strictly kept confidential and used solely
                for devotional purposes.
              </p>
              <p>
                All temple information, Panchangam timings, and Siddhar wisdom texts are curated
                with traditional authenticity from Vedic scholars and ancient scriptures for
                spiritual elevation.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t flex justify-end border-[#D9A18B]">
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="px-5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer bg-[#7A2E1E] text-[#FFF8F2] hover:bg-[#FF7A59] border-[#D9A18B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
