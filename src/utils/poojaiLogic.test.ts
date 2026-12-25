import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterGuruProfiles,
  filterPoojaiCategories,
  validateEnquiryForm,
} from './poojaiLogic';
import { GuruProfile, PoojaiCategoryItem } from '../types';

const SAMPLE_GURUS: GuruProfile[] = [
  {
    id: 'g1',
    nameTa: 'ஸ்ரீ சுந்தரேச சிவாச்சாரியார்',
    nameEn: 'Sri Sundaresa Sivachariyar',
    titleTa: 'ஆகம ஆச்சாரியார்',
    titleEn: 'Agama Acharya',
    organizationTa: 'காஞ்சி பாடசாலை',
    organizationEn: 'Kanchi Patashala',
    locationTa: 'காஞ்சிபுரம்',
    locationEn: 'Kanchipuram',
    shortBioTa: 'சிவாகம பூஜை வழிகாட்டி',
    shortBioEn: 'Agama pooja guide',
    specializationTa: 'சிவாகம பூஜை',
    specializationEn: 'Agama Pooja',
    specializationKey: 'agama-pooja',
    portrait: '/guru1.jpg',
    fullBioTa: 'முழு விவரம்',
    fullBioEn: 'Full bio',
    spiritualBackgroundTa: 'பின்னணி',
    spiritualBackgroundEn: 'Background',
    teachingsTa: ['தீபம்'],
    teachingsEn: ['Deepam'],
    associatedTemplesTa: ['ஏகாம்பரேஸ்வரர்'],
    associatedTemplesEn: ['Ekambareswarar'],
    gallery: [],
    contactPhone: '9840145210',
    contactEmail: 'g1@test.org',
    yearsOfService: '35 Years',
  },
  {
    id: 'g2',
    nameTa: 'ஸ்ரீ அகஸ்தியானந்த சித்தர்',
    nameEn: 'Sri Agasthiyananda Swamigal',
    titleTa: 'சித்தர் ஞான குரு',
    titleEn: 'Siddha Master',
    organizationTa: 'பொதிகை மடம்',
    organizationEn: 'Pothigai Madam',
    locationTa: 'குற்றாலம்',
    locationEn: 'Courtallam',
    shortBioTa: 'சித்தர் தியானம்',
    shortBioEn: 'Siddha meditation',
    specializationTa: 'சித்தர் மரபு',
    specializationEn: 'Siddha Tradition',
    specializationKey: 'siddha',
    portrait: '/guru2.jpg',
    fullBioTa: 'முழு விவரம்',
    fullBioEn: 'Full bio',
    spiritualBackgroundTa: 'பின்னணி',
    spiritualBackgroundEn: 'Background',
    teachingsTa: ['வாசியோகம்'],
    teachingsEn: ['Vasi Yoga'],
    associatedTemplesTa: ['சதுரகிரி'],
    associatedTemplesEn: ['Sathuragiri'],
    gallery: [],
    contactPhone: '9443128076',
    contactEmail: 'g2@test.org',
    yearsOfService: '40 Years',
  },
];

const SAMPLE_CATEGORIES: PoojaiCategoryItem[] = [
  {
    id: 'c1',
    titleTa: 'தினசரி பூஜைகள்',
    titleEn: 'Daily Poojas',
    subtitleTa: 'நித்ய வழிபாடு',
    subtitleEn: 'Daily Worship',
    descriptionTa: 'அன்றாட இல்லப் பூஜை',
    descriptionEn: 'Everyday home rituals',
    image: '/daily.jpg',
    idealTimingTa: 'காலை',
    idealTimingEn: 'Morning',
    ritualsTa: ['தீபம்'],
    ritualsEn: ['Lamp'],
  },
  {
    id: 'c2',
    titleTa: 'ஹோமங்கள்',
    titleEn: 'Sacred Homams',
    subtitleTa: 'அக்னி வழிபாடு',
    subtitleEn: 'Fire Rituals',
    descriptionTa: 'வேத ஹோமங்கள்',
    descriptionEn: 'Vedic fire rituals',
    image: '/homam.jpg',
    idealTimingTa: 'முற்பகல்',
    idealTimingEn: 'Forenoon',
    ritualsTa: ['சமித்து'],
    ritualsEn: ['Samithu'],
  },
];

test('filterGuruProfiles filters by specialization and bilingual query', () => {
  assert.equal(filterGuruProfiles(SAMPLE_GURUS, 'all').length, 2);
  assert.equal(filterGuruProfiles(SAMPLE_GURUS, 'siddha').length, 1);
  assert.equal(filterGuruProfiles(SAMPLE_GURUS, 'all', 'காஞ்சிபுரம்').length, 1);
  assert.equal(filterGuruProfiles(SAMPLE_GURUS, 'all', 'Courtallam')[0].id, 'g2');
  assert.equal(filterGuruProfiles(SAMPLE_GURUS, 'agama-pooja', 'Courtallam').length, 0);
});

test('filterPoojaiCategories matches Tamil and English keywords', () => {
  assert.equal(filterPoojaiCategories(SAMPLE_CATEGORIES, '').length, 2);
  assert.equal(filterPoojaiCategories(SAMPLE_CATEGORIES, 'ஹோம').length, 1);
  assert.equal(filterPoojaiCategories(SAMPLE_CATEGORIES, 'Daily')[0].id, 'c1');
});

test('validateEnquiryForm enforces required name, valid phone, and message', () => {
  assert.deepEqual(validateEnquiryForm({ name: '', phone: '9876543210', message: 'Hello' }), {
    valid: false,
    errorField: 'name',
  });
  assert.deepEqual(validateEnquiryForm({ name: 'Arjun', phone: '123', message: 'Pooja info' }), {
    valid: false,
    errorField: 'phone',
  });
  assert.deepEqual(validateEnquiryForm({ name: 'Arjun', phone: '9876543210', message: ' ' }), {
    valid: false,
    errorField: 'message',
  });
  assert.deepEqual(
    validateEnquiryForm({ name: 'Arjun', phone: '+91 98765 43210', message: 'Need Ganapathi Homam details' }),
    { valid: true }
  );
});
