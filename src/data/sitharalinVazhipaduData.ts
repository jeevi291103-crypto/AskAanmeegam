import { SiddharWorshipProfile } from '../types';

/**
 * Editable directory of Siddhar profiles for the
 * "சித்தர்களின் வழிபாடு" (Sitharalin Vazhipadu) section.
 *
 * IMPORTANT: No historical facts, biographies, or spiritual claims are invented here.
 * Administrators can update existing fields or add new Siddhar profiles below
 * or via the in-page administrator editor.
 */
export const INITIAL_SIDDHAR_PROFILES: SiddharWorshipProfile[] = [
  {
    id: 'siddhar-naaga-deepa',
    nameTa: 'நாக தீபா',
    nameEn: 'Naaga Deepa',
    imageUrl: '',
    introductionTa: '',
    introductionEn: '',
    spiritualBackgroundTa: '',
    spiritualBackgroundEn: '',
    worshipInfoTa: '',
    worshipInfoEn: '',
    relatedContentTa: '',
    relatedContentEn: '',
    isDefault: true,
  },
];

export const SIDDHAR_PROFILES_STORAGE_KEY = 'ask_aanmeegam_sitharalin_vazhipadu_profiles_v1';
