import { CategoryItem, DailyUpdateItem } from '../types';

export const BANNED_DAILY_CATEGORIES = [
  'தினசரி பக்தி செய்திகள்',
  'ஆன்மீக நற்செய்திகள்',
  'பூஜை முறைகள்',
  'தினசரி பக்தி செய்தி',
  'ஆன்மீக நற்சிந்தனைகள் & பூஜை முறை',
  'இல்ல பூஜை முறை',
  'திவ்ய செய்தி',
  'Daily Devotional Messages',
  'Spiritual Tips & Home Pooja',
] as const;

export const STRICT_PANDITS_CATEGORY_NAME = 'பண்டிதர்கள்';

export function isBannedDailyUpdateText(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return false;
  return BANNED_DAILY_CATEGORIES.some((b) => normalized.includes(b.toLowerCase()));
}

export function filterAllowedDailyUpdates(items: DailyUpdateItem[]): DailyUpdateItem[] {
  return items.filter(
    (item) =>
      !isBannedDailyUpdateText(item.titleTa) &&
      !isBannedDailyUpdateText(item.title) &&
      !isBannedDailyUpdateText(item.categoryTa) &&
      !isBannedDailyUpdateText(item.category)
  );
}

export function filterAllowedCategories(categories: CategoryItem[]): CategoryItem[] {
  return categories.filter(
    (cat) =>
      !isBannedDailyUpdateText(cat.nameTa) && !isBannedDailyUpdateText(cat.nameEn)
  );
}

export function getStrictPanditsCategoryTitle(override?: string): string {
  const cleaned = (override || '').trim();
  if (
    !cleaned ||
    cleaned.includes('பூஜை செய்யும் பண்டிதர்கள்') ||
    cleaned.toLowerCase().includes('verified pooja pandits')
  ) {
    return STRICT_PANDITS_CATEGORY_NAME;
  }
  return cleaned;
}

export function formatYouTubeDate(isoDate?: string, lang: 'ta' | 'en' = 'ta'): string {
  if (!isoDate) return '';
  const ts = Date.parse(isoDate);
  if (!Number.isFinite(ts)) return '';
  return new Date(ts).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function isUpcomingFestival(gregorianDate: string, now: Date = new Date()): boolean {
  const raw = (gregorianDate || '').trim();
  if (!raw) return false;

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  // Support single dates ("March 23, 2027", "2027-01-15") or ranges ("April 18 – April 29, 2027")
  const parts = raw.split(/\s*[–—-]\s*(?=[A-Za-z0-9])/);
  const yearMatch = raw.match(/\b(20\d{2})\b/);
  const fallbackYear = yearMatch ? yearMatch[1] : String(now.getFullYear());

  for (let i = parts.length - 1; i >= 0; i--) {
    let candidate = parts[i].trim();
    if (!/\b20\d{2}\b/.test(candidate)) {
      candidate = `${candidate}, ${fallbackYear}`;
    }
    const parsed = Date.parse(candidate);
    if (Number.isFinite(parsed)) {
      return parsed >= todayStart;
    }
  }
  return false;
}
