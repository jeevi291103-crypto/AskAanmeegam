import { Language, TempleItem, DailyUpdateItem, WorkshopItem } from '../types';

/**
 * Filter items by multi-field search term across English and Tamil text
 */
export function searchSpiritualContent<T extends { title?: string; titleTa?: string; name?: string; nameTa?: string; description?: string; descriptionTa?: string }>(
  items: T[],
  query: string
): T[] {
  if (!query || !query.trim()) return items;
  const cleanQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const title = (item.title || item.name || '').toLowerCase();
    const titleTa = (item.titleTa || item.nameTa || '').toLowerCase();
    const desc = (item.description || '').toLowerCase();
    const descTa = (item.descriptionTa || '').toLowerCase();

    return (
      title.includes(cleanQuery) ||
      titleTa.includes(cleanQuery) ||
      desc.includes(cleanQuery) ||
      descTa.includes(cleanQuery)
    );
  });
}

/**
 * Filter temples by category
 */
export function filterTemplesByCategory(
  temples: TempleItem[],
  selectedCategory: string
): TempleItem[] {
  if (selectedCategory === 'all') return temples;
  return temples.filter((t) => t.category === selectedCategory);
}

/**
 * Check if today has auspicious nakshatra or special pooja
 */
export function formatAuspiciousSummary(
  nakshatra: string,
  thithi: string,
  lang: Language
): string {
  if (lang === 'ta') {
    return `இன்றைய நற்பொழுது: ${nakshatra} நட்சத்திரம், ${thithi} திதி`;
  }
  return `Today's Auspicious Energy: ${nakshatra} Star with ${thithi} Tithi`;
}

/**
 * Parse currency formatting for Indian Rupees
 */
export function formatRupees(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
