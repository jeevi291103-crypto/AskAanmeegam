import test from 'node:test';
import assert from 'node:assert/strict';
import { AANMEEGATHAGAVALARGAL } from '../data/aanmeegathagavalarData';
import {
  addGalleryPhotoToOverride,
  applySpeakerOverrides,
  filterAanmeegathagavalar,
  getSpeakerById,
  mergeSpeakerProfileWithOverride,
  removeGalleryPhotoFromOverride,
  validateAanmeegathagavalarDirectory,
} from './aanmeegathagavalarLogic';

test('directory retains all 6 existing profiles plus பிருகு பிரபாகரன் without Siddhar overlap', () => {
  assert.equal(AANMEEGATHAGAVALARGAL.length, 7);
  const validation = validateAanmeegathagavalarDirectory(AANMEEGATHAGAVALARGAL);
  assert.equal(validation.valid, true, validation.issues.join('; '));
});

test('பிருகு பிரபாகரன் profile uses exact attached portrait and avoids invented personal facts', () => {
  const speaker = getSpeakerById(AANMEEGATHAGAVALARGAL, 'speaker-prighu-prabhagaran');
  assert.ok(speaker);
  assert.equal(speaker.nameTa, 'பிருகு பிரபாகரன்');
  assert.equal(speaker.nameEn, 'Prighu Prabhagaran');
  assert.equal(
    speaker.portrait,
    '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.45.07_AM_c29a4992.jpeg'
  );
  assert.equal(speaker.fullBioTa, '');
  assert.equal(speaker.cityTa, '');
  assert.equal(speaker.experienceLabelTa, '');
  assert.equal(speaker.contributionsTa, '');
  assert.equal(speaker.galleryPhotos?.length, 1);
});

test('existing speakers preserve their original names and portraits', () => {
  const nagadeepam = getSpeakerById(AANMEEGATHAGAVALARGAL, 'speaker-nagadeepam');
  assert.ok(nagadeepam);
  assert.equal(nagadeepam.nameTa, 'நாகதீபம்');
  assert.equal(nagadeepam.portrait, '/src/assets/images/speaker_nagadeepam_1796382943194.jpg');
});

test('filterAanmeegathagavalar matches speakers by Tamil, English, and category', () => {
  const byPrabhagaranEn = filterAanmeegathagavalar(AANMEEGATHAGAVALARGAL, {
    searchQuery: 'Prighu Prabhagaran',
    category: 'all',
  });
  assert.equal(byPrabhagaranEn.length, 1);
  assert.equal(byPrabhagaranEn[0].nameTa, 'பிருகு பிரபாகரன்');

  const byNagadeepamTa = filterAanmeegathagavalar(AANMEEGATHAGAVALARGAL, {
    searchQuery: 'நாகதீபம்',
    category: 'temple-heritage',
  });
  assert.equal(byNagadeepamTa.length, 1);
  assert.equal(byNagadeepamTa[0].nameEn, 'Nagadeepam');
});

test('editable speaker overrides merge biography, activities, contributions, events, and gallery photos', () => {
  const base = getSpeakerById(AANMEEGATHAGAVALARGAL, 'speaker-prighu-prabhagaran')!;
  const updated = mergeSpeakerProfileWithOverride(base, {
    fullBioTa: 'ஆன்மீக உரைகள் மற்றும் வழிகாட்டுதல்.',
    contributionsTa: 'ஆலய வழிபாட்டுக் கட்டுரைகள்.',
    relatedEventsTa: 'டிசம்பர் சிறப்பு சொற்பொழிவு.',
  });
  assert.equal(updated.fullBioTa, 'ஆன்மீக உரைகள் மற்றும் வழிகாட்டுதல்.');
  assert.equal(updated.contributionsTa, 'ஆலய வழிபாட்டுக் கட்டுரைகள்.');
  assert.equal(updated.relatedEventsTa, 'டிசம்பர் சிறப்பு சொற்பொழிவு.');

  const listApplied = applySpeakerOverrides(AANMEEGATHAGAVALARGAL, {
    'speaker-prighu-prabhagaran': { fullBioEn: 'Updated bio' },
  });
  assert.equal(listApplied[0].fullBioEn, 'Updated bio');

  const withExtraPhoto = addGalleryPhotoToOverride(base, undefined, {
    id: 'extra-1',
    src: '/assets/aistudio/resided_Poster__3__63cd50c8.png',
    captionTa: 'நிகழ்ச்சி படம்',
    captionEn: 'Event photo',
  });
  assert.equal(withExtraPhoto.galleryPhotos?.length, 2);

  const afterTryingOriginalDelete = removeGalleryPhotoFromOverride(
    base,
    withExtraPhoto,
    'prighu-prabhagaran-portrait'
  );
  assert.equal(afterTryingOriginalDelete.galleryPhotos?.length, 2);

  const afterExtraDelete = removeGalleryPhotoFromOverride(
    base,
    withExtraPhoto,
    'extra-1'
  );
  assert.equal(afterExtraDelete.galleryPhotos?.length, 1);
});
