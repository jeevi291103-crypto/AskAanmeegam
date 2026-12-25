import { SiddharWorshipProfile } from '../types';

export function upsertSiddharProfile(
  profiles: SiddharWorshipProfile[],
  incoming: SiddharWorshipProfile
): SiddharWorshipProfile[] {
  const index = profiles.findIndex((p) => p.id === incoming.id);
  const stamped: SiddharWorshipProfile = {
    ...incoming,
    nameTa: incoming.nameTa.trim(),
    nameEn: incoming.nameEn.trim(),
    imageUrl: incoming.imageUrl.trim(),
    introductionTa: incoming.introductionTa.trim(),
    introductionEn: incoming.introductionEn.trim(),
    spiritualBackgroundTa: incoming.spiritualBackgroundTa.trim(),
    spiritualBackgroundEn: incoming.spiritualBackgroundEn.trim(),
    worshipInfoTa: incoming.worshipInfoTa.trim(),
    worshipInfoEn: incoming.worshipInfoEn.trim(),
    relatedContentTa: incoming.relatedContentTa.trim(),
    relatedContentEn: incoming.relatedContentEn.trim(),
    updatedAt: new Date().toISOString(),
  };

  if (index === -1) {
    return [...profiles, stamped];
  }

  return profiles.map((p, i) => (i === index ? stamped : p));
}

export function deleteSiddharProfile(
  profiles: SiddharWorshipProfile[],
  id: string
): SiddharWorshipProfile[] {
  return profiles.filter((p) => p.id !== id || p.isDefault);
}

export function isValidProfileInput(nameTa: string, nameEn: string): boolean {
  return nameTa.trim().length > 0 || nameEn.trim().length > 0;
}

export function createEmptySiddharProfile(): SiddharWorshipProfile {
  return {
    id: `siddhar-${Date.now()}`,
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
    isDefault: false,
  };
}
