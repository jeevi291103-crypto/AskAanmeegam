import test from 'node:test';
import assert from 'node:assert/strict';
import { PANCHA_BHOOTHA_TEMPLES } from '../data/panchaBhoothaData';
import { AARUPADAI_VEEDU_TEMPLES } from '../data/aarupadaiVeeduData';
import { RECENT_DEC_2026_YATHIRAI } from '../data/pooniYathiraiData';
import { INITIAL_SIDDHAR_PROFILES } from '../data/sitharalinVazhipaduData';
import {
  deleteSiddharProfile,
  isValidProfileInput,
  upsertSiddharProfile,
} from './siddharProfileLogic';

test('Pancha Bhootha Thalangal contains all 5 requested temples and elements', () => {
  assert.equal(PANCHA_BHOOTHA_TEMPLES.length, 5);
  const elements = PANCHA_BHOOTHA_TEMPLES.map((t) => t.elementKey);
  assert.deepEqual(elements, ['fire', 'earth', 'air', 'water', 'space']);

  const namesTa = PANCHA_BHOOTHA_TEMPLES.map((t) => t.nameTa);
  assert.ok(namesTa.includes('அண்ணாமலை கோவில்'));
  assert.ok(namesTa.includes('காஞ்சி காமாட்சி கோவில்'));
  assert.ok(namesTa.includes('காளஹஸ்தி கோவில்'));
  assert.ok(namesTa.includes('திருவானைக்காவல், திருச்சி'));
  assert.ok(namesTa.includes('தில்லை நடராஜர் கோவில்'));
});

test('Aarupadai Veedu contains all 6 requested Murugan temples', () => {
  assert.equal(AARUPADAI_VEEDU_TEMPLES.length, 6);
  const namesTa = AARUPADAI_VEEDU_TEMPLES.map((t) => t.nameTa);
  assert.deepEqual(namesTa, [
    'திருப்பரங்குன்றம்',
    'திருச்செந்தூர்',
    'பழனி',
    'சுவாமிமலை',
    'திருத்தணி',
    'பழமுதிர்ச்சோலை',
  ]);
});

test('Recent December 2026 Poonitha Yathirai uses a single attached image and exact dates', () => {
  assert.equal(
    RECENT_DEC_2026_YATHIRAI.posterImage,
    '/assets/aistudio/image_48cdae54.png'
  );
  assert.equal(RECENT_DEC_2026_YATHIRAI.gallery.length, 1);
  assert.ok(RECENT_DEC_2026_YATHIRAI.travelDateTa.includes('05 டிசம்பர் 2026'));
  assert.ok(RECENT_DEC_2026_YATHIRAI.darshanDateTa.includes('06 டிசம்பர் 2026'));
  assert.ok(RECENT_DEC_2026_YATHIRAI.darshanDateEn.includes('06 December 2026'));
});

test('Naaga Deepa initial profile contains no invented biographical claims and supports editing/adding', () => {
  assert.equal(INITIAL_SIDDHAR_PROFILES.length, 1);
  const naagaDeepa = INITIAL_SIDDHAR_PROFILES[0];
  assert.equal(naagaDeepa.nameTa, 'நாக தீபா');
  assert.equal(naagaDeepa.nameEn, 'Naaga Deepa');
  assert.equal(naagaDeepa.introductionTa, '');
  assert.equal(naagaDeepa.spiritualBackgroundTa, '');
  assert.equal(naagaDeepa.worshipInfoTa, '');

  const updated = upsertSiddharProfile(INITIAL_SIDDHAR_PROFILES, {
    ...naagaDeepa,
    introductionTa: 'நிர்வாகி சேர்த்த அறிமுகம்',
  });
  assert.equal(updated.length, 1);
  assert.equal(updated[0].introductionTa, 'நிர்வாகி சேர்த்த அறிமுகம்');

  const added = upsertSiddharProfile(updated, {
    id: 'siddhar-custom-1',
    nameTa: 'புதிய சுயவிவரம்',
    nameEn: 'New Profile',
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
  });
  assert.equal(added.length, 2);

  // Default Naaga Deepa profile cannot be accidentally removed; custom profiles can
  assert.equal(deleteSiddharProfile(added, naagaDeepa.id).length, 2);
  assert.equal(deleteSiddharProfile(added, 'siddhar-custom-1').length, 1);

  assert.equal(isValidProfileInput('', ''), false);
  assert.equal(isValidProfileInput('நாக தீபா', ''), true);
});
