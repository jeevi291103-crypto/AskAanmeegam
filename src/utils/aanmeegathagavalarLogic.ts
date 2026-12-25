import {
  AanmeegathagavalarCategory,
  AanmeegathagavalarProfile,
  SpeakerGalleryPhoto,
} from '../types';

export interface AanmeegathagavalarFilterCriteria {
  searchQuery: string;
  category: 'all' | AanmeegathagavalarCategory;
}

export interface SpeakerProfileOverride {
  cityTa?: string;
  cityEn?: string;
  experienceLabelTa?: string;
  experienceLabelEn?: string;
  shortIntroTa?: string;
  shortIntroEn?: string;
  fullBioTa?: string;
  fullBioEn?: string;
  spiritualActivitiesTa?: string;
  spiritualActivitiesEn?: string;
  contributionsTa?: string;
  contributionsEn?: string;
  relatedEventsTa?: string;
  relatedEventsEn?: string;
  galleryPhotos?: SpeakerGalleryPhoto[];
}

export function filterAanmeegathagavalar(
  profiles: AanmeegathagavalarProfile[],
  criteria: AanmeegathagavalarFilterCriteria
): AanmeegathagavalarProfile[] {
  const query = criteria.searchQuery.trim().toLowerCase();

  return profiles.filter((speaker) => {
    if (criteria.category !== 'all' && speaker.knowledgeCategory !== criteria.category) {
      return false;
    }

    if (!query) return true;

    const haystack = [
      speaker.nameTa,
      speaker.nameEn,
      speaker.designationTa,
      speaker.designationEn,
      speaker.cityTa,
      speaker.cityEn,
      speaker.shortIntroTa,
      speaker.shortIntroEn,
      ...speaker.knowledgeAreasTa,
      ...speaker.knowledgeAreasEn,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function getSpeakerById(
  profiles: AanmeegathagavalarProfile[],
  speakerId: string
): AanmeegathagavalarProfile | undefined {
  return profiles.find((p) => p.id === speakerId);
}

export function getDefaultGalleryPhotos(
  speaker: AanmeegathagavalarProfile
): SpeakerGalleryPhoto[] {
  if (speaker.galleryPhotos && speaker.galleryPhotos.length > 0) {
    return speaker.galleryPhotos;
  }
  return [
    {
      id: `${speaker.id}-portrait`,
      src: speaker.portrait,
      captionTa: speaker.nameTa,
      captionEn: speaker.nameEn,
      isOriginalPortrait: true,
    },
  ];
}

export function mergeSpeakerProfileWithOverride(
  speaker: AanmeegathagavalarProfile,
  override?: SpeakerProfileOverride
): AanmeegathagavalarProfile {
  const defaultGallery = getDefaultGalleryPhotos(speaker);
  if (!override) {
    return {
      ...speaker,
      galleryPhotos: defaultGallery,
    };
  }

  return {
    ...speaker,
    cityTa: override.cityTa ?? speaker.cityTa,
    cityEn: override.cityEn ?? speaker.cityEn,
    experienceLabelTa: override.experienceLabelTa ?? speaker.experienceLabelTa,
    experienceLabelEn: override.experienceLabelEn ?? speaker.experienceLabelEn,
    shortIntroTa: override.shortIntroTa ?? speaker.shortIntroTa,
    shortIntroEn: override.shortIntroEn ?? speaker.shortIntroEn,
    fullBioTa: override.fullBioTa ?? speaker.fullBioTa,
    fullBioEn: override.fullBioEn ?? speaker.fullBioEn,
    spiritualActivitiesTa:
      override.spiritualActivitiesTa ?? speaker.spiritualActivitiesTa ?? '',
    spiritualActivitiesEn:
      override.spiritualActivitiesEn ?? speaker.spiritualActivitiesEn ?? '',
    contributionsTa: override.contributionsTa ?? speaker.contributionsTa ?? '',
    contributionsEn: override.contributionsEn ?? speaker.contributionsEn ?? '',
    relatedEventsTa: override.relatedEventsTa ?? speaker.relatedEventsTa ?? '',
    relatedEventsEn: override.relatedEventsEn ?? speaker.relatedEventsEn ?? '',
    galleryPhotos:
      override.galleryPhotos && override.galleryPhotos.length > 0
        ? override.galleryPhotos
        : defaultGallery,
  };
}

export function applySpeakerOverrides(
  profiles: AanmeegathagavalarProfile[],
  overridesMap: Record<string, SpeakerProfileOverride>
): AanmeegathagavalarProfile[] {
  return profiles.map((speaker) =>
    mergeSpeakerProfileWithOverride(speaker, overridesMap[speaker.id])
  );
}

export function addGalleryPhotoToOverride(
  speaker: AanmeegathagavalarProfile,
  existingOverride: SpeakerProfileOverride | undefined,
  newPhoto: SpeakerGalleryPhoto
): SpeakerProfileOverride {
  const merged = mergeSpeakerProfileWithOverride(speaker, existingOverride);
  const currentGallery = merged.galleryPhotos || [];
  return {
    ...(existingOverride || {}),
    galleryPhotos: [...currentGallery, newPhoto],
  };
}

export function removeGalleryPhotoFromOverride(
  speaker: AanmeegathagavalarProfile,
  existingOverride: SpeakerProfileOverride | undefined,
  photoId: string
): SpeakerProfileOverride {
  const merged = mergeSpeakerProfileWithOverride(speaker, existingOverride);
  const currentGallery = merged.galleryPhotos || [];
  const filtered = currentGallery.filter(
    (item) => item.id !== photoId || item.isOriginalPortrait
  );
  return {
    ...(existingOverride || {}),
    galleryPhotos: filtered.length > 0 ? filtered : getDefaultGalleryPhotos(speaker),
  };
}

export function validateAanmeegathagavalarDirectory(
  profiles: AanmeegathagavalarProfile[]
): { valid: boolean; issues: string[] } {
  const issues: string[] = [];

  if (profiles.length < 7) {
    issues.push(`Expected at least 7 profiles (6 existing + Prighu Prabhagaran), found ${profiles.length}.`);
  }

  const hasPrighuPrabhagaran = profiles.some(
    (p) => p.nameTa.includes('பிருகு பிரபாகரன்') && p.nameEn === 'Prighu Prabhagaran'
  );
  if (!hasPrighuPrabhagaran) {
    issues.push('Missing required speaker பிருகு பிரபாகரன் (Prighu Prabhagaran).');
  }

  const hasNagadeepam = profiles.some(
    (p) => p.nameTa.includes('நாகதீபம்') && p.nameEn === 'Nagadeepam'
  );
  if (!hasNagadeepam) {
    issues.push('Missing required speaker நாகதீபம் (Nagadeepam).');
  }

  for (const speaker of profiles) {
    if (speaker.designationTa !== 'ஆன்மீகத் தகவலாளர்') {
      issues.push(`Speaker ${speaker.id} must have designation ஆன்மீகத் தகவலாளர்.`);
    }
    const textBlob = `${speaker.designationTa} ${speaker.shortIntroTa} ${speaker.knowledgeAreasTa.join(' ')}`.toLowerCase();
    if (textBlob.includes('சித்தர்') || textBlob.includes('siddhar')) {
      issues.push(`Speaker ${speaker.id} must not be framed as a Siddhar profile.`);
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
