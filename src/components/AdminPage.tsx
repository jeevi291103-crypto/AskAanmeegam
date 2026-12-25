import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Flame,
  ImagePlus,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Mic,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
  UserX,
  Users,
  Youtube,
  X,
} from 'lucide-react';
import {
  AanmeegathagavalarCategory,
  AanmeegathagavalarProfile,
  AdminUser,
  CategoryItem,
  CustomerUser,
  DailyUpdateItem,
  FestivalItem,
  Language,
  SiddharWorshipProfile,
  YouTubeChannelSettings,
} from '../types';
import { adminApi, AdminAuthStatusResponse } from '../services/api';

type AdminTab =
  | 'overview'
  | 'daily-updates'
  | 'festivals'
  | 'speakers'
  | 'youtube'
  | 'website-content'
  | 'siddhars'
  | 'users';

interface AdminPageProps {
  language: Language;
  onBackToSite: () => void;
  onContentChanged: () => Promise<void> | void;
}

interface WebsiteContentAdminItem {
  key: string;
  label: string;
  valueTa: string;
  valueEn: string;
  imageUrl: string;
  updatedAt: string;
}

interface YouTubeAdminVideo {
  video_id: string;
  title: string;
  published_at: string;
  thumbnail_url: string;
  video_url: string;
  views_label: string;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  language,
  onBackToSite,
  onContentChanged,
}) => {
  const [authStatus, setAuthStatus] = useState<AdminAuthStatusResponse | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [authError, setAuthError] = useState('');

  // Login / First-run setup fields
  const [adminUsername, setAdminUsername] = useState('admin');
  const [adminPassword, setAdminPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Delete confirmation modal state
  const [pendingDelete, setPendingDelete] = useState<{
    label: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // Module states
  const [counts, setCounts] = useState({
    dailyUpdates: 0,
    categories: 0,
    festivals: 0,
    speakers: 0,
    siddhars: 0,
    youtubeVideos: 0,
    users: 0,
  });

  // Daily updates & categories
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [dailyUpdates, setDailyUpdates] = useState<DailyUpdateItem[]>([]);
  const [dailySearch, setDailySearch] = useState('');
  const [newCatTa, setNewCatTa] = useState('');
  const [newCatEn, setNewCatEn] = useState('');
  const [editingUpdate, setEditingUpdate] = useState<Partial<DailyUpdateItem> | null>(null);

  // Festivals
  const [festivals, setFestivals] = useState<FestivalItem[]>([]);
  const [festivalSearch, setFestivalSearch] = useState('');
  const [editingFestival, setEditingFestival] = useState<Partial<FestivalItem> | null>(null);

  // Speakers
  const [speakers, setSpeakers] = useState<AanmeegathagavalarProfile[]>([]);
  const [editingSpeaker, setEditingSpeaker] = useState<
    (Partial<AanmeegathagavalarProfile> & { displayOrder?: number }) | null
  >(null);
  const [speakerAreasTaInput, setSpeakerAreasTaInput] = useState('');
  const [speakerAreasEnInput, setSpeakerAreasEnInput] = useState('');
  const [speakerTopicsTaInput, setSpeakerTopicsTaInput] = useState('');
  const [speakerTopicsEnInput, setSpeakerTopicsEnInput] = useState('');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryCaptionTa, setNewGalleryCaptionTa] = useState('');

  // Siddhars
  const [siddhars, setSiddhars] = useState<SiddharWorshipProfile[]>([]);
  const [editingSiddhar, setEditingSiddhar] = useState<Partial<SiddharWorshipProfile> | null>(
    null
  );

  // Website content
  const [contentItems, setContentItems] = useState<WebsiteContentAdminItem[]>([]);
  const [editingContent, setEditingContent] = useState<WebsiteContentAdminItem | null>(null);

  // YouTube
  const [ytSettings, setYtSettings] = useState<YouTubeChannelSettings | null>(null);
  const [ytVideos, setYtVideos] = useState<YouTubeAdminVideo[]>([]);
  const [ytChannelUrlInput, setYtChannelUrlInput] = useState('');
  const [ytChannelHandleInput, setYtChannelHandleInput] = useState('');
  const [ytChannelNameInput, setYtChannelNameInput] = useState('');
  const [ytLimitInput, setYtLimitInput] = useState(8);
  const [ytSyncing, setYtSyncing] = useState(false);

  // Users
  const [users, setUsers] = useState<Omit<CustomerUser, 'role'>[]>([]);
  const [userSearch, setUserSearch] = useState('');

  const showToast = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  }, []);

  const loadAllAdminData = useCallback(async () => {
    try {
      const [ov, cats, du, fest, spk, sid, wc, yt, usr] = await Promise.all([
        adminApi.getOverview(),
        adminApi.getCategories(),
        adminApi.getDailyUpdates(),
        adminApi.getFestivals(),
        adminApi.getSpeakers(),
        adminApi.getSiddhars(),
        adminApi.getWebsiteContent(),
        adminApi.getYouTubeAdmin(),
        adminApi.getUsers(),
      ]);
      setCounts(ov.counts);
      setCategories(cats.categories);
      setDailyUpdates(du.dailyUpdates);
      setFestivals(fest.festivals);
      setSpeakers(spk.speakers);
      setSiddhars(sid.siddhars);
      setContentItems(wc.items);
      setYtSettings(yt.settings);
      setYtVideos(yt.videos);
      setYtChannelUrlInput(yt.settings.channelUrl);
      setYtChannelHandleInput(yt.settings.channelHandle);
      setYtChannelNameInput(yt.settings.channelName);
      setYtLimitInput(yt.settings.displayLimit);
      setUsers(usr.users);
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to load admin data.');
    }
  }, [showToast]);

  const checkAdminAuth = useCallback(async () => {
    setLoadingAuth(true);
    try {
      const status = await adminApi.getAuthStatus();
      setAuthStatus(status);
      if (status.defaultUsernameHint) {
        setAdminUsername(status.defaultUsernameHint);
      }
      if (status.authenticated && status.admin) {
        setAdminUser(status.admin);
        await loadAllAdminData();
      } else {
        setAdminUser(null);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to check admin session.');
    } finally {
      setLoadingAuth(false);
    }
  }, [loadAllAdminData]);

  useEffect(() => {
    void checkAdminAuth();
  }, [checkAdminAuth]);

  const handleAdminAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      const res = authStatus?.requiresFirstRunSetup
        ? await adminApi.setupFirstAdmin({
            username: adminUsername.trim(),
            password: adminPassword,
          })
        : await adminApi.login({
            username: adminUsername.trim(),
            password: adminPassword,
          });
      setAdminUser(res.admin);
      setAdminPassword('');
      await loadAllAdminData();
      showToast('ok', 'Admin session authenticated.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleAdminLogout = async () => {
    try {
      await adminApi.logout();
    } finally {
      setAdminUser(null);
      await checkAdminAuth();
    }
  };

  const handleFileUpload = async (
    file: File | undefined,
    fieldKey: string,
    onUrl: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingField(fieldKey);
    try {
      const { url } = await adminApi.uploadImage(file);
      onUrl(url);
      showToast('ok', 'Image uploaded securely.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingField(null);
    }
  };

  // Filtered lists
  const filteredUpdates = useMemo(() => {
    const q = dailySearch.toLowerCase().trim();
    if (!q) return dailyUpdates;
    return dailyUpdates.filter(
      (u) =>
        u.titleTa.toLowerCase().includes(q) ||
        u.title.toLowerCase().includes(q) ||
        u.categoryTa.toLowerCase().includes(q)
    );
  }, [dailyUpdates, dailySearch]);

  const filteredFestivals = useMemo(() => {
    const q = festivalSearch.toLowerCase().trim();
    if (!q) return festivals;
    return festivals.filter(
      (f) =>
        f.nameTa.toLowerCase().includes(q) ||
        f.name.toLowerCase().includes(q) ||
        f.gregorianDate.toLowerCase().includes(q) ||
        f.tamilMonth.toLowerCase().includes(q)
    );
  }, [festivals, festivalSearch]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.toLowerCase().trim();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.fullName.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.mobile.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  // Handlers: Categories
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatTa.trim()) return;
    try {
      await adminApi.createCategory({
        nameTa: newCatTa.trim(),
        nameEn: newCatEn.trim() || newCatTa.trim(),
      });
      setNewCatTa('');
      setNewCatEn('');
      await loadAllAdminData();
      await onContentChanged();
      showToast('ok', 'Category created.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not create category.');
    }
  };

  // Handlers: Daily Updates
  const handleSaveDailyUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUpdate) return;
    try {
      const matchedCat = categories.find((c) => c.id === editingUpdate.categoryId);
      const payload = {
        ...editingUpdate,
        categoryTa: matchedCat?.nameTa || editingUpdate.categoryTa || 'ஆன்மீகத் தகவல்',
        category: matchedCat?.nameEn || editingUpdate.category || 'Spiritual Guidance',
      };
      if (editingUpdate.id) {
        await adminApi.updateDailyUpdate(editingUpdate.id, payload);
        showToast('ok', 'Daily update saved.');
      } else {
        await adminApi.createDailyUpdate(payload);
        showToast('ok', 'Daily update created.');
      }
      setEditingUpdate(null);
      await loadAllAdminData();
      await onContentChanged();
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not save update.');
    }
  };

  // Handlers: Festivals
  const handleSaveFestival = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFestival) return;
    try {
      if (editingFestival.id) {
        await adminApi.updateFestival(editingFestival.id, editingFestival);
        showToast('ok', 'Festival updated.');
      } else {
        await adminApi.createFestival(editingFestival);
        showToast('ok', 'Festival created.');
      }
      setEditingFestival(null);
      await loadAllAdminData();
      await onContentChanged();
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not save festival.');
    }
  };

  // Handlers: Speakers
  const openSpeakerEditor = (speaker?: AanmeegathagavalarProfile & { displayOrder?: number }) => {
    if (speaker) {
      setEditingSpeaker({ ...speaker });
      setSpeakerAreasTaInput((speaker.knowledgeAreasTa || []).join(', '));
      setSpeakerAreasEnInput((speaker.knowledgeAreasEn || []).join(', '));
      setSpeakerTopicsTaInput((speaker.featuredTopicsTa || []).join('\n'));
      setSpeakerTopicsEnInput((speaker.featuredTopicsEn || []).join('\n'));
    } else {
      setEditingSpeaker({
        nameTa: '',
        nameEn: '',
        designationTa: 'ஆன்மீகத் தகவலாளர்',
        designationEn: 'Aanmeega Thagavalar',
        cityTa: '',
        cityEn: '',
        experienceLabelTa: '',
        experienceLabelEn: '',
        shortIntroTa: '',
        shortIntroEn: '',
        fullBioTa: '',
        fullBioEn: '',
        spiritualBackgroundTa: '',
        spiritualBackgroundEn: '',
        spiritualActivitiesTa: '',
        spiritualActivitiesEn: '',
        contributionsTa: '',
        contributionsEn: '',
        relatedEventsTa: '',
        relatedEventsEn: '',
        knowledgeCategory: 'spiritual-discourse',
        portrait: '/assets/prighu_prabhagaran.jpg',
        galleryPhotos: [],
        displayOrder: speakers.length + 1,
      });
      setSpeakerAreasTaInput('');
      setSpeakerAreasEnInput('');
      setSpeakerTopicsTaInput('');
      setSpeakerTopicsEnInput('');
    }
    setNewGalleryUrl('');
    setNewGalleryCaptionTa('');
  };

  const handleSaveSpeaker = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSpeaker) return;
    const splitComma = (s: string) =>
      s
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean);
    const splitLines = (s: string) =>
      s
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean);

    const payload = {
      ...editingSpeaker,
      knowledgeAreasTa: splitComma(speakerAreasTaInput),
      knowledgeAreasEn: splitComma(speakerAreasEnInput),
      featuredTopicsTa: splitLines(speakerTopicsTaInput),
      featuredTopicsEn: splitLines(speakerTopicsEnInput),
    };

    try {
      if (editingSpeaker.id) {
        await adminApi.updateSpeaker(editingSpeaker.id, payload);
        showToast('ok', 'Speaker profile updated.');
      } else {
        await adminApi.createSpeaker(payload);
        showToast('ok', 'Speaker profile added.');
      }
      setEditingSpeaker(null);
      await loadAllAdminData();
      await onContentChanged();
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not save speaker.');
    }
  };

  // Handlers: Siddhars
  const handleSaveSiddhar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSiddhar) return;
    const targetId = editingSiddhar.id || `siddhar-${Date.now()}`;
    try {
      await adminApi.saveSiddhar(targetId, editingSiddhar);
      setEditingSiddhar(null);
      await loadAllAdminData();
      await onContentChanged();
      showToast('ok', 'Siddhar profile saved.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not save Siddhar profile.');
    }
  };

  // Handlers: Website Content
  const handleSaveContentBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContent) return;
    try {
      await adminApi.updateWebsiteContent(editingContent.key, {
        valueTa: editingContent.valueTa,
        valueEn: editingContent.valueEn,
        imageUrl: editingContent.imageUrl,
      });
      setEditingContent(null);
      await loadAllAdminData();
      await onContentChanged();
      showToast('ok', 'Website content updated.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to update website content.');
    }
  };

  // Handlers: YouTube
  const handleSaveYouTubeSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setYtSyncing(true);
    try {
      await adminApi.updateYouTubeSettings({
        channelUrl: ytChannelUrlInput.trim(),
        channelHandle: ytChannelHandleInput.trim(),
        channelName: ytChannelNameInput.trim(),
        displayLimit: Number(ytLimitInput) || 8,
      });
      await loadAllAdminData();
      await onContentChanged();
      showToast('ok', 'YouTube settings saved & latest videos synced.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to update YouTube settings.');
    } finally {
      setYtSyncing(false);
    }
  };

  const handleManualYouTubeRefresh = async () => {
    setYtSyncing(true);
    try {
      const res = await adminApi.refreshYouTube();
      await loadAllAdminData();
      await onContentChanged();
      showToast(
        res.synced ? 'ok' : 'err',
        res.synced
          ? 'Latest @ASKAANMEEGAM videos synced successfully.'
          : 'Could not reach YouTube feed right now; showing cached videos.'
      );
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Sync failed.');
    } finally {
      setYtSyncing(false);
    }
  };

  // ============================================================================
  // RENDER AUTH GATE
  // ============================================================================
  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-[#FFF8F2] flex items-center justify-center p-6">
        <div className="text-center space-y-2 text-[#7A2E1E]">
          <ShieldCheck className="w-10 h-10 mx-auto text-[#FF7A59] animate-pulse" />
          <p className="font-heading font-bold">Loading Admin Portal...</p>
        </div>
      </div>
    );
  }

  if (!adminUser) {
    const isSetup = Boolean(authStatus?.requiresFirstRunSetup);
    return (
      <div
        data-testid="admin-login-screen"
        className="min-h-screen bg-[#FFF8F2] flex items-center justify-center p-4 sm:p-8"
      >
        <div className="w-full max-w-md rounded-2xl bg-[#FFFFFF] border-2 border-[#D9A18B] shadow-2xl overflow-hidden">
          <div className="p-6 bg-[#3B1F14] text-[#FFF8F2] border-b border-[#D9A18B]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#7A2E1E] flex items-center justify-center border border-[#D9A18B]/60">
                <ShieldCheck className="w-5 h-5 text-[#FF7A59]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#F4E4DC]">
                  Ask Aanmeegam
                </p>
                <h1 className="text-lg font-heading font-bold">
                  {isSetup ? 'Initial Admin Setup' : 'Admin Portal Login'}
                </h1>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Site</span>
            </button>
          </div>

          <form onSubmit={handleAdminAuthSubmit} className="p-6 space-y-4 text-sm text-[#3B1F14]">
            {isSetup && (
              <div className="p-3 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] text-xs text-[#3B1F14]">
                Create your administrator credentials to lock and manage the ASK AANMEEGAM Admin Panel.
              </div>
            )}

            {authError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-[#F4E4DC] border border-[#FF7A59] text-[#7A2E1E] text-xs font-medium"
              >
                {authError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#7A2E1E] mb-1">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#7A2E1E] mb-1">
                {isSetup ? 'Create Admin Password (min 8 chars)' : 'Admin Password'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={isSetup ? 8 : 1}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-lg font-bold text-[#FFF8F2] bg-[#7A2E1E] hover:bg-[#FF7A59] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {authSubmitting
                ? 'Authenticating...'
                : isSetup
                ? 'Create Admin Account & Enter Panel'
                : 'Sign In to Admin Panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER ADMIN DASHBOARD SHELL
  // ============================================================================
  const navTabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'daily-updates', label: 'Daily Updates', icon: Sparkles },
    { id: 'festivals', label: 'Festivals & Vratas', icon: CalendarDays },
    { id: 'speakers', label: 'ஆன்மீகத் தகவலாளர்கள்', icon: Mic },
    { id: 'youtube', label: 'YouTube (@ASKAANMEEGAM)', icon: Youtube },
    { id: 'website-content', label: 'Website Content', icon: FileText },
    { id: 'siddhars', label: 'Siddhar Worship', icon: Flame },
    { id: 'users', label: 'Registered Users', icon: Users },
  ];

  const handleToggleDailyPublish = async (item: DailyUpdateItem) => {
    const nextPublished = item.isPublished === false;
    try {
      await adminApi.updateDailyUpdate(item.id, { ...item, isPublished: nextPublished });
      await loadAllAdminData();
      await onContentChanged();
      showToast('ok', nextPublished ? 'Daily update published.' : 'Daily update unpublished.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not update publish status.');
    }
  };

  const handleToggleFestivalPublish = async (fest: FestivalItem) => {
    const nextPublished = fest.isPublished === false;
    try {
      await adminApi.updateFestival(fest.id, { ...fest, isPublished: nextPublished });
      await loadAllAdminData();
      await onContentChanged();
      showToast('ok', nextPublished ? 'Festival published.' : 'Festival unpublished.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Could not update festival status.');
    }
  };

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-[#FFF8F2] text-[#3B1F14] flex flex-col">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#7A2E1E] text-[#FFF8F2] border-b border-[#D9A18B]/40 px-4 sm:px-6 py-3 shadow-md">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen((v) => !v)}
              aria-label="Toggle admin sidebar menu"
              aria-expanded={mobileSidebarOpen}
              className="lg:hidden min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg bg-[#3B1F14] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/40 cursor-pointer"
            >
              {mobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <ShieldCheck className="w-6 h-6 text-[#FF7A59] shrink-0" />
            <div>
              <h1 className="text-base sm:text-lg font-heading font-bold text-[#FFF8F2]">
                ASK AANMEEGAM · Admin Management Panel
              </h1>
              <p className="text-[11px] text-[#F4E4DC]">
                Signed in as @{adminUser.username}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#3B1F14] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/40 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === 'ta' ? 'இணையதளம் காண்க' : 'View Website'}</span>
            </button>
            <button
              type="button"
              onClick={handleAdminLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#6B3A24] hover:bg-[#FF7A59] text-[#FFF8F2] border border-[#D9A18B]/40 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          data-testid="admin-toast"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl border text-xs sm:text-sm font-semibold flex items-center gap-2 ${
            toast.type === 'ok'
              ? 'bg-[#3B1F14] text-[#FFF8F2] border-[#FF7A59]'
              : 'bg-[#7A2E1E] text-[#FFF8F2] border-[#FF7A59]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-[#FF7A59] shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row">
        {/* Left Sidebar Navigation (Dark Chocolate #3B1F14, 240-260px Desktop / Collapsible Drawer Mobile) */}
        <aside
          data-testid="admin-sidebar"
          className={`${
            mobileSidebarOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-[252px] shrink-0 bg-[#3B1F14] text-[#FFF8F2] border-b lg:border-b-0 lg:border-r border-[#D9A18B]/30 p-3.5`}
        >
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#D9A18B]">
            Management Modules
          </p>
          <nav aria-label="Admin Modules" className="flex flex-col gap-1.5">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`admin-tab-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF7A59] text-[#FFFFFF] shadow-sm'
                      : 'text-[#F4E4DC] hover:bg-[#6B3A24] hover:text-[#FFFFFF]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Workspace Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6 bg-[#FFF8F2]">
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <section className="space-y-6">
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-6 shadow-xs">
                <h2 className="text-xl font-heading font-bold text-[#7A2E1E] mb-1">
                  Dashboard Overview
                </h2>
                <p className="text-xs sm:text-sm text-[#6B3A24]">
                  Manage spiritual content, speakers, festivals, YouTube sync, and devotee accounts from one place. Changes save to the database and reflect live on the website.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                  {[
                    { label: 'Daily Updates', value: counts.dailyUpdates, tab: 'daily-updates' as AdminTab },
                    { label: 'Categories', value: counts.categories, tab: 'daily-updates' as AdminTab },
                    { label: 'Festivals & Vratas', value: counts.festivals, tab: 'festivals' as AdminTab },
                    { label: 'Thagavalargal', value: counts.speakers, tab: 'speakers' as AdminTab },
                    { label: 'YouTube Videos', value: counts.youtubeVideos, tab: 'youtube' as AdminTab },
                    { label: 'Siddhar Profiles', value: counts.siddhars, tab: 'siddhars' as AdminTab },
                    { label: 'Registered Users', value: counts.users, tab: 'users' as AdminTab },
                  ].map((stat) => (
                    <button
                      key={stat.label}
                      type="button"
                      onClick={() => setActiveTab(stat.tab)}
                      className="p-4 rounded-xl bg-[#F4E4DC] hover:bg-[#FFF8F2] border border-[#D9A18B] hover:border-[#FF7A59] text-left transition-colors cursor-pointer"
                    >
                      <p className="text-2xl font-heading font-bold text-[#7A2E1E] tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-xs font-semibold text-[#6B3A24] mt-1">{stat.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 2. DAILY UPDATES & CATEGORIES */}
          {activeTab === 'daily-updates' && (
            <section className="space-y-6">
              {/* Categories Strip */}
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
                <h3 className="text-base font-heading font-bold text-[#7A2E1E]">
                  Daily Updates Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F4E4DC] border border-[#D9A18B] text-xs font-semibold text-[#3B1F14]"
                    >
                      <span>{cat.nameTa}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingDelete({
                            label: `Delete category "${cat.nameTa}"?`,
                            onConfirm: async () => {
                              await adminApi.deleteCategory(cat.id);
                              await loadAllAdminData();
                              await onContentChanged();
                              showToast('ok', 'Category deleted.');
                            },
                          })
                        }
                        aria-label={`Delete ${cat.nameTa}`}
                        className="text-[#7A2E1E] hover:text-[#FF7A59] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddCategory} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  <input
                    type="text"
                    required
                    value={newCatTa}
                    onChange={(e) => setNewCatTa(e.target.value)}
                    placeholder="New Category (Tamil)"
                    className="px-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <input
                    type="text"
                    value={newCatEn}
                    onChange={(e) => setNewCatEn(e.target.value)}
                    placeholder="New Category (English)"
                    className="px-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                  >
                    + Add Category
                  </button>
                </form>
              </div>

              {/* Daily Updates CRUD */}
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                    Manage Daily Updates
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingUpdate({
                        categoryId: categories[0]?.id || 'cat-sadhana',
                        titleTa: '',
                        title: '',
                        summaryTa: '',
                        summary: '',
                        detailsTa: '',
                        details: '',
                        highlightTextTa: '',
                        highlightText: '',
                        iconName: 'Sparkles',
                        imageUrl: '',
                        isPublished: true,
                        sortOrder: dailyUpdates.length + 1,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Daily Update</span>
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={dailySearch}
                    onChange={(e) => setDailySearch(e.target.value)}
                    placeholder="Filter daily updates..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>

                <div className="divide-y divide-[#D9A18B]/40">
                  {filteredUpdates.map((item) => {
                    const isPub = item.isPublished !== false;
                    return (
                      <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold uppercase text-[#A67B5B]">
                              {item.categoryTa}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border ${
                                isPub
                                  ? 'bg-[#F4E4DC] text-[#7A2E1E] border-[#D9A18B]'
                                  : 'bg-[#FFF8F2] text-[#6B3A24] border-[#D9A18B]'
                              }`}
                            >
                              {isPub ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3 text-[#7A2E1E]" />
                                  <span>Published</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3 h-3 text-[#6B3A24]" />
                                  <span>Unpublished</span>
                                </>
                              )}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-[#7A2E1E]">{item.titleTa}</h4>
                          <p className="text-xs text-[#6B3A24] line-clamp-1">{item.summaryTa}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            data-testid={`toggle-daily-publish-${item.id}`}
                            onClick={() => void handleToggleDailyPublish(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF8F2] hover:bg-[#F4E4DC] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                          >
                            {isPub ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            <span>{isPub ? 'Unpublish' : 'Publish'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingUpdate({ ...item })}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingDelete({
                                label: `Delete daily update "${item.titleTa}"?`,
                                onConfirm: async () => {
                                  await adminApi.deleteDailyUpdate(item.id);
                                  await loadAllAdminData();
                                  await onContentChanged();
                                  showToast('ok', 'Daily update deleted.');
                                },
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#7A2E1E] text-[#7A2E1E] hover:text-[#FFF8F2] border border-[#7A2E1E] text-xs font-semibold cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* 3. FESTIVALS & VRATAS */}
          {activeTab === 'festivals' && (
            <section className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                  Manage Festivals & Vrata Days (பண்டிகைகள் & விரத தினங்கள்)
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingFestival({
                      nameTa: '',
                      name: '',
                      tamilMonth: '',
                      gregorianDate: '',
                      dayTa: '',
                      dayEn: '',
                      importanceTa: '',
                      importance: '',
                      traditionalImportanceTa: '',
                      traditionalImportanceEn: '',
                      ritualsTa: '',
                      rituals: '',
                      relevantInfoTa: '',
                      relevantInfoEn: '',
                      imageUrl: '',
                      isPublished: true,
                      sortOrder: festivals.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Festival</span>
                </button>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={festivalSearch}
                  onChange={(e) => setFestivalSearch(e.target.value)}
                  placeholder="Search festivals..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div className="divide-y divide-[#D9A18B]/40">
                {filteredFestivals.map((fest) => {
                  const isPub = fest.isPublished !== false;
                  return (
                    <div key={fest.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        {fest.imageUrl && (
                          <img
                            src={fest.imageUrl}
                            alt={fest.nameTa}
                            className="w-12 h-12 rounded-lg object-cover border border-[#D9A18B] shrink-0"
                          />
                        )}
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold text-[#A67B5B]">
                              {fest.tamilMonth} · {fest.gregorianDate} {fest.dayTa ? `(${fest.dayTa})` : ''}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border ${
                                isPub
                                  ? 'bg-[#F4E4DC] text-[#7A2E1E] border-[#D9A18B]'
                                  : 'bg-[#FFF8F2] text-[#6B3A24] border-[#D9A18B]'
                              }`}
                            >
                              {isPub ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3 text-[#7A2E1E]" />
                                  <span>Published</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3 h-3 text-[#6B3A24]" />
                                  <span>Unpublished</span>
                                </>
                              )}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-[#7A2E1E]">{fest.nameTa}</h4>
                          <p className="text-xs text-[#6B3A24] line-clamp-1">{fest.importanceTa}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          data-testid={`toggle-festival-publish-${fest.id}`}
                          onClick={() => void handleToggleFestivalPublish(fest)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF8F2] hover:bg-[#F4E4DC] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                        >
                          {isPub ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isPub ? 'Unpublish' : 'Publish'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingFestival({ ...fest })}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingDelete({
                              label: `Delete festival "${fest.nameTa}"?`,
                              onConfirm: async () => {
                                await adminApi.deleteFestival(fest.id);
                                await loadAllAdminData();
                                await onContentChanged();
                                showToast('ok', 'Festival deleted.');
                              },
                            })
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#7A2E1E] text-[#7A2E1E] hover:text-[#FFF8F2] border border-[#7A2E1E] text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. AANMEEGATHAGAVALARGAL */}
          {activeTab === 'speakers' && (
            <section className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                    Manage ஆன்மீகத் தகவலாளர்கள் (Speakers)
                  </h2>
                  <p className="text-xs text-[#6B3A24]">
                    Public profile views are strictly read-only. Manage speaker biographies, portraits, gallery photos, and display order here.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openSpeakerEditor()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Speaker</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {speakers.map((spk) => (
                  <div
                    key={spk.id}
                    className="p-4 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] flex items-center gap-4"
                  >
                    <img
                      src={spk.portrait}
                      alt={spk.nameTa}
                      className="w-16 h-20 rounded-lg object-cover object-top border border-[#D9A18B] shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="text-sm font-bold text-[#7A2E1E] truncate">{spk.nameTa}</h4>
                      <p className="text-xs text-[#6B3A24] truncate">{spk.nameEn}</p>
                      <div className="flex items-center gap-2 pt-1.5">
                        <button
                          type="button"
                          onClick={() => openSpeakerEditor(spk)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFFFFF] hover:bg-[#FF7A59] text-[#3B1F14] hover:text-[#FFFFFF] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingDelete({
                              label: `Delete speaker "${spk.nameTa}"?`,
                              onConfirm: async () => {
                                await adminApi.deleteSpeaker(spk.id);
                                await loadAllAdminData();
                                await onContentChanged();
                                showToast('ok', 'Speaker deleted.');
                              },
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFFFFF] hover:bg-[#7A2E1E] text-[#7A2E1E] hover:text-[#FFF8F2] border border-[#7A2E1E] text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. YOUTUBE MANAGEMENT */}
          {activeTab === 'youtube' && (
            <section className="space-y-6">
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                      YouTube Channel Integration (@ASKAANMEEGAM)
                    </h2>
                    <p className="text-xs text-[#6B3A24]">
                      Last Synced:{' '}
                      {ytSettings?.lastSyncedAt
                        ? new Date(ytSettings.lastSyncedAt).toLocaleString()
                        : 'Pending initial sync'}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={ytSyncing}
                    onClick={handleManualYouTubeRefresh}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6B3A24] hover:bg-[#FF7A59] disabled:opacity-60 text-[#FFF8F2] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <RefreshCw className={`w-4 h-4 ${ytSyncing ? 'animate-spin' : ''}`} />
                    <span>{ytSyncing ? 'Syncing...' : 'Refresh Latest Videos'}</span>
                  </button>
                </div>

                <form onSubmit={handleSaveYouTubeSettings} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">Channel URL</label>
                    <input
                      type="url"
                      required
                      value={ytChannelUrlInput}
                      onChange={(e) => setYtChannelUrlInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">Channel Handle</label>
                    <input
                      type="text"
                      value={ytChannelHandleInput}
                      onChange={(e) => setYtChannelHandleInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">Channel Display Name</label>
                    <input
                      type="text"
                      value={ytChannelNameInput}
                      onChange={(e) => setYtChannelNameInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#7A2E1E] mb-1">Videos Display Count (1–15)</label>
                    <input
                      type="number"
                      min={1}
                      max={15}
                      value={ytLimitInput}
                      onChange={(e) => setYtLimitInput(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                    />
                  </div>
                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={ytSyncing}
                      className="px-5 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors"
                    >
                      Save YouTube Settings & Sync
                    </button>
                  </div>
                </form>
              </div>

              <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-3">
                <h3 className="text-base font-heading font-bold text-[#7A2E1E]">
                  Cached Channel Videos ({ytVideos.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ytVideos.map((v) => (
                    <a
                      key={v.video_id}
                      href={v.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl overflow-hidden border border-[#D9A18B] hover:border-[#FF7A59] bg-[#FFF8F2] transition-colors"
                    >
                      <img
                        src={v.thumbnail_url}
                        alt={v.title}
                        className="w-full aspect-video object-cover"
                      />
                      <div className="p-3 space-y-1">
                        <p className="text-xs font-bold text-[#7A2E1E] line-clamp-2">{v.title}</p>
                        <p className="text-[11px] text-[#A67B5B]">
                          {new Date(v.published_at).toLocaleDateString()} · {v.views_label}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 6. WEBSITE CONTENT */}
          {activeTab === 'website-content' && (
            <section className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
              <div>
                <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                  Website Content & Navigation Labels
                </h2>
                <p className="text-xs text-[#6B3A24]">
                  Edit navigation bar labels, hero copy, announcements, and section text directly.
                </p>
              </div>
              <div className="divide-y divide-[#D9A18B]/40">
                {contentItems.map((item) => (
                  <div key={item.key} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-[#7A2E1E]">{item.label}</h4>
                        <span className="text-[11px] font-mono text-[#A67B5B]">{item.key}</span>
                      </div>
                      <p className="text-xs text-[#6B3A24] line-clamp-2">{item.valueTa}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingContent({ ...item })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#3B1F14] hover:text-[#FFFFFF] border border-[#D9A18B] hover:border-[#FF7A59] text-xs font-semibold cursor-pointer shrink-0 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Content</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 7. SIDDHAR WORSHIP */}
          {activeTab === 'siddhars' && (
            <section className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                  Manage Siddhar Worship Profiles (சித்தர்களின் வழிபாடு)
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingSiddhar({
                      nameTa: '',
                      nameEn: '',
                      imageUrl: '',
                      introductionTa: '',
                      introductionEn: '',
                      spiritualBackgroundTa: '',
                      spiritualBackgroundEn: '',
                      worshipInfoTa: '',
                      worshipInfoEn: '',
                      relatedContentTa: '',
                      relatedContentEn: '',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Siddhar Profile</span>
                </button>
              </div>

              <div className="divide-y divide-[#D9A18B]/40">
                {siddhars.map((sid) => (
                  <div key={sid.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[#7A2E1E]">
                        {sid.nameTa} {sid.nameEn ? `(${sid.nameEn})` : ''}
                      </h4>
                      <p className="text-xs text-[#6B3A24] line-clamp-1">
                        {sid.introductionTa || 'No introduction added yet.'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingSiddhar({ ...sid })}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      {!sid.isDefault && (
                        <button
                          type="button"
                          onClick={() =>
                            setPendingDelete({
                              label: `Delete Siddhar profile "${sid.nameTa}"?`,
                              onConfirm: async () => {
                                await adminApi.deleteSiddhar(sid.id);
                                await loadAllAdminData();
                                await onContentChanged();
                                showToast('ok', 'Siddhar profile deleted.');
                              },
                            })
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#7A2E1E] text-[#7A2E1E] hover:text-[#FFF8F2] border border-[#7A2E1E] text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 8. REGISTERED USERS */}
          {activeTab === 'users' && (
            <section className="bg-[#FFFFFF] rounded-2xl border border-[#D9A18B] p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-heading font-bold text-[#7A2E1E]">
                  Registered Users ({users.length})
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-[#A67B5B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFF8F2] border border-[#D9A18B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              {filteredUsers.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#6B3A24] py-6 text-center">
                  No registered users found.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#D9A18B] text-[#7A2E1E]">
                        <th className="py-2 pr-3">Name & Username</th>
                        <th className="py-2 pr-3">Mobile / Email</th>
                        <th className="py-2 pr-3">Status</th>
                        <th className="py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9A18B]/40">
                      {filteredUsers.map((usr) => (
                        <tr key={usr.id}>
                          <td className="py-3 pr-3">
                            <p className="font-bold text-[#7A2E1E]">{usr.fullName}</p>
                            <p className="text-xs text-[#A67B5B]">@{usr.username}</p>
                          </td>
                          <td className="py-3 pr-3 text-xs">
                            <p className="text-[#3B1F14]">{usr.mobile || '—'}</p>
                            <p className="text-[#6B3A24]">{usr.email}</p>
                          </td>
                          <td className="py-3 pr-3 text-xs">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-semibold border ${
                                usr.isActive
                                  ? 'bg-[#F4E4DC] text-[#7A2E1E] border-[#D9A18B]'
                                  : 'bg-[#FFF8F2] text-[#7A2E1E] border-[#7A2E1E]'
                              }`}
                            >
                              {usr.isActive ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3 text-[#7A2E1E]" />
                                  <span>Active</span>
                                </>
                              ) : (
                                <>
                                  <UserX className="w-3 h-3 text-[#7A2E1E]" />
                                  <span>Suspended</span>
                                </>
                              )}
                            </span>
                          </td>
                          <td className="py-3 text-right space-x-2">
                            <button
                              type="button"
                              onClick={async () => {
                                await adminApi.toggleUserStatus(usr.id, !usr.isActive);
                                await loadAllAdminData();
                                showToast(
                                  'ok',
                                  usr.isActive ? 'User suspended.' : 'User reactivated.'
                                );
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
                            >
                              {usr.isActive ? (
                                <>
                                  <UserX className="w-3.5 h-3.5" />
                                  <span>Suspend</span>
                                </>
                              ) : (
                                <>
                                  <UserCheck className="w-3.5 h-3.5" />
                                  <span>Activate</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPendingDelete({
                                  label: `Delete user "@${usr.username}"?`,
                                  onConfirm: async () => {
                                    await adminApi.deleteUser(usr.id);
                                    await loadAllAdminData();
                                    showToast('ok', 'User deleted.');
                                  },
                                })
                              }
                              aria-label={`Delete user ${usr.username}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFFFFF] hover:bg-[#7A2E1E] text-[#7A2E1E] hover:text-[#FFF8F2] border border-[#7A2E1E] text-xs font-semibold cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </main>
      </div>

      {/* ================= MODALS ================= */}

      {/* Daily Update Edit Modal */}
      {editingUpdate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs">
          <div className="bg-[#FFF8F2] text-[#3B1F14] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#D9A18B] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9A18B] pb-3">
              <h3 className="text-lg font-heading font-bold text-[#7A2E1E]">
                {editingUpdate.id ? 'Edit Daily Update' : 'Create Daily Update'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingUpdate(null)}
                aria-label="Close daily update dialog"
                className="p-1.5 rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#7A2E1E] hover:text-[#FFFFFF] border border-[#D9A18B] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDailyUpdate} className="space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Category</label>
                  <select
                    value={editingUpdate.categoryId || ''}
                    onChange={(e) =>
                      setEditingUpdate({ ...editingUpdate, categoryId: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nameTa} ({c.nameEn})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Highlight Label (Tamil)</label>
                  <input
                    type="text"
                    value={editingUpdate.highlightTextTa || ''}
                    onChange={(e) =>
                      setEditingUpdate({ ...editingUpdate, highlightTextTa: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Title (Tamil) *</label>
                  <input
                    type="text"
                    required
                    value={editingUpdate.titleTa || ''}
                    onChange={(e) =>
                      setEditingUpdate({ ...editingUpdate, titleTa: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Title (English)</label>
                  <input
                    type="text"
                    value={editingUpdate.title || ''}
                    onChange={(e) =>
                      setEditingUpdate({ ...editingUpdate, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Image URL or Upload</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingUpdate.imageUrl || ''}
                    onChange={(e) =>
                      setEditingUpdate({ ...editingUpdate, imageUrl: e.target.value })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" />
                    <span>{uploadingField === 'daily-img' ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        void handleFileUpload(e.target.files?.[0], 'daily-img', (url) =>
                          setEditingUpdate((prev) => (prev ? { ...prev, imageUrl: url } : prev))
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Summary (Tamil) *</label>
                <textarea
                  rows={2}
                  required
                  value={editingUpdate.summaryTa || ''}
                  onChange={(e) =>
                    setEditingUpdate({ ...editingUpdate, summaryTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Summary (English)</label>
                <textarea
                  rows={2}
                  value={editingUpdate.summary || ''}
                  onChange={(e) =>
                    setEditingUpdate({ ...editingUpdate, summary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Full Details (Tamil)</label>
                <textarea
                  rows={3}
                  value={editingUpdate.detailsTa || ''}
                  onChange={(e) =>
                    setEditingUpdate({ ...editingUpdate, detailsTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingUpdate.isPublished !== false}
                  onChange={(e) =>
                    setEditingUpdate({ ...editingUpdate, isPublished: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#7A2E1E] cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-semibold text-[#3B1F14]">
                  Published (Visible on Website)
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingUpdate(null)}
                  className="px-4 py-2 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-bold cursor-pointer transition-colors"
                >
                  Save Daily Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Festival Edit Modal */}
      {editingFestival && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs">
          <div className="bg-[#FFF8F2] text-[#3B1F14] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#D9A18B] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9A18B] pb-3">
              <h3 className="text-lg font-heading font-bold text-[#7A2E1E]">
                {editingFestival.id ? 'Edit Festival / Vrata' : 'Add Festival / Vrata'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingFestival(null)}
                aria-label="Close festival dialog"
                className="p-1.5 rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#7A2E1E] hover:text-[#FFFFFF] border border-[#D9A18B] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveFestival} className="space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Festival Name (Tamil) *</label>
                  <input
                    type="text"
                    required
                    value={editingFestival.nameTa || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, nameTa: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Festival Name (English)</label>
                  <input
                    type="text"
                    value={editingFestival.name || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, name: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Date *</label>
                  <input
                    type="text"
                    required
                    value={editingFestival.gregorianDate || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, gregorianDate: e.target.value })
                    }
                    placeholder="e.g. Oct 24, 2026"
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Tamil Month / Star</label>
                  <input
                    type="text"
                    value={editingFestival.tamilMonth || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, tamilMonth: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Day / Timing (Tamil)</label>
                  <input
                    type="text"
                    value={editingFestival.dayTa || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, dayTa: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Day / Timing (English)</label>
                  <input
                    type="text"
                    value={editingFestival.dayEn || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, dayEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">
                  Festival Image URL or Upload
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editingFestival.imageUrl || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, imageUrl: e.target.value })
                    }
                    placeholder="/uploads/... or https://..."
                    className="flex-1 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" />
                    <span>{uploadingField === 'fest-img' ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        void handleFileUpload(e.target.files?.[0], 'fest-img', (url) =>
                          setEditingFestival((prev) => (prev ? { ...prev, imageUrl: url } : prev))
                        )
                      }
                    />
                  </label>
                </div>
                {editingFestival.imageUrl && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={editingFestival.imageUrl}
                      alt={editingFestival.nameTa || 'Festival preview'}
                      className="w-20 h-14 rounded-lg object-cover border border-[#D9A18B]"
                    />
                    <button
                      type="button"
                      onClick={() => setEditingFestival({ ...editingFestival, imageUrl: '' })}
                      className="text-xs font-semibold text-[#7A2E1E] hover:text-[#FF7A59] underline cursor-pointer"
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Short Significance (Tamil) *</label>
                <textarea
                  rows={2}
                  required
                  value={editingFestival.importanceTa || ''}
                  onChange={(e) =>
                    setEditingFestival({ ...editingFestival, importanceTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Traditional Importance (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingFestival.traditionalImportanceTa || ''}
                  onChange={(e) =>
                    setEditingFestival({
                      ...editingFestival,
                      traditionalImportanceTa: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Observance & Rituals (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingFestival.ritualsTa || ''}
                  onChange={(e) =>
                    setEditingFestival({ ...editingFestival, ritualsTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Relevant Temple / Pooja Info (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingFestival.relevantInfoTa || ''}
                  onChange={(e) =>
                    setEditingFestival({ ...editingFestival, relevantInfoTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4E4DC] border border-[#D9A18B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingFestival.isPublished !== false}
                  onChange={(e) =>
                    setEditingFestival({ ...editingFestival, isPublished: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#7A2E1E] cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-semibold text-[#3B1F14]">
                  Published (Visible on Website)
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingFestival(null)}
                  className="px-4 py-2 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-bold cursor-pointer transition-colors"
                >
                  Save Festival
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Speaker Edit Modal */}
      {editingSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs">
          <div className="bg-[#FFF8F2] text-[#3B1F14] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#D9A18B] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9A18B] pb-3">
              <h3 className="text-lg font-heading font-bold text-[#7A2E1E]">
                {editingSpeaker.id ? `Edit ${editingSpeaker.nameTa}` : 'Add New Speaker'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSpeaker(null)}
                aria-label="Close speaker dialog"
                className="p-1.5 rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#7A2E1E] hover:text-[#FFFFFF] border border-[#D9A18B] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSpeaker} className="space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Name (Tamil) *</label>
                  <input
                    type="text"
                    required
                    value={editingSpeaker.nameTa || ''}
                    onChange={(e) =>
                      setEditingSpeaker({ ...editingSpeaker, nameTa: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Name (English)</label>
                  <input
                    type="text"
                    value={editingSpeaker.nameEn || ''}
                    onChange={(e) =>
                      setEditingSpeaker({ ...editingSpeaker, nameEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Category</label>
                  <select
                    value={editingSpeaker.knowledgeCategory || 'spiritual-discourse'}
                    onChange={(e) =>
                      setEditingSpeaker({
                        ...editingSpeaker,
                        knowledgeCategory: e.target.value as AanmeegathagavalarCategory,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  >
                    <option value="spiritual-discourse">Spiritual Discourse</option>
                    <option value="temple-heritage">Temple Heritage</option>
                    <option value="devotional-literature">Devotional Literature</option>
                    <option value="meditation-ethics">Meditation & Ethics</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Display Order</label>
                  <input
                    type="number"
                    value={editingSpeaker.displayOrder ?? 1}
                    onChange={(e) =>
                      setEditingSpeaker({
                        ...editingSpeaker,
                        displayOrder: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Portrait Image URL or Upload *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={editingSpeaker.portrait || ''}
                    onChange={(e) =>
                      setEditingSpeaker({ ...editingSpeaker, portrait: e.target.value })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" />
                    <span>{uploadingField === 'spk-portrait' ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        void handleFileUpload(e.target.files?.[0], 'spk-portrait', (url) =>
                          setEditingSpeaker((prev) => (prev ? { ...prev, portrait: url } : prev))
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Introduction (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingSpeaker.shortIntroTa || ''}
                  onChange={(e) =>
                    setEditingSpeaker({ ...editingSpeaker, shortIntroTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Biography (Tamil)</label>
                <textarea
                  rows={3}
                  value={editingSpeaker.fullBioTa || ''}
                  onChange={(e) =>
                    setEditingSpeaker({ ...editingSpeaker, fullBioTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Spiritual Activities (Tamil)</label>
                  <textarea
                    rows={2}
                    value={editingSpeaker.spiritualActivitiesTa || ''}
                    onChange={(e) =>
                      setEditingSpeaker({
                        ...editingSpeaker,
                        spiritualActivitiesTa: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Contributions (Tamil)</label>
                  <textarea
                    rows={2}
                    value={editingSpeaker.contributionsTa || ''}
                    onChange={(e) =>
                      setEditingSpeaker({
                        ...editingSpeaker,
                        contributionsTa: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Related Events (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingSpeaker.relatedEventsTa || ''}
                  onChange={(e) =>
                    setEditingSpeaker({ ...editingSpeaker, relatedEventsTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">
                    Knowledge Areas (Tamil, comma-separated)
                  </label>
                  <input
                    type="text"
                    value={speakerAreasTaInput}
                    onChange={(e) => setSpeakerAreasTaInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">
                    Knowledge Areas (English, comma-separated)
                  </label>
                  <input
                    type="text"
                    value={speakerAreasEnInput}
                    onChange={(e) => setSpeakerAreasEnInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              {/* Admin-only Gallery Management */}
              <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#D9A18B] space-y-2.5">
                <p className="font-bold text-[#7A2E1E]">Speaker Gallery Photos</p>
                <div className="flex flex-wrap gap-2">
                  {(editingSpeaker.galleryPhotos || []).map((g) => (
                    <div key={g.id} className="relative w-16 h-20 rounded border border-[#D9A18B] overflow-hidden">
                      <img src={g.src} alt={g.captionTa} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setEditingSpeaker({
                            ...editingSpeaker,
                            galleryPhotos: (editingSpeaker.galleryPhotos || []).filter(
                              (x) => x.id !== g.id
                            ),
                          })
                        }
                        aria-label={`Remove ${g.captionTa}`}
                        className="absolute top-0.5 right-0.5 p-0.5 rounded bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={newGalleryUrl}
                    onChange={(e) => setNewGalleryUrl(e.target.value)}
                    placeholder="Photo URL"
                    className="px-2.5 py-1.5 rounded bg-[#FFF8F2] border border-[#D9A18B]"
                  />
                  <input
                    type="text"
                    value={newGalleryCaptionTa}
                    onChange={(e) => setNewGalleryCaptionTa(e.target.value)}
                    placeholder="Caption (Tamil)"
                    className="px-2.5 py-1.5 rounded bg-[#FFF8F2] border border-[#D9A18B]"
                  />
                  <div className="flex gap-1.5">
                    <label className="px-2.5 py-1.5 rounded bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors">
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          void handleFileUpload(e.target.files?.[0], 'spk-gal', (url) =>
                            setNewGalleryUrl(url)
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        if (!newGalleryUrl.trim()) return;
                        setEditingSpeaker({
                          ...editingSpeaker,
                          galleryPhotos: [
                            ...(editingSpeaker.galleryPhotos || []),
                            {
                              id: `gal-${Date.now()}`,
                              src: newGalleryUrl.trim(),
                              captionTa: newGalleryCaptionTa.trim() || editingSpeaker.nameTa || 'Gallery',
                              captionEn: newGalleryCaptionTa.trim() || editingSpeaker.nameEn || 'Gallery',
                            },
                          ],
                        });
                        setNewGalleryUrl('');
                        setNewGalleryCaptionTa('');
                      }}
                      className="px-3 py-1.5 rounded bg-[#6B3A24] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSpeaker(null)}
                  className="px-4 py-2 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-bold cursor-pointer transition-colors"
                >
                  Save Speaker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Siddhar Edit Modal */}
      {editingSiddhar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs">
          <div className="bg-[#FFF8F2] text-[#3B1F14] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#D9A18B] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9A18B] pb-3">
              <h3 className="text-lg font-heading font-bold text-[#7A2E1E]">
                {editingSiddhar.id ? `Edit ${editingSiddhar.nameTa}` : 'Add Siddhar Profile'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSiddhar(null)}
                aria-label="Close siddhar dialog"
                className="p-1.5 rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#7A2E1E] hover:text-[#FFFFFF] border border-[#D9A18B] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveSiddhar} className="space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Name (Tamil) *</label>
                  <input
                    type="text"
                    required
                    value={editingSiddhar.nameTa || ''}
                    onChange={(e) =>
                      setEditingSiddhar({ ...editingSiddhar, nameTa: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#7A2E1E] mb-1">Name (English)</label>
                  <input
                    type="text"
                    value={editingSiddhar.nameEn || ''}
                    onChange={(e) =>
                      setEditingSiddhar({ ...editingSiddhar, nameEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Image URL or Upload</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingSiddhar.imageUrl || ''}
                    onChange={(e) =>
                      setEditingSiddhar({ ...editingSiddhar, imageUrl: e.target.value })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" />
                    <span>{uploadingField === 'sid-img' ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        void handleFileUpload(e.target.files?.[0], 'sid-img', (url) =>
                          setEditingSiddhar((prev) => (prev ? { ...prev, imageUrl: url } : prev))
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Introduction (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingSiddhar.introductionTa || ''}
                  onChange={(e) =>
                    setEditingSiddhar({ ...editingSiddhar, introductionTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Spiritual Background (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingSiddhar.spiritualBackgroundTa || ''}
                  onChange={(e) =>
                    setEditingSiddhar({
                      ...editingSiddhar,
                      spiritualBackgroundTa: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Worship Info (Tamil)</label>
                <textarea
                  rows={2}
                  value={editingSiddhar.worshipInfoTa || ''}
                  onChange={(e) =>
                    setEditingSiddhar({ ...editingSiddhar, worshipInfoTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSiddhar(null)}
                  className="px-4 py-2 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-bold cursor-pointer transition-colors"
                >
                  Save Siddhar Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Website Content Edit Modal */}
      {editingContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs">
          <div className="bg-[#FFF8F2] text-[#3B1F14] rounded-2xl max-w-xl w-full border-2 border-[#D9A18B] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9A18B] pb-3">
              <h3 className="text-lg font-heading font-bold text-[#7A2E1E]">
                Edit: {editingContent.label}
              </h3>
              <button
                type="button"
                onClick={() => setEditingContent(null)}
                aria-label="Close content dialog"
                className="p-1.5 rounded-full bg-[#F4E4DC] hover:bg-[#FF7A59] text-[#7A2E1E] hover:text-[#FFFFFF] border border-[#D9A18B] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveContentBlock} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Tamil Text</label>
                <textarea
                  rows={3}
                  value={editingContent.valueTa}
                  onChange={(e) =>
                    setEditingContent({ ...editingContent, valueTa: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">English Text</label>
                <textarea
                  rows={3}
                  value={editingContent.valueEn}
                  onChange={(e) =>
                    setEditingContent({ ...editingContent, valueEn: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#7A2E1E] mb-1">Optional Image URL / Upload</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingContent.imageUrl}
                    onChange={(e) =>
                      setEditingContent({ ...editingContent, imageUrl: e.target.value })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9A18B] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-semibold cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        void handleFileUpload(e.target.files?.[0], 'wc-img', (url) =>
                          setEditingContent((prev) => (prev ? { ...prev, imageUrl: url } : prev))
                        )
                      }
                    />
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingContent(null)}
                  className="px-4 py-2 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] font-bold cursor-pointer transition-colors"
                >
                  Save Content
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B1F14]/75 backdrop-blur-xs"
        >
          <div className="bg-[#FFFFFF] rounded-2xl max-w-sm w-full border-2 border-[#D9A18B] p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-heading font-bold text-[#7A2E1E]">
              Confirm Deletion
            </h3>
            <p className="text-xs sm:text-sm text-[#3B1F14]">{pendingDelete.label}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 rounded-lg bg-[#F4E4DC] hover:bg-[#D9A18B] text-[#3B1F14] border border-[#D9A18B] text-xs font-semibold cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const fn = pendingDelete.onConfirm;
                  setPendingDelete(null);
                  await fn();
                }}
                className="px-4 py-2 rounded-lg bg-[#7A2E1E] hover:bg-[#FF7A59] text-[#FFF8F2] text-xs font-bold cursor-pointer transition-colors"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
