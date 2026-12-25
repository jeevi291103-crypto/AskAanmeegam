export type Language = 'ta' | 'en';

export interface PanchangamData {
  date: string;
  tamilDate: string;
  thithi: string;
  nakshatra: string;
  yogam: string;
  karanam: string;
  rahuKalam: string;
  yamagandam: string;
  kuligai: string;
  goodTime: string;
  deityToday: string;
}

export interface DailyUpdateItem {
  id: string;
  categoryId?: string;
  title: string;
  titleTa: string;
  category: string;
  categoryTa: string;
  summary: string;
  summaryTa: string;
  details: string;
  detailsTa: string;
  iconName: string;
  highlightText?: string;
  highlightTextTa?: string;
  imageUrl?: string;
  sortOrder?: number;
  isPublished?: boolean;
  updatedAt?: string;
}

export interface CategoryItem {
  id: string;
  slug: string;
  nameTa: string;
  nameEn: string;
  sortOrder: number;
  isActive?: boolean;
}

export interface WorkshopItem {
  id: string;
  title: string;
  titleTa: string;
  date: string;
  time: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  location: string;
  description: string;
  descriptionTa: string;
  instructor: string;
  dakshina: string;
  image: string;
  seatsRemaining: number;
}

export type TempleCategory =
  | 'pancha-bhootha'
  | 'murugan'
  | 'shiva'
  | 'amman'
  | 'perumal'
  | 'navagraha';

export interface TempleItem {
  id: string;
  name: string;
  nameTa: string;
  category: TempleCategory;
  categoryName: string;
  categoryNameTa: string;
  location: string;
  district: string;
  presidingDeity: string;
  presidingDeityTa: string;
  specialSignificance: string;
  specialSignificanceTa: string;
  timings: string;
  majorFestival: string;
  image: string;
  historySnippet: string;
  historySnippetTa: string;
}

export interface SpiritualTripItem {
  id: string;
  type: 'available' | 'visited' | 'upcoming';
  title: string;
  titleTa: string;
  route: string;
  routeTa: string;
  duration: string;
  members: string;
  estimatedCost: string;
  highlights: string[];
  highlightsTa: string[];
  nextDate: string;
  image: string;
  statusText: string;
  statusTextTa: string;
}

export interface SiddharVerse {
  id: string;
  siddhar: string;
  siddharTa: string;
  title: string;
  titleTa: string;
  verse: string;
  meaning: string;
  meaningTa: string;
  category: 'arulvakku' | 'proverbs' | 'ancient-wisdom' | 'temple-heritage';
}

export interface MediaItem {
  id: string;
  title: string;
  titleTa: string;
  category: 'video' | 'reel' | 'documentary' | 'message';
  duration: string;
  views: string;
  thumbnail: string;
  youtubeId?: string;
  videoUrl?: string;
  embedUrl?: string;
  publishedAt?: string;
  description?: string;
}

export interface YouTubeChannelSettings {
  channelHandle: string;
  channelId: string;
  channelUrl: string;
  subscribeUrl: string;
  channelName: string;
  displayLimit: number;
  autoSync?: boolean;
  lastSyncedAt?: string | null;
}

export interface FestivalItem {
  id: string;
  name: string;
  nameTa: string;
  tamilMonth: string;
  gregorianDate: string;
  dayEn?: string;
  dayTa?: string;
  importance: string;
  importanceTa: string;
  traditionalImportanceEn?: string;
  traditionalImportanceTa?: string;
  rituals: string;
  ritualsTa: string;
  relevantInfoEn?: string;
  relevantInfoTa?: string;
  imageUrl?: string;
  sortOrder?: number;
  isPublished?: boolean;
}

export interface GuruGalleryItem {
  src: string;
  captionTa: string;
  captionEn: string;
}

