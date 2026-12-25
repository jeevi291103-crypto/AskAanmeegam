import test from 'node:test';
import assert from 'node:assert/strict';
import {
  searchSpiritualContent,
  filterTemplesByCategory,
  formatAuspiciousSummary,
  formatRupees,
} from './spiritualLogic';
import { TempleItem } from '../types';

test('searchSpiritualContent matches English title and Tamil title', () => {
  const sample = [
    { title: 'Brihadisvara Temple', titleTa: 'பிரகதீஸ்வரர் கோவில்', description: 'Ancient Chola temple in Thanjavur' },
    { title: 'Meenakshi Temple', titleTa: 'மீனாட்சி அம்மன் கோவில்', description: 'Goddess temple in Madurai' },
    { title: 'Palani Murugan', titleTa: 'பழனி முருகன் கோவில்', description: 'Dhandayuthapani temple' },
  ];

  const resultEn = searchSpiritualContent(sample, 'Thanjavur');
  assert.equal(resultEn.length, 1);
  assert.equal(resultEn[0].title, 'Brihadisvara Temple');

  const resultTa = searchSpiritualContent(sample, 'மீனாட்சி');
  assert.equal(resultTa.length, 1);
  assert.equal(resultTa[0].title, 'Meenakshi Temple');

  const emptyResult = searchSpiritualContent(sample, '');
  assert.equal(emptyResult.length, 3);
});

test('filterTemplesByCategory correctly filters by category key', () => {
  const sampleTemples: TempleItem[] = [
    {
      id: '1',
      name: 'Thanjavur Brihadisvara',
      nameTa: 'தஞ்சாவூர் பெரிய கோவில்',
      category: 'shiva',
      categoryName: 'Shiva Temples',
      categoryNameTa: 'சிவன் தலங்கள்',
      location: 'Thanjavur',
      district: 'Thanjavur',
      presidingDeity: 'Lord Shiva',
      presidingDeityTa: 'சிவபெருமான்',
      specialSignificance: 'Granite Vimana marvel',
      specialSignificanceTa: 'கிரானைட் பெருங்கோபுரம்',
      timings: '6:00 AM - 8:30 PM',
      majorFestival: 'Maha Shivaratri',
      image: '/test.jpg',
      historySnippet: 'Built by Raja Raja Chola I',
      historySnippetTa: 'முதலாம் இராஜராஜ சோழன் கட்டியது',
    },
    {
      id: '2',
      name: 'Palani Murugan Temple',
      nameTa: 'பழனி முருகன் கோவில்',
      category: 'murugan',
      categoryName: 'Murugan Temples',
      categoryNameTa: 'முருகன் தலங்கள்',
      location: 'Palani',
      district: 'Dindigul',
      presidingDeity: 'Dhandayuthapani',
      presidingDeityTa: 'தண்டாயுதபாணி',
      specialSignificance: 'Navabashana idol consecrated by Siddhar Bogar',
      specialSignificanceTa: 'போகர் சித்தர் அமைத்த நவபாஷாண சிலை',
      timings: '6:00 AM - 8:00 PM',
      majorFestival: 'Thaipusam',
      image: '/test2.jpg',
      historySnippet: 'Sacred hill shrine',
      historySnippetTa: 'அறுபடை வீடுகளில் ஒன்று',
    },
  ];

  const shivaOnly = filterTemplesByCategory(sampleTemples, 'shiva');
  assert.equal(shivaOnly.length, 1);
  assert.equal(shivaOnly[0].id, '1');

  const all = filterTemplesByCategory(sampleTemples, 'all');
  assert.equal(all.length, 2);
});

test('formatAuspiciousSummary generates correct strings in Tamil and English', () => {
  const ta = formatAuspiciousSummary('ரோகிணி', 'சுக்கிலபட்ச துவிதியை', 'ta');
  assert.match(ta, /ரோகிணி/);
  assert.match(ta, /துவிதியை/);

  const en = formatAuspiciousSummary('Rohini', 'Dwitiya', 'en');
  assert.match(en, /Rohini/);
  assert.match(en, /Dwitiya/);
});

test('formatRupees formats Indian currency standard', () => {
  const formatted = formatRupees(15000);
  assert.ok(formatted.includes('15,000') || formatted.includes('₹'));
});
