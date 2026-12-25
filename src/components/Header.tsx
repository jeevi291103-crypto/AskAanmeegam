import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Globe,
  Menu,
  X,
  Volume2,
  VolumeX,
  Home,
  CalendarDays,
  Sparkles,
  Bell,
  Landmark,
  Compass,
  BookOpen,
  PlayCircle,
  Info,
  PhoneCall,
  ChevronRight,
  LogIn,
  UserPlus,
  LogOut,
  User,
  ShieldCheck,
} from 'lucide-react';
import { CustomerUser, Language, WebsiteContentMap } from '../types';
import { ASSETS } from '../data/spiritualData';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  onOpenSearch: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  currentPage?: 'home' | 'poojai' | 'speaker-profile' | 'account' | 'admin';
  onOpenPoojaiPage?: () => void;
  onOpenAccountPage?: () => void;
  onOpenAdminPage?: () => void;
  onOpenAuthModal?: (mode: 'login' | 'register') => void;
  currentUser?: CustomerUser | null;
  onLogoutCustomer?: () => void;
  onNavigateHome?: (sectionHash?: string) => void;
  websiteContent?: WebsiteContentMap;
}

interface MenuItem {
  id: string;
  contentKey: string;
  href: string;
  labelEn: string;
  labelTa: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onToggleLanguage,
  onOpenSearch,
  isAudioPlaying,
  onToggleAudio,
  currentPage = 'home',
  onOpenPoojaiPage,
  onOpenAccountPage,
  onOpenAdminPage,
  onOpenAuthModal,
  currentUser,
  onLogoutCustomer,
  onNavigateHome,
  websiteContent,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const headerRef = useRef<HTMLElement>(null);

  const announcementMsg =
    language === 'ta'
      ? websiteContent?.announcement_text?.valueTa || 'உங்கள் ஆன்மீகப் பயணத்திற்கு நல்வரவு'
      : websiteContent?.announcement_text?.valueEn || 'Welcome to your sacred spiritual space';

  const getLabel = (contentKey: string, fallbackTa: string, fallbackEn: string) => {
    const block = websiteContent?.[contentKey];
    if (language === 'ta') return block?.valueTa?.trim() || fallbackTa;
    return block?.valueEn?.trim() || fallbackEn;
  };

