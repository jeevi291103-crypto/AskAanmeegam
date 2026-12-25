import React, { useEffect, useState } from 'react';
import { Play, Calendar, Youtube, ExternalLink, X, Clock } from 'lucide-react';
import { Language, MediaItem, YouTubeChannelSettings } from '../types';
import { YOUTUBE_MEDIA } from '../data/spiritualData';
import { formatYouTubeDate } from '../utils/contentRules';

interface YouTubeReelsSectionProps {
  language: Language;
  videos?: MediaItem[];
  settings?: YouTubeChannelSettings;
}

const DEFAULT_CHANNEL_URL = 'https://www.youtube.com/@ASKAANMEEGAM';
const DEFAULT_SUBSCRIBE_URL = 'https://www.youtube.com/@ASKAANMEEGAM?sub_confirmation=1';

export const YouTubeReelsSection: React.FC<YouTubeReelsSectionProps> = ({
  language,
  videos,
  settings,
}) => {
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);

  const items = videos && videos.length > 0 ? videos : YOUTUBE_MEDIA;
  const channelUrl = settings?.channelUrl || DEFAULT_CHANNEL_URL;
  const subscribeUrl = settings?.subscribeUrl || DEFAULT_SUBSCRIBE_URL;
  const channelName = settings?.channelName || 'ASKஆன்மீகம் (@ASKAANMEEGAM)';

  useEffect(() => {
    if (!activeMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMedia]);

  const getEmbedUrl = (item: MediaItem): string | null => {
    if (item.embedUrl) {
      return item.embedUrl.includes('?')
        ? `${item.embedUrl}&autoplay=1&rel=0`
        : `${item.embedUrl}?autoplay=1&rel=0`;
    }
    if (item.youtubeId) {
      return `https://www.youtube.com/embed/${encodeURIComponent(item.youtubeId)}?autoplay=1&rel=0`;
    }
    return null;
  };

  return (
    <section
      id="youtube-reels"
      className="py-16 sm:py-20 bg-[#FFF8F2] border-t border-[#D9A18B]/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs uppercase font-semibold tracking-widest text-[#A67B5B] mb-2 font-tamil">
            {language === 'ta'
              ? 'ASKஆன்மீகம் · அதிகாரப்பூர்வ யூடியூப் தளம்'
              : 'ASKஆன்மீகம் · Official YouTube Videos'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B1F14] text-balance">
            {language === 'ta' ? 'யூடியூப் & ஆன்மீகக் காணொளிகள்' : 'YouTube & Spiritual Videos'}
          </h2>
          <div className="w-16 h-0.5 bg-[#FF7A59] mx-auto my-3" />
          <p className="text-sm sm:text-base text-[#6B3A24] font-sans">
            {language === 'ta'
              ? '@ASKAANMEEGAM சேனலின் சமீபத்திய ஆன்மீகச் சொற்பொழிவுகள், திருக்கோவில் பதிவுகள் மற்றும் பக்தி ரீல்ஸ் உடனுக்குடன் இங்கே காணலாம்.'
              : 'Watch the latest temple documentaries, spiritual talks, and devotional shorts directly from the @ASKAANMEEGAM channel.'}
          </p>
        </div>

        {/* Media Grid */}
        <div
          data-testid="youtube-videos-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {items.map((item) => {
            const publishedLabel = formatYouTubeDate(item.publishedAt, language);
            const displayTitle =
              language === 'ta' ? item.titleTa || item.title : item.title || item.titleTa;

            return (
              <article
                key={item.id}
                data-testid={`youtube-video-card-${item.id}`}
                className="group bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D9A18B] shadow-xs hover:shadow-lg hover:border-[#FF7A59] transition-all duration-200 flex flex-col justify-between"
              >
                {/* Thumbnail Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveMedia(item)}
                  aria-label={
                    language === 'ta'
                      ? `${displayTitle} காணொளியைக் காண்க`
                      : `Watch ${displayTitle}`
                  }
                  className="relative h-48 sm:h-52 w-full bg-[#3B1F14] overflow-hidden block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A59]"
                >
                  <img
                    src={item.thumbnail}
                    alt={displayTitle}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F14]/80 via-[#3B1F14]/20 to-transparent pointer-events-none" />

                  {/* Play Icon Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#7A2E1E]/95 border border-[#D9A18B] flex items-center justify-center text-[#FFF8F2] shadow-lg group-hover:scale-110 group-hover:bg-[#FF7A59] group-hover:border-[#FF7A59] transition-all">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-[#3B1F14]/90 text-[#FFF8F2] text-[11px] font-mono tabular-nums flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#FF7A59]" />
                    <span>{item.duration || 'YouTube'}</span>
                  </div>

                  {/* Category Marker */}
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#3B1F14]/90 border border-[#D9A18B]/50 text-[#FFF8F2] text-[11px] font-semibold">
                    {item.category === 'reel' ? 'Shorts' : 'ASKஆன்மீகம்'}
                  </div>
                </button>

                {/* Card Body + Explicit Watch Video CTA */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="text-sm sm:text-base font-heading font-bold text-[#3B1F14] group-hover:text-[#7A2E1E] transition-colors line-clamp-2 leading-snug">
                      {displayTitle}
                    </h3>

                    <div className="flex items-center justify-between text-xs text-[#6B3A24] font-sans gap-2">
                      <div className="flex items-center gap-1 truncate">
                        <Calendar className="w-3.5 h-3.5 text-[#7A2E1E] shrink-0" />
                        <span className="truncate">
                          {publishedLabel || item.views || 'Latest'}
                        </span>
                      </div>
                      <span className="font-semibold text-[#7A2E1E] shrink-0">@ASKAANMEEGAM</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#D9A18B]/50">
                    <button
                      type="button"
                      onClick={() => setActiveMedia(item)}
                      className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{language === 'ta' ? 'காணொளி காண்க' : 'Watch Video'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Real External Subscribe Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#3B1F14] border border-[#D9A18B] text-[#FFF8F2] shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-[#FF7A59] font-semibold text-xs tracking-wider uppercase font-tamil">
              <Youtube className="w-4 h-4" />
              <span>{channelName}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#FFF8F2]">
              {language === 'ta'
                ? 'ASKஆன்மீகம் யூடியூப் சேனலில் இணையுங்கள்'
                : 'Subscribe to ASKஆன்மீகம் Official Channel'}
            </h3>
            <p className="text-xs sm:text-sm text-[#F4E4DC] font-sans">
              {language === 'ta'
                ? 'புதிய ஆன்மீகக் காணொளிகள், கோவில் தரிசனங்கள் மற்றும் நேரலை நிகழ்ச்சிகளை YouTube-இல் உடனுக்குடன் காண இணைந்திடுங்கள்.'
                : 'Watch our newest spiritual talks, temple visits, and devotional series directly on YouTube.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 bg-[#6B3A24] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/50 hover:border-[#FF7A59] transition-colors whitespace-nowrap"
            >
              <span>{language === 'ta' ? 'சேனலைப் பார்வையிடுக' : 'Visit Channel'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="youtube-subscribe-link"
              className="px-7 py-3 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-md bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#FF7A59] whitespace-nowrap"
            >
              <Youtube className="w-4 h-4 text-[#FF7A59] group-hover:text-[#FFF8F2]" />
              <span>
                {language === 'ta' ? 'சேனலில் இணையுங்கள் (Subscribe)' : 'Subscribe on YouTube'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Real YouTube Video Player Modal */}
      {activeMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="youtube-player-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/80 backdrop-blur-xs"
          onClick={() => setActiveMedia(null)}
        >
          <div
            className="bg-[#FFF8F2] rounded-xl max-w-3xl w-full p-5 sm:p-7 border-2 border-[#D9A18B] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveMedia(null)}
              className="absolute top-4 right-4 p-1.5 text-[#3B1F14] hover:text-[#FFF8F2] rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] transition-colors cursor-pointer"
              aria-label={language === 'ta' ? 'மூடு' : 'Close video player'}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 pr-10">
              <span className="text-xs font-semibold uppercase text-[#A67B5B]">
                ASKஆன்மீகம் · @ASKAANMEEGAM
              </span>
              <h3
                id="youtube-player-modal-title"
                className="text-lg sm:text-xl font-heading font-bold text-[#3B1F14] mt-1 leading-snug"
              >
                {language === 'ta'
                  ? activeMedia.titleTa || activeMedia.title
                  : activeMedia.title || activeMedia.titleTa}
              </h3>
            </div>

            <div className="relative aspect-video rounded-lg overflow-hidden bg-[#3B1F14] border border-[#D9A18B]">
              {getEmbedUrl(activeMedia) ? (
                <iframe
                  src={getEmbedUrl(activeMedia) || ''}
                  title={activeMedia.title || activeMedia.titleTa}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img
                  src={activeMedia.thumbnail}
                  alt={activeMedia.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B3A24]">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-[#3B1F14]">
                  {formatYouTubeDate(activeMedia.publishedAt, language) || activeMedia.views}
                </span>
                {activeMedia.views && (
                  <span className="text-[#6B3A24]">· {activeMedia.views}</span>
                )}
              </div>

              <a
                href={activeMedia.videoUrl || channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>{language === 'ta' ? 'YouTube-இல் காண்க' : 'Watch on YouTube'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
