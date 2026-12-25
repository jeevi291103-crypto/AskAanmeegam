/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  AanmeegathagavalarProfile,
  CategoryItem,
  CustomerUser,
  DailyUpdateItem,
  FestivalItem,
  Language,
  MediaItem,
  SiddharWorshipProfile,
  WebsiteContentMap,
  YouTubeChannelSettings,
} from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DailyUpdatesSection } from './components/DailyUpdatesSection';
import { PoojaPanditsSection } from './components/PoojaPanditsSection';
import { FestivalsSection } from './components/FestivalsSection';
import { AanmeegathagavalarSection } from './components/AanmeegathagavalarSection';
import { AanmeegathagavalarProfilePage } from './components/AanmeegathagavalarProfilePage';
import { KovilgalSection } from './components/KovilgalSection';
import { PooniYathiraiSection } from './components/PooniYathiraiSection';
import { SitharalinVazhipaduSection } from './components/SitharalinVazhipaduSection';
import { YouTubeReelsSection } from './components/YouTubeReelsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { PoojaiPage } from './components/PoojaiPage';
import { AuthModal } from './components/AuthModal';
import { AdminPage } from './components/AdminPage';
import { CustomerAuthPage } from './components/CustomerAuthPage';
import { MyAccountPage } from './components/MyAccountPage';
import { startTempleAmbientLoop, stopTempleAmbientLoop } from './utils/templeAudio';
import { AANMEEGATHAGAVALARGAL } from './data/aanmeegathagavalarData';
import { DAILY_UPDATES, FESTIVALS, YOUTUBE_MEDIA } from './data/spiritualData';
import { INITIAL_SIDDHAR_PROFILES } from './data/sitharalinVazhipaduData';
import { getSpeakerById } from './utils/aanmeegathagavalarLogic';
import { customerAuthApi, publicApi } from './services/api';
import { filterAllowedCategories, filterAllowedDailyUpdates } from './utils/contentRules';
import { AppPage, resolveAppRoute } from './utils/routing';

function getWindowRoute(isCustomerAuthenticated: boolean) {
  if (typeof window === 'undefined') {
    return resolveAppRoute({
      pathname: '/',
      hash: '',
      search: '',
      isCustomerAuthenticated,
    });
  }
  return resolveAppRoute({
    pathname: window.location.pathname || '/',
    hash: window.location.hash || '',
    search: window.location.search || '',
    isCustomerAuthenticated,
  });
}

