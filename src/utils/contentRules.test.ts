import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAllowedCategories,
  filterAllowedDailyUpdates,
  getStrictPanditsCategoryTitle,
  isBannedDailyUpdateText,
  isUpcomingFestival,
  STRICT_PANDITS_CATEGORY_NAME,
} from './contentRules.ts';

test('isBannedDailyUpdateText detects all removed Daily Updates categories', () => {
  assert.equal(isBannedDailyUpdateText('தினசரி பக்தி செய்திகள்'), true);
  assert.equal(isBannedDailyUpdateText('ஆன்மீக நற்செய்திகள்'), true);
  assert.equal(isBannedDailyUpdateText('பூஜை முறைகள்'), true);
  assert.equal(isBannedDailyUpdateText('தினசரி பஞ்சாங்கம்'), false);
});

test('filterAllowedDailyUpdates removes items matching the 3 removed categories', () => {
  const sample = [
    {
      id: '1',
      title: 'Panchangam',
      titleTa: 'தினசரி பஞ்சாங்கம்',
      category: 'Panchangam',
      categoryTa: 'பஞ்சாங்கம்',
      summary: 'A',
      summaryTa: 'A',
      details: 'A',
      detailsTa: 'A',
      iconName: 'Sun',
    },
    {
      id: '2',
      title: 'Removed',
      titleTa: 'தினசரி பக்தி செய்திகள்',
      category: 'Messages',
      categoryTa: 'தினசரி பக்தி செய்திகள்',
      summary: 'B',
      summaryTa: 'B',
      details: 'B',
      detailsTa: 'B',
      iconName: 'Bell',
    },
    {
      id: '3',
      title: 'Pooja',
      titleTa: 'பூஜை முறைகள்',
      category: 'Rituals',
      categoryTa: 'ஆன்மீக நற்செய்திகள்',
      summary: 'C',
      summaryTa: 'C',
      details: 'C',
      detailsTa: 'C',
      iconName: 'Flame',
    },
  ];
  const result = filterAllowedDailyUpdates(sample);
  assert.equal(result.length, 1);
  assert.equal(result[0].id, '1');
});

test('filterAllowedCategories filters out removed categories', () => {
  const cats = [
    { id: '1', slug: 'panchangam', nameTa: 'பஞ்சாங்கம்', nameEn: 'Panchangam', sortOrder: 1 },
    { id: '2', slug: 'removed-1', nameTa: 'தினசரி பக்தி செய்திகள்', nameEn: 'Messages', sortOrder: 2 },
    { id: '3', slug: 'removed-2', nameTa: 'ஆன்மீக நற்செய்திகள்', nameEn: 'Good News', sortOrder: 3 },
    { id: '4', slug: 'removed-3', nameTa: 'பூஜை முறைகள்', nameEn: 'Pooja', sortOrder: 4 },
  ];
  const result = filterAllowedCategories(cats);
  assert.equal(result.length, 1);
  assert.equal(result[0].nameTa, 'பஞ்சாங்கம்');
});

test('getStrictPanditsCategoryTitle always enforces strict பண்டிதர்கள் naming', () => {
  assert.equal(getStrictPanditsCategoryTitle('பூஜை செய்யும் பண்டிதர்கள்'), STRICT_PANDITS_CATEGORY_NAME);
  assert.equal(getStrictPanditsCategoryTitle('Verified Pooja Pandits'), STRICT_PANDITS_CATEGORY_NAME);
  assert.equal(getStrictPanditsCategoryTitle(''), STRICT_PANDITS_CATEGORY_NAME);
  assert.equal(getStrictPanditsCategoryTitle('பண்டிதர்கள்'), STRICT_PANDITS_CATEGORY_NAME);
});

test('isUpcomingFestival identifies future dates and ranges accurately', () => {
  const ref = new Date('2026-12-11T12:00:00Z');
  assert.equal(isUpcomingFestival('December 13, 2026', ref), true);
  assert.equal(isUpcomingFestival('April 18 – April 29, 2027', ref), true);
  assert.equal(isUpcomingFestival('2027-01-23', ref), true);
  assert.equal(isUpcomingFestival('November 10, 2025', ref), false);
});