  // 9 Menu items in updated site order
  const menuItems: MenuItem[] = [
    {
      id: 'hero',
      contentKey: 'nav_hero',
      href: '#hero',
      labelEn: getLabel('nav_hero', 'முகப்பு', 'Home'),
      labelTa: getLabel('nav_hero', 'முகப்பு', 'Home'),
      icon: Home,
    },
    {
      id: 'daily-updates',
      contentKey: 'nav_daily_updates',
      href: '#daily-updates',
      labelEn: getLabel('nav_daily_updates', 'தினசரி தகவல்கள்', 'Daily Updates'),
      labelTa: getLabel('nav_daily_updates', 'தினசரி தகவல்கள்', 'Daily Updates'),
      icon: CalendarDays,
    },
    {
      id: 'festivals',
      contentKey: 'nav_festivals',
      href: '#festivals',
      labelEn: getLabel('nav_festivals', 'பண்டிகைகள்', 'Festivals'),
      labelTa: getLabel('nav_festivals', 'பண்டிகைகள்', 'Festivals'),
      icon: Bell,
    },
    {
      id: 'kovilgal',
      contentKey: 'nav_kovilgal',
      href: '#kovilgal',
      labelEn: getLabel('nav_kovilgal', 'கோவில்கள்', 'Kovilgal'),
      labelTa: getLabel('nav_kovilgal', 'கோவில்கள்', 'Kovilgal'),
      icon: Landmark,
    },
    {
      id: 'poonitha-yathirai',
      contentKey: 'nav_poonitha_yathirai',
      href: '#poonitha-yathirai',
      labelEn: getLabel('nav_poonitha_yathirai', 'புனித யாத்திரை', 'Poonitha Yathirai'),
      labelTa: getLabel('nav_poonitha_yathirai', 'புனித யாத்திரை', 'Poonitha Yathirai'),
      icon: Compass,
    },
    {
      id: 'sitharalin-vazhipadu',
      contentKey: 'nav_sitharalin_vazhipadu',
      href: '#sitharalin-vazhipadu',
      labelEn: getLabel('nav_sitharalin_vazhipadu', 'சித்தர்களின் வழிபாடு', 'Sitharalin Vazhipadu'),
      labelTa: getLabel('nav_sitharalin_vazhipadu', 'சித்தர்களின் வழிபாடு', 'Sitharalin Vazhipadu'),
      icon: BookOpen,
    },
    {
      id: 'youtube-reels',
      contentKey: 'nav_youtube_reels',
      href: '#youtube-reels',
      labelEn: getLabel('nav_youtube_reels', 'காணொளிகள்', 'Videos'),
      labelTa: getLabel('nav_youtube_reels', 'காணொளிகள்', 'Videos'),
      icon: PlayCircle,
    },
    {
      id: 'about',
      contentKey: 'nav_about',
      href: '#about',
      labelEn: getLabel('nav_about', 'அறிமுகம்', 'About'),
      labelTa: getLabel('nav_about', 'அறிமுகம்', 'About'),
      icon: Info,
    },
    {
      id: 'contact',
      contentKey: 'nav_contact',
      href: '#contact',
      labelEn: getLabel('nav_contact', 'தொடர்புக்கு', 'Contact'),
      labelTa: getLabel('nav_contact', 'தொடர்புக்கு', 'Contact'),
      icon: PhoneCall,
    },
  ];

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = [
      'hero',
      'daily-updates',
      'festivals',
      'kovilgal',
      'poonitha-yathirai',
      'sitharalin-vazhipadu',
      'youtube-reels',
      'about',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Handle navigation click and close menu
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id?: string) => {
    e.preventDefault();
    if (id) {
      setActiveSection(id);
    }
    setMobileMenuOpen(false);
    if (currentPage !== 'home' && onNavigateHome) {
      onNavigateHome(href);
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 84;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 w-full shadow-sm bg-[#7A2E1E]">
        {/* Top Utility Strip: Dark Chocolate #3B1F14 with Warm White #FFF8F2 & Warm Coral #FF7A59 */}
        <div className="bg-[#3B1F14] text-[#FFF8F2] text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 lg:px-8 border-b border-[#D9A18B]/30">
          <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-2 overflow-hidden">
            {/* Welcome Message */}
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="text-[#FF7A59] font-semibold tracking-wider font-tamil shrink-0">
                ஓம் நமச்சிவாய
              </span>
              <span className="text-[#D9A18B]/50 shrink-0" aria-hidden="true">·</span>
              <span className="font-tamil text-[#F4E4DC] truncate">
                {announcementMsg}
              </span>
              <span className="hidden xl:inline text-[#D9A18B] shrink-0">
                — அருள் · அறிவு · ஆன்மீகம்
              </span>
            </div>

            {/* Right Controls: Ambient Bells + Auth + Admin Link + Social Icons */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onToggleAudio}
                className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] text-[#F4E4DC] hover:text-[#FF7A59] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                title={isAudioPlaying ? 'Mute sacred ambient bells' : 'Play peaceful temple bells'}
                aria-label={isAudioPlaying ? 'Mute temple bells' : 'Play temple bells'}
              >
                {isAudioPlaying ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                    <span className="hidden sm:inline text-[11px] text-[#FFF8F2]">Bells: On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#D9A18B] shrink-0" />
                    <span className="hidden sm:inline text-[11px] text-[#D9A18B]">Bells: Off</span>
                  </>
                )}
              </button>

              {/* Desktop / Tablet Customer Auth Controls */}
              {currentUser ? (
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <span className="text-[#D9A18B]/40" aria-hidden="true">|</span>
                  <span
                    data-testid="logged-in-customer-badge"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#6B3A24] border border-[#D9A18B]/50 text-[11px] font-semibold text-[#FFF8F2] max-w-[140px] truncate"
                    title={currentUser.email}
                  >
                    <User className="w-3 h-3 text-[#FF7A59] shrink-0" />
                    <span className="truncate">{currentUser.fullName}</span>
                  </span>
                  {onOpenAccountPage && (
                    <button
                      type="button"
                      data-testid="header-my-account-btn"
                      onClick={onOpenAccountPage}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        currentPage === 'account'
                          ? 'text-[#FF7A59] underline'
                          : 'text-[#F4E4DC] hover:text-[#FF7A59]'
                      }`}
                    >
                      <span>{language === 'ta' ? 'என் கணக்கு' : 'My Account'}</span>
                    </button>
                  )}
                  {onLogoutCustomer && (
                    <button
                      type="button"
                      data-testid="header-logout-btn"
                      onClick={onLogoutCustomer}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold text-[#F4E4DC] hover:text-[#FF7A59] cursor-pointer whitespace-nowrap"
                      aria-label="Logout"
                      title={language === 'ta' ? 'வெளியேறு' : 'Logout'}
                    >
                      <LogOut className="w-3 h-3" />
                      <span>{language === 'ta' ? 'வெளியேறு' : 'Logout'}</span>
                    </button>
                  )}
                </div>
              ) : (
                onOpenAuthModal && (
                  <div className="hidden sm:flex items-center gap-2 shrink-0">
                    <span className="text-[#D9A18B]/40" aria-hidden="true">|</span>
                    <button
                      type="button"
                      data-testid="header-login-btn"
                      onClick={() => onOpenAuthModal('login')}
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#FFF8F2] hover:text-[#FF7A59] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <LogIn className="w-3 h-3 text-[#FF7A59]" />
                      <span>{language === 'ta' ? 'உள்நுழைவு' : 'Login'}</span>
                    </button>
                    <button
                      type="button"
                      data-testid="header-signup-btn"
                      onClick={() => onOpenAuthModal('register')}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-[11px] font-semibold border border-[#D9A18B]/45 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <UserPlus className="w-3 h-3" />
                      <span>{language === 'ta' ? 'புதிய கணக்கு' : 'Register'}</span>
                    </button>
                  </div>
                )
              )}

              {onOpenAdminPage && (
                <>
                  <span className="text-[#D9A18B]/40" aria-hidden="true">|</span>
                  <a
                    href="#admin"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      onOpenAdminPage();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D9A18B] hover:text-[#FF7A59] transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF7A59]" />
                    <span>{language === 'ta' ? 'நிர்வாகம்' : 'Admin'}</span>
                  </a>
                </>
              )}

              <span className="hidden md:inline text-[#D9A18B]/40" aria-hidden="true">|</span>

              {/* Social Icons */}
              <div className="hidden md:flex items-center gap-2.5 text-[#D9A18B]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ask Aanmeegam on Instagram"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@ASKAANMEEGAM"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ASKஆன்மீகம் on YouTube"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Primary Navigation Bar: Deep Reddish-Brown #7A2E1E with Warm White #FFF8F2 & Coral #FF7A59 */}
        <div className="bg-[#7A2E1E] border-b border-[#D9A18B]/35 transition-all duration-200">
          <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-5 xl:px-4 2xl:px-6 py-2 flex items-center justify-between gap-1.5 min-[1400px]:gap-2.5 2xl:gap-4">
            {/* Logo Zone (Clean Warm-White Frame Preserving Existing Logo) */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero', 'hero')}
              className="inline-flex items-center px-2 py-1 rounded-lg bg-[#FFF8F2] border border-[#D9A18B]/70 group shrink-0 shadow-xs"
              aria-label="Ask Aanmeegam Home"
            >
              <img
                src={ASSETS.logo}
                alt="Ask Aanmeegam Logo"
                className="h-8 min-[360px]:h-9 sm:h-10 xl:h-8 min-[1400px]:h-9 2xl:h-11 w-auto max-w-[98px] min-[360px]:max-w-[114px] sm:max-w-[130px] xl:max-w-[94px] min-[1400px]:max-w-[106px] 2xl:max-w-[136px] object-contain transition-transform duration-200 group-hover:scale-105 shrink-0"
              />
            </a>

            {/* Desktop Navigation Links — Enlarged, crisp & readable on Deep Brown */}
            <nav
              aria-label="Main Desktop Navigation"
              className="hidden xl:flex items-center justify-center min-w-0 font-semibold text-[#FFF8F2] gap-1 xl:gap-1.5 min-[1400px]:gap-2 2xl:gap-3.5 text-[12.5px] min-[1360px]:text-[13px] min-[1440px]:text-[13.5px] 2xl:text-[15.5px]"
            >
              {menuItems.map((item) => {
                const isActive = activeSection === item.id && currentPage === 'home';
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`whitespace-nowrap shrink-0 relative py-1.5 px-0.5 2xl:px-1 group transition-colors duration-200 font-tamil ${
                      isActive ? 'text-[#FF7A59]' : 'text-[#FFF8F2] hover:text-[#FF7A59]'
                    }`}
                  >
                    {language === 'ta' ? item.labelTa : item.labelEn}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#FF7A59] transition-all duration-200 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right Action Zone: Search, Language, Book Pooja, Hamburger */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                className="p-1.5 sm:p-2 text-[#FFF8F2] bg-[#3B1F14]/70 hover:bg-[#FF7A59] rounded-full border border-[#D9A18B]/45 transition-colors cursor-pointer shrink-0"
                aria-label="Search temples, panchangam and wisdom"
                title={language === 'ta' ? 'தேடுக' : 'Search'}
              >
                <Search className="w-4 h-4 text-[#FFF8F2]" />
              </button>

              <button
                type="button"
                onClick={onToggleLanguage}
                className="flex items-center gap-1 px-2 py-1.5 text-xs font-semibold rounded-md border border-[#D9A18B]/60 bg-[#3B1F14] text-[#FFF8F2] hover:border-[#FF7A59] hover:text-[#FF7A59] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label={language === 'ta' ? 'Switch to English' : 'தமிழுக்கு மாறவும்'}
              >
                <Globe className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
                <span className="xl:hidden 2xl:inline">{language === 'ta' ? 'English' : 'தமிழ்'}</span>
                <span className="hidden xl:inline 2xl:hidden">{language === 'ta' ? 'EN' : 'தமிழ்'}</span>
              </button>

              {/* Book Pooja Button */}
              <a
                href="#poojai"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  if (onOpenPoojaiPage) {
                    onOpenPoojaiPage();
                  } else {
                    handleNavClick(e, '#pooja-pandits', 'pooja-pandits');
                  }
                }}
                className="inline-flex items-center justify-center px-2.5 2xl:px-4 py-1.5 text-xs sm:text-[13px] font-bold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#D9A18B]/70 hover:border-[#FF7A59] rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="hidden sm:inline xl:hidden 2xl:inline">
                  {language === 'ta' ? 'பூஜை பதிவு' : 'Book Pooja'}
                </span>
                <span className="sm:hidden xl:inline 2xl:hidden">
                  {language === 'ta' ? 'பூஜை' : 'Pooja'}
                </span>
              </a>

              {/* Hamburger Icon (< 1280px) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 text-[#FFF8F2] hover:bg-[#6B3A24] rounded-md transition-colors cursor-pointer border border-[#D9A18B]/50 flex items-center justify-center bg-[#3B1F14] shrink-0"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#FFF8F2]" />
                ) : (
                  <Menu className="w-5 h-5 text-[#FFF8F2]" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Navigation Panel */}
          {mobileMenuOpen && (
            <div className="xl:hidden border-t border-[#D9A18B]/30 bg-[#3B1F14] text-[#FFF8F2] shadow-2xl max-h-[calc(100vh-100px)] flex flex-col justify-between overflow-hidden">
              <div className="overflow-y-auto py-3 px-3 divide-y divide-[#D9A18B]/20 flex-1">
                <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                  {menuItems.map((item) => {
                    const isActive = activeSection === item.id;
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href, item.id)}
                        className={`flex items-center justify-between py-3 px-3.5 rounded-lg text-base font-tamil transition-colors ${
                          isActive
                            ? 'bg-[#7A2E1E] text-[#FFF8F2] font-bold border border-[#FF7A59]'
                            : 'text-[#F4E4DC] hover:bg-[#6B3A24] hover:text-[#FFF8F2] font-medium border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#FF7A59]' : 'text-[#D9A18B]'
                            }`}
                          />
                          <span>{language === 'ta' ? item.labelTa : item.labelEn}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${
                            isActive
                              ? 'text-[#FF7A59] translate-x-0.5'
                              : 'text-[#D9A18B]/60'
                          }`}
                        />
                      </a>
                    );
                  })}
                </nav>