export interface GuruProfile {
  id: string;
  nameTa: string;
  nameEn: string;
  titleTa: string;
  titleEn: string;
  organizationTa: string;
  organizationEn: string;
  locationTa: string;
  locationEn: string;
  shortBioTa: string;
  shortBioEn: string;
  specializationTa: string;
  specializationEn: string;
  specializationKey: 'agama-pooja' | 'siddha' | 'vedic-astrology' | 'devi-upasana' | 'vaishnava' | 'thirumurai';
  portrait: string;
  fullBioTa: string;
  fullBioEn: string;
  spiritualBackgroundTa: string;
  spiritualBackgroundEn: string;
  teachingsTa: string[];
  teachingsEn: string[];
  associatedTemplesTa: string[];
  associatedTemplesEn: string[];
  gallery: GuruGalleryItem[];
  contactPhone: string;
  contactEmail: string;
  yearsOfService: string;
}

export interface PoojaiCategoryItem {
  id: string;
  titleTa: string;
  titleEn: string;
  subtitleTa: string;
  subtitleEn: string;
  descriptionTa: string;
  descriptionEn: string;
  image: string;
  idealTimingTa: string;
  idealTimingEn: string;
  ritualsTa: string[];
  ritualsEn: string[];
}

export type PanditAvailability = 'available-today' | 'this-week' | 'by-appointment';

export interface PoojaPanditReview {
  id: string;
  reviewerName: string;
  cityTa: string;
  cityEn: string;
  poojaTa: string;
  poojaEn: string;
  rating: number;
  commentTa: string;
  commentEn: string;
}

export interface PoojaPanditProfile {
  id: string;
  nameTa: string;
  nameEn: string;
  designationTa: string;
  designationEn: string;
  experienceYears: number;
  experienceLabelTa: string;
  experienceLabelEn: string;
  specializationsTa: string[];
  specializationsEn: string[];
  languages: ('Tamil' | 'Sanskrit' | 'Telugu')[];
  languagesTa: string[];
  location: 'Chennai' | 'Kanchipuram' | 'Madurai' | 'Coimbatore' | 'Thanjavur';
  locationTa: string;
  serviceAreaTa: string;
  serviceAreaEn: string;
  rating: number;
  reviewCount: number;
  availability: PanditAvailability;
  availabilityLabelTa: string;
  availabilityLabelEn: string;
  verified: boolean;
  photo: string;
  vedicLineageTa: string;
  vedicLineageEn: string;
  bioTa: string;
  bioEn: string;
  consultationFeeTa: string;
  consultationFeeEn: string;
  reviews: PoojaPanditReview[];
}

export type AanmeegathagavalarCategory =
  | 'spiritual-discourse'
  | 'temple-heritage'
  | 'devotional-literature'
  | 'meditation-ethics';

export interface SpeakerGalleryPhoto {
  id: string;
  src: string;
  captionTa: string;
  captionEn: string;
  isOriginalPortrait?: boolean;
}

export interface AanmeegathagavalarProfile {
  id: string;
  nameTa: string;
  nameEn: string;
  designationTa: string;
  designationEn: string;
  cityTa: string;
  cityEn: string;
  experienceLabelTa: string;
  experienceLabelEn: string;
  shortIntroTa: string;
  shortIntroEn: string;
  fullBioTa: string;
  fullBioEn: string;
  spiritualBackgroundTa: string;
  spiritualBackgroundEn: string;
  spiritualActivitiesTa?: string;
  spiritualActivitiesEn?: string;
  contributionsTa?: string;
  contributionsEn?: string;
  relatedEventsTa?: string;
  relatedEventsEn?: string;
  knowledgeCategory: AanmeegathagavalarCategory;
  knowledgeAreasTa: string[];
  knowledgeAreasEn: string[];
  featuredTopicsTa: string[];
  featuredTopicsEn: string[];
  portrait: string;
  galleryPhotos?: SpeakerGalleryPhoto[];
  isEditablePlaceholder?: boolean;
  isDemo?: boolean;
}

export type PanchaBhoothaElementKey = 'fire' | 'earth' | 'air' | 'water' | 'space';

