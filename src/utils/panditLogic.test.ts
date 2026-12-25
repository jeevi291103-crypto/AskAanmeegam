import test from 'node:test';
import assert from 'node:assert/strict';
import { POOJA_PANDITS } from '../data/poojaPanditsData';
import {
  filterPanditProfiles,
  paginatePandits,
  validatePanditBookingForm,
} from './panditLogic';

test('filterPanditProfiles filters by Tamil name, location, pooja type, and availability', () => {
  const byName = filterPanditProfiles(POOJA_PANDITS, { searchQuery: 'ராமன்' });
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, 'pandit-vedapanditar-raman');

  const byLocation = filterPanditProfiles(POOJA_PANDITS, { location: 'Kanchipuram' });
  assert.equal(byLocation.length, 1);
  assert.equal(byLocation[0].nameTa, 'கிருஷ்ணமூர்த்தி சாஸ்திரிகள்');

  const byPooja = filterPanditProfiles(POOJA_PANDITS, { poojaType: 'சதாபிஷேகம்' });
  assert.equal(byPooja.length, 2);

  const byAvailability = filterPanditProfiles(POOJA_PANDITS, {
    availability: 'by-appointment',
  });
  assert.equal(byAvailability.length, 1);
  assert.equal(byAvailability[0].location, 'Thanjavur');
});

test('paginatePandits returns 3 cards per page and supports View All toggle', () => {
  const page1 = paginatePandits(POOJA_PANDITS, 1, 3, false);
  assert.equal(page1.items.length, 3);
  assert.equal(page1.totalPages, 2);
  assert.equal(page1.safePage, 1);
  assert.equal(page1.items[0].nameTa, 'சிவாச்சாரியார்');

  const page2 = paginatePandits(POOJA_PANDITS, 2, 3, false);
  assert.equal(page2.items.length, 3);
  assert.equal(page2.safePage, 2);

  const all = paginatePandits(POOJA_PANDITS, 2, 3, true);
  assert.equal(all.items.length, 6);
});

test('validatePanditBookingForm rejects missing fields and accepts valid input', () => {
  const missingDate = validatePanditBookingForm({
    panditId: 'pandit-sivachariyar',
    poojaType: 'கிரகப்பிரவேசம்',
    preferredDate: '',
    devoteeName: 'Karthik',
    phone: '+91 98400 12345',
    address: 'Mylapore, Chennai',
  });
  assert.equal(missingDate.valid, false);
  assert.equal(missingDate.errorField, 'preferredDate');

  const shortPhone = validatePanditBookingForm({
    panditId: 'pandit-sivachariyar',
    poojaType: 'கிரகப்பிரவேசம்',
    preferredDate: '2026-12-18',
    devoteeName: 'Karthik',
    phone: '123',
    address: 'Mylapore, Chennai',
  });
  assert.equal(shortPhone.valid, false);
  assert.equal(shortPhone.errorField, 'phone');

  const valid = validatePanditBookingForm({
    panditId: 'pandit-sivachariyar',
    poojaType: 'கிரகப்பிரவேசம்',
    preferredDate: '2026-12-18',
    devoteeName: 'Karthik Subramanian',
    phone: '+91 98400 12345',
    address: 'Mylapore Sannidhi Street, Chennai',
  });
  assert.equal(valid.valid, true);
});