                {/* Mobile Auth Controls */}
                <div className="pt-3 mt-2 px-1 space-y-2">
                  {currentUser ? (
                    <div className="p-3 rounded-lg bg-[#6B3A24] border border-[#D9A18B]/45 space-y-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <User className="w-4 h-4 text-[#FF7A59] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#FFF8F2] truncate">{currentUser.fullName}</p>
                          <p className="text-xs text-[#F4E4DC]/80 truncate">{currentUser.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {onOpenAccountPage && (
                          <button
                            type="button"
                            data-testid="mobile-my-account-btn"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              onOpenAccountPage();
                            }}
                            className="flex-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#3B1F14] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/45 cursor-pointer"
                          >
                            {language === 'ta' ? 'என் கணக்கு' : 'My Account'}
                          </button>
                        )}
                        {onLogoutCustomer && (
                          <button
                            type="button"
                            data-testid="mobile-logout-btn"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              onLogoutCustomer();
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] cursor-pointer"
                          >
                            {language === 'ta' ? 'வெளியேறு' : 'Logout'}
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    onOpenAuthModal && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenAuthModal('login');
                          }}
                          className="py-2.5 px-3 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#6B3A24] hover:bg-[#FF7A59] border border-[#D9A18B]/50 transition-colors"
                        >
                          {language === 'ta' ? 'உள்நுழைவு' : 'Login'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenAuthModal('register');
                          }}
                          className="py-2.5 px-3 rounded-lg text-sm font-semibold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#FF7A59]/70 transition-colors"
                        >
                          {language === 'ta' ? 'புதிய கணக்கு' : 'Register'}
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Pinned Bottom Action */}
              <div className="p-3.5 border-t border-[#D9A18B]/25 bg-[#3B1F14]">
                <a
                  href="#poojai"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    if (onOpenPoojaiPage) {
                      onOpenPoojaiPage();
                    } else {
                      handleNavClick(e, '#pooja-pandits', 'pooja-pandits');
                    }
                  }}
                  className="w-full py-3 px-4 rounded-lg font-bold text-sm text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] border border-[#D9A18B]/60 shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <Sparkles className="w-4 h-4 text-[#FF7A59]" />
                  <span>{language === 'ta' ? 'பூஜை பதிவு செய்க' : 'Book Pooja'}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Dimmed Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 xl:hidden"
          aria-hidden="true"
        />
      )}
    </>
  );
};
