import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Language } from '../types';

interface ContactSectionProps {
  language: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ language }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Temple Guidance / ஆலயம் வழிகாட்டல்',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-[#FFF8F2] border-t border-[#D9A18B]/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs uppercase font-semibold tracking-widest text-[#A67B5B] mb-2 font-tamil">
            {language === 'ta' ? 'தொடர்பு கொள்ளவும்' : 'Connect with Our Spiritual Guides'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta' ? 'ஆன்மீக தொடர்புக்கு' : 'Contact Ask Aanmeegam'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto my-3" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans">
            {language === 'ta'
              ? 'பூஜை முன்பதிவு, ஆலய யாத்திரை சந்தேகங்கள் அல்லது ஆன்மீக கேள்விகளுக்கு எங்களை எந்நேரமும் தொடர்பு கொள்ளலாம்.'
              : 'Have questions regarding temple visit timings, pooja sankalpam, or yatra itineraries? Our dedicated team is here to guide you.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-[#F4E4DC] text-[#3B1F14] rounded-2xl p-8 border border-[#D9A18B] shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase text-[#7A2E1E] font-semibold tracking-wider font-tamil">
                  ஆஸ்க் ஆன்மீகம் தலைமை மையம்
                </span>
                <h3 className="text-2xl font-heading font-bold text-[#3B1F14] mt-1">
                  Ask Aanmeegam Heritage Center
                </h3>
                <p className="text-xs text-[#6B3A24] mt-1 font-tamil font-semibold">
                  அருள் · அறிவு · ஆன்மீகம்
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-sans">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#7A2E1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-[#3B1F14]">Temple Office:</span>
                    <span className="text-[#6B3A24] leading-relaxed">
                      No. 27, Sannidhi Street, Near Sri Kapaleeshwarar Temple, Mylapore, Chennai, Tamil Nadu 600004
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#7A2E1E] shrink-0" />
                  <div>
                    <span className="block font-semibold text-[#3B1F14]">Devotee Helpline / WhatsApp:</span>
                    <span className="text-[#6B3A24] tabular-nums">
                      +91 94440 10808 / +91 44 2464 1008
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#7A2E1E] shrink-0" />
                  <div>
                    <span className="block font-semibold text-[#3B1F14]">Email Address:</span>
                    <span className="text-[#6B3A24]">
                      contact@askaanmeegam.org / seva@askaanmeegam.org
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D9A18B] text-xs text-[#6B3A24]">
              <span className="font-semibold text-[#3B1F14] block mb-1">
                {language === 'ta' ? 'சேவை நேரம்:' : 'Office Hours:'}
              </span>
              <span>Monday to Sunday: 07:00 AM - 08:30 PM IST (Open on all auspicious days)</span>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-8 border border-[#D9A18B] shadow-xs">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-semibold text-[#3B1F14] mb-1"
                    >
                      {language === 'ta' ? 'உங்கள் பெயர் *' : 'Your Full Name *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={language === 'ta' ? 'எ.கா: கந்தசாமி' : 'e.g. S. Kandasamy'}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#D9A18B] bg-[#FFF8F2] text-[#3B1F14] placeholder-[#6B3A24]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-semibold text-[#3B1F14] mb-1"
                    >
                      {language === 'ta' ? 'அலைபேசி எண் (WhatsApp) *' : 'Mobile / WhatsApp *'}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#D9A18B] bg-[#FFF8F2] text-[#3B1F14] placeholder-[#6B3A24]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-semibold text-[#3B1F14] mb-1"
                    >
                      {language === 'ta' ? 'மின்னஞ்சல்' : 'Email Address'}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="devotee@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#D9A18B] bg-[#FFF8F2] text-[#3B1F14] placeholder-[#6B3A24]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-semibold text-[#3B1F14] mb-1"
                    >
                      {language === 'ta' ? 'விஷயம் / தலைப்பு' : 'Inquiry Category'}
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#D9A18B] bg-[#FFF8F2] text-[#3B1F14] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    >
                      <option>Temple Guidance / கோவில்கள் வழிகாட்டல்</option>
                      <option>Pooja & Homam Booking / பூஜை முன்பதிவு</option>
                      <option>Poonitha Yathirai / புனித யாத்திரை தகவல்</option>
                      <option>Sitharalin Vazhipadu / சித்தர்களின் வழிபாடு</option>
                      <option>Other Spiritual Questions / பொதுவான கேள்விகள்</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-semibold text-[#3B1F14] mb-1"
                  >
                    {language === 'ta' ? 'உங்கள் செய்தி / ஆன்மீக கேள்வி *' : 'Message or Spiritual Question *'}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      language === 'ta'
                        ? 'உங்கள் ஆன்மீக கேள்விகள் அல்லது யாத்திரை விவரங்களை இங்கே குறிப்பிடவும்...'
                        : 'Write your questions regarding temple visits, dates, or spiritual practices here...'
                    }
                    className="w-full px-4 py-2.5 rounded-lg border border-[#D9A18B] bg-[#FFF8F2] text-[#3B1F14] placeholder-[#6B3A24]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#7A2E1E] hover:border-[#FF7A59] shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#FFF8F2]" />
                  <span>{language === 'ta' ? 'செய்தியை அனுப்புக' : 'Send Devotional Query'}</span>
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-[#F4E4DC] border border-[#D9A18B] rounded-full flex items-center justify-center mx-auto text-[#7A2E1E]">
                  <CheckCircle className="w-8 h-8 text-[#FF7A59]" />
                </div>
                <h4 className="text-2xl font-heading font-bold text-[#3B1F14]">
                  {language === 'ta' ? 'செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!' : 'Message Received with Gratitude!'}
                </h4>
                <p className="text-sm text-[#6B3A24] max-w-md mx-auto font-sans leading-relaxed">
                  {language === 'ta'
                    ? `நன்றி ${formData.name}. உங்கள் ஆன்மீக கேள்விக்கு விரைவில் வழிகாட்டுதல் பதில் வழங்கப்படும்.`
                    : `Thank you ${formData.name}. Our spiritual advisors have received your enquiry and will respond within 24 hours.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      subject: 'Temple Guidance / ஆலயம் வழிகாட்டல்',
                      message: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-lg bg-[#6B3A24] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs font-semibold border border-[#6B3A24] hover:border-[#FF7A59] cursor-pointer transition-colors"
                >
                  {language === 'ta' ? 'மற்றொரு செய்தி அனுப்ப' : 'Send Another Message'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