export default function App() {
  const initialAdminCheck = getWindowRoute(false);
  const [language, setLanguage] = useState<Language>('ta');
  const [authChecking, setAuthChecking] = useState(initialAdminCheck.page !== 'admin');
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(null);
  const [currentPage, setCurrentPage] = useState<AppPage>(
    initialAdminCheck.page === 'admin' ? 'admin' : 'customer-auth'
  );
  const [initialAuthMode, setInitialAuthMode] = useState<'login' | 'register' | 'forgot'>(
    initialAdminCheck.initialAuthMode || 'login'
  );
  const [activeSpeakerId, setActiveSpeakerId] = useState<string | null>(
    initialAdminCheck.speakerId
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);

  // Database-Hydrated Content State (seeded initially so first paint is immediate)
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [dailyUpdates, setDailyUpdates] = useState<DailyUpdateItem[]>(() =>
    filterAllowedDailyUpdates(DAILY_UPDATES)
  );
  const [festivals, setFestivals] = useState<FestivalItem[]>(FESTIVALS);
  const [speakers, setSpeakers] = useState<AanmeegathagavalarProfile[]>(AANMEEGATHAGAVALARGAL);
  const [siddharProfiles, setSiddharProfiles] = useState<SiddharWorshipProfile[]>(
    INITIAL_SIDDHAR_PROFILES
  );
  const [websiteContent, setWebsiteContent] = useState<WebsiteContentMap>({});
  const [youtubeVideos, setYoutubeVideos] = useState<MediaItem[]>(YOUTUBE_MEDIA);
  const [youtubeSettings, setYoutubeSettings] = useState<YouTubeChannelSettings | undefined>(
    undefined
  );

  const applyRouteResolution = useCallback((isAuthenticated: boolean) => {
    const resolved = getWindowRoute(isAuthenticated);
    setCurrentPage(resolved.page);
    setActiveSpeakerId(resolved.speakerId);
    if (resolved.initialAuthMode) {
      setInitialAuthMode(resolved.initialAuthMode);
    }
    if (resolved.redirectPath && typeof window !== 'undefined') {
      window.history.replaceState({ page: resolved.page }, '', resolved.redirectPath);
    }
  }, []);

  const loadPublicContent = useCallback(async () => {
    try {
      const data = await publicApi.getContent();
      setCategories(filterAllowedCategories(data.categories || []));
      setDailyUpdates(filterAllowedDailyUpdates(data.dailyUpdates || []));
      if (data.festivals?.length) setFestivals(data.festivals);
      if (data.speakers?.length) setSpeakers(data.speakers);
      if (data.siddharProfiles?.length) setSiddharProfiles(data.siddharProfiles);
      if (data.websiteContent) setWebsiteContent(data.websiteContent);
      if (data.youtube) {
        setYoutubeSettings(data.youtube.settings);
        if (data.youtube.videos?.length) {
          setYoutubeVideos(data.youtube.videos);
        }
      }
    } catch {
      // Keep graceful initial fallback if API is momentarily unavailable
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
    let mounted = true;
    customerAuthApi
      .me()
      .then((res) => {
        if (!mounted) return;
        const user = res.user || null;
        setCurrentUser(user);
        applyRouteResolution(Boolean(user));
      })
      .catch(() => {
        if (!mounted) return;
        setCurrentUser(null);
        applyRouteResolution(false);
      })
      .finally(() => {
        if (mounted) setAuthChecking(false);
      });
    return () => {
      mounted = false;
    };
  }, [loadPublicContent, applyRouteResolution]);

  useEffect(() => {
    const syncFromLocation = () => {
      if (authChecking) return;
      applyRouteResolution(Boolean(currentUser));
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, [authChecking, currentUser, applyRouteResolution]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const activeSpeaker = activeSpeakerId
    ? getSpeakerById(speakers, activeSpeakerId)
    : undefined;

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ta' ? 'en' : 'ta'));
  };

  const toggleAudio = () => {
    if (isAudioPlaying) {
      stopTempleAmbientLoop();
      setIsAudioPlaying(false);
    } else {
      startTempleAmbientLoop();
      setIsAudioPlaying(true);
    }
  };

  const handleCustomerAuthenticated = useCallback((user: CustomerUser) => {
    setCurrentUser(user);
    setAuthChecking(false);
    setAuthModalMode(null);
    setCurrentPage('home');
    setActiveSpeakerId(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState({ page: 'home' }, '', '/home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleLogoutCustomer = useCallback(async () => {
    try {
      await customerAuthApi.logout();
    } catch {
      // Clear client session state even if network call fails
    } finally {
      if (isAudioPlaying) {
        stopTempleAmbientLoop();
        setIsAudioPlaying(false);
      }
      setCurrentUser(null);
      setActiveSpeakerId(null);
      setInitialAuthMode('login');
      setCurrentPage('customer-auth');
      if (typeof window !== 'undefined') {
        window.history.replaceState({ page: 'customer-auth' }, '', '/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [isAudioPlaying]);

  const openPoojaiPage = useCallback(() => {
    if (!currentUser) {
      setCurrentPage('customer-auth');
      return;
    }
    setCurrentPage('poojai');
    setActiveSpeakerId(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({ page: 'poojai' }, '', '/poojai');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentUser]);

  const openAccountPage = useCallback(() => {
    if (!currentUser) {
      setCurrentPage('customer-auth');
      return;
    }
    setCurrentPage('account');
    setActiveSpeakerId(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({ page: 'account' }, '', '/account');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentUser]);

  const openAdminPage = useCallback(() => {
    setCurrentPage('admin');
    setActiveSpeakerId(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({ page: 'admin' }, '', '/admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openSpeakerProfile = useCallback(
    (speakerId: string) => {
      if (!currentUser) {
        setCurrentPage('customer-auth');
        return;
      }
      setActiveSpeakerId(speakerId);
      setCurrentPage('speaker-profile');
      if (typeof window !== 'undefined') {
        window.history.pushState(
          { page: 'speaker-profile', speakerId },
          '',
          `#speaker/${encodeURIComponent(speakerId)}`
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentUser]
  );

  const navigateToHomeSection = useCallback(
    (sectionHash?: string) => {
      if (!currentUser) {
        setCurrentPage('customer-auth');
        if (typeof window !== 'undefined') {
          window.history.replaceState({ page: 'customer-auth' }, '', '/');
        }
        return;
      }
      setCurrentPage('home');
      setActiveSpeakerId(null);
      if (typeof window !== 'undefined') {
        const targetUrl = sectionHash ? `/home${sectionHash}` : '/home';
        if (
          window.location.pathname !== '/home' ||
          window.location.hash.startsWith('#speaker/') ||
          window.location.hash === '#poojai' ||
          window.location.hash === '#account' ||
          window.location.hash === '#admin'
        ) {
          window.history.pushState({ page: 'home' }, '', targetUrl);
        }
        setTimeout(() => {
          if (sectionHash) {
            const el = document.querySelector(sectionHash);
            if (el) {
              const headerOffset = 75;
              const top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset;
              window.scrollTo({ top, behavior: 'smooth' });
              return;
            }
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 40);
      }
    },
    [currentUser]
  );

  if (currentPage === 'admin') {
    return (
      <AdminPage
        language={language}
        onBackToSite={() => {
          if (currentUser) {
            navigateToHomeSection('#hero');
          } else {
            setCurrentPage('customer-auth');
            if (typeof window !== 'undefined') {
              window.history.pushState({ page: 'customer-auth' }, '', '/');
            }
          }
        }}
        onContentChanged={loadPublicContent}
      />
    );
  }

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#FFF8F2] text-[#7A2E1E] flex flex-col items-center justify-center p-6">
        <div className="w-10 h-10 rounded-full border-4 border-[#D9A18B] border-t-[#7A2E1E] animate-spin mb-4" />
        <p className="text-sm font-semibold font-tamil">
          {language === 'ta' ? 'உங்கள் கணக்கு சரிபார்க்கப்படுகிறது...' : 'Checking your session...'}
        </p>
      </div>
    );
  }

  if (!currentUser || currentPage === 'customer-auth') {
    return (
      <CustomerAuthPage
        language={language}
        initialMode={initialAuthMode}
        onToggleLanguage={toggleLanguage}
        onAuthenticated={handleCustomerAuthenticated}
        onOpenAdminPage={openAdminPage}
      />
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#FFF8F2] text-[#3B1F14] flex flex-col selection:bg-[#FF7A59]/25 selection:text-[#3B1F14] ${
        language === 'ta' ? 'lang-ta' : 'lang-en'
      } overflow-x-hidden max-w-full`}
    >
      {/* Sticky Top Navigation & Header */}
      <Header
        language={language}
        onToggleLanguage={toggleLanguage}
        onOpenSearch={() => setIsSearchOpen(true)}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={toggleAudio}
        currentPage={currentPage}
        onOpenPoojaiPage={openPoojaiPage}
        onOpenAccountPage={openAccountPage}
        onOpenAdminPage={openAdminPage}
        onOpenAuthModal={(mode) => setAuthModalMode(mode)}
        currentUser={currentUser}
        onLogoutCustomer={handleLogoutCustomer}
        onNavigateHome={navigateToHomeSection}
        websiteContent={websiteContent}
      />

      {/* Main Content Flow */}
      <main className="flex-grow">
        {currentPage === 'account' ? (
          <MyAccountPage
            user={currentUser}
            language={language}
            onBackHome={() => navigateToHomeSection('#hero')}
            onAccountUpdated={setCurrentUser}
            onLogout={handleLogoutCustomer}
          />
        ) : currentPage === 'poojai' ? (
          <PoojaiPage
            language={language}
            onBackHome={() => navigateToHomeSection('#hero')}
          />
        ) : currentPage === 'speaker-profile' && activeSpeaker ? (
          <AanmeegathagavalarProfilePage
            speaker={activeSpeaker}
            language={language}
            onBack={() => navigateToHomeSection('#aanmeegathagavalar')}
          />
        ) : (
          <>
            {/* Hero Section */}
            <HeroSection language={language} websiteContent={websiteContent} />

            {/* Daily Spiritual Updates */}
            <DailyUpdatesSection
              language={language}
              dailyUpdates={dailyUpdates}
              categories={categories}
            />

            {/* Pandits Directory (Strictly "பண்டிதர்கள்") */}
            <PoojaPanditsSection
              language={language}
              websiteContent={websiteContent}
            />

            {/* Festivals & Special Days (Expanded details + Read More modal) */}
            <FestivalsSection language={language} festivals={festivals} />

            {/* Spiritual Speakers Directory (ஆன்மீகத் தகவலாளர்கள்) */}
            <AanmeegathagavalarSection
              language={language}
              speakers={speakers}
              onOpenSpeakerProfile={openSpeakerProfile}
            />

            {/* Kovilgal */}
            <KovilgalSection language={language} />

            {/* Poonitha Yathirai */}
            <PooniYathiraiSection language={language} />

            {/* Sitharalin Vazhipadu (Read-Only Public View) */}
            <SitharalinVazhipaduSection
              language={language}
              profiles={siddharProfiles}
            />

            {/* Real @ASKAANMEEGAM YouTube Videos Section */}
            <YouTubeReelsSection
              language={language}
              videos={youtubeVideos}
              settings={youtubeSettings}
            />

            {/* About Ask Aanmeegam Section */}
            <AboutSection language={language} websiteContent={websiteContent} />

            {/* Devotional Query & Contact Section */}
            <ContactSection language={language} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer language={language} onNavigateHome={navigateToHomeSection} />

      {/* Interactive Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        language={language}
        dailyUpdates={dailyUpdates}
        festivals={festivals}
        speakers={speakers}
        siddharProfiles={siddharProfiles}
        onOpenPoojaiPage={openPoojaiPage}
        onNavigateHome={navigateToHomeSection}
        onOpenSpeakerProfile={openSpeakerProfile}
      />

      {/* Customer Login / Registration / Password Reset Modal */}
      <AuthModal
        isOpen={authModalMode !== null}
        initialMode={authModalMode || 'login'}
        language={language}
        onClose={() => setAuthModalMode(null)}
        onAuthenticated={handleCustomerAuthenticated}
      />
    </div>
  );
}