export interface PanchaBhoothaTemple {
  id: string;
  order: number;
  elementKey: PanchaBhoothaElementKey;
  elementTa: string;
  elementTranslit: string;
  elementEn: string;
  nameTa: string;
  nameEn: string;
  locationTa: string;
  locationEn: string;
  shortIntroTa: string;
  shortIntroEn: string;
  fullDescriptionTa: string;
  fullDescriptionEn: string;
  elementSignificanceTa: string;
  elementSignificanceEn: string;
  timingsTa: string;
  timingsEn: string;
  majorFestivalTa: string;
  majorFestivalEn: string;
  highlightsTa: string[];
  highlightsEn: string[];
  image: string;
  cropWhiteEdge?: boolean;
}

export interface AarupadaiVeeduTemple {
  id: string;
  order: number;
  abodeLabelTa: string;
  abodeLabelEn: string;
  nameTa: string;
  nameEn: string;
  presidingDeityTa: string;
  presidingDeityEn: string;
  locationTa: string;
  locationEn: string;
  shortIntroTa: string;
  shortIntroEn: string;
  fullDescriptionTa: string;
  fullDescriptionEn: string;
  spiritualSignificanceTa: string;
  spiritualSignificanceEn: string;
  timingsTa: string;
  timingsEn: string;
  majorFestivalTa: string;
  majorFestivalEn: string;
  highlightsTa: string[];
  highlightsEn: string[];
  image: string;
}

export interface CompletedYathiraiEvent {
  id: string;
  sectionTitleTa?: string;
  sectionTitleEn?: string;
  badgeTa: string;
  badgeEn: string;
  programHeadingTa: string;
  programHeadingEn: string;
  titleTa: string;
  titleEn: string;
  subtitleTa: string;
  subtitleEn: string;
  travelDateLabelTa: string;
  travelDateLabelEn: string;
  travelDateTa: string;
  travelDateEn: string;
  darshanDateLabelTa: string;
  darshanDateLabelEn: string;
  darshanDateTa: string;
  darshanDateEn: string;
  venueTa: string;
  venueEn: string;
  shortDescriptionTa: string;
  shortDescriptionEn: string;
  posterImage: string;
  gallery: {
    src: string;
    captionTa: string;
    captionEn: string;
    isPoster?: boolean;
  }[];
  highlightsTa: string[];
  highlightsEn: string[];
  specialProgramsTa: string[];
  specialProgramsEn: string[];
  contacts: string[];
}

export interface SiddharWorshipProfile {
  id: string;
  nameTa: string;
  nameEn: string;
  imageUrl: string;
  introductionTa: string;
  introductionEn: string;
  spiritualBackgroundTa: string;
  spiritualBackgroundEn: string;
  worshipInfoTa: string;
  worshipInfoEn: string;
  relatedContentTa: string;
  relatedContentEn: string;
  isDefault?: boolean;
  updatedAt?: string;
}

export interface WebsiteContentBlock {
  label: string;
  valueTa: string;
  valueEn: string;
  imageUrl: string;
  updatedAt?: string;
}

export type WebsiteContentMap = Record<string, WebsiteContentBlock>;

export interface CustomerUser {
  id: string;
  fullName: string;
  username: string;
  mobile: string;
  email: string;
  isVerified: boolean;
  isActive: boolean;
  createdAt?: string;
  role: 'customer';
}

export interface AdminUser {
  id: string;
  username: string;
  role: 'admin';
}

export interface PublicSiteContentResponse {
  categories: CategoryItem[];
  dailyUpdates: DailyUpdateItem[];
  festivals: FestivalItem[];
  speakers: import('./index').AanmeegathagavalarProfile[];
  siddharProfiles: SiddharWorshipProfile[];
  websiteContent: WebsiteContentMap;
  youtube: {
    settings: YouTubeChannelSettings;
    videos: MediaItem[];
  };
}

