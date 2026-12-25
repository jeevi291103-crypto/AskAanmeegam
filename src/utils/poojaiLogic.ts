import { GuruProfile, PoojaiCategoryItem } from '../types';

/**
 * Filter Guru profiles by specialization key and/or search query across Tamil & English fields
 */
export function filterGuruProfiles(
  gurus: GuruProfile[],
  specializationKey: string,
  searchQuery = ''
): GuruProfile[] {
  const cleanQuery = searchQuery.trim().toLowerCase();

  return gurus.filter((guru) => {
    const matchesSpec =
      specializationKey === 'all' || guru.specializationKey === specializationKey;

    if (!matchesSpec) return false;
    if (!cleanQuery) return true;

    return (
      guru.nameTa.toLowerCase().includes(cleanQuery) ||
      guru.nameEn.toLowerCase().includes(cleanQuery) ||
      guru.titleTa.toLowerCase().includes(cleanQuery) ||
      guru.titleEn.toLowerCase().includes(cleanQuery) ||
      guru.organizationTa.toLowerCase().includes(cleanQuery) ||
      guru.organizationEn.toLowerCase().includes(cleanQuery) ||
      guru.locationTa.toLowerCase().includes(cleanQuery) ||
      guru.locationEn.toLowerCase().includes(cleanQuery) ||
      guru.specializationTa.toLowerCase().includes(cleanQuery) ||
      guru.specializationEn.toLowerCase().includes(cleanQuery)
    );
  });
}

/**
 * Filter Poojai Categories by bilingual search query
 */
export function filterPoojaiCategories(
  categories: PoojaiCategoryItem[],
  searchQuery = ''
): PoojaiCategoryItem[] {
  const cleanQuery = searchQuery.trim().toLowerCase();
  if (!cleanQuery) return categories;

  return categories.filter(
    (cat) =>
      cat.titleTa.toLowerCase().includes(cleanQuery) ||
      cat.titleEn.toLowerCase().includes(cleanQuery) ||
      cat.descriptionTa.toLowerCase().includes(cleanQuery) ||
      cat.descriptionEn.toLowerCase().includes(cleanQuery)
  );
}

/**
 * Validate Guru or Poojai enquiry form input
 */
export interface EnquiryInput {
  name: string;
  phone: string;
  email?: string;
  message: string;
}

export function validateEnquiryForm(input: EnquiryInput): {
  valid: boolean;
  errorField?: 'name' | 'phone' | 'message';
} {
  if (!input.name || input.name.trim().length < 2) {
    return { valid: false, errorField: 'name' };
  }
  const digits = input.phone.replace(/\D/g, '');
  if (!digits || digits.length < 7) {
    return { valid: false, errorField: 'phone' };
  }
  if (!input.message || input.message.trim().length < 3) {
    return { valid: false, errorField: 'message' };
  }
  return { valid: true };
}
