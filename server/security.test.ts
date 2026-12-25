import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {
  hashPassword,
  verifyPassword,
  hashOtpCode,
  verifyOtpHash,
  isValidEmail,
  normalizeMobile,
  isValidUsername,
  isValidPassword,
  safeResolveUploadPath,
  isSafeUrl,
  isRemovedDailyCategory,
  sanitizePanditsHeading,
  validateOptionalMobile,
  deriveUniqueUsernameFromEmail,
} from './security.ts';

test('hashPassword and verifyPassword support timing-safe scrypt verification', () => {
  const hash = hashPassword('TemplePass123');
  assert.ok(hash.startsWith('scrypt$'));
  assert.equal(verifyPassword('TemplePass123', hash), true);
  assert.equal(verifyPassword('WrongPass123', hash), false);
});

test('hashOtpCode and verifyOtpHash verify 6-digit OTPs securely via HMAC-SHA256', () => {
  const otpHash = hashOtpCode('register', 'devotee@example.com', '482910');
  assert.equal(verifyOtpHash('register', 'devotee@example.com', '482910', otpHash), true);
  assert.equal(verifyOtpHash('register', 'devotee@example.com', '000000', otpHash), false);
  assert.equal(verifyOtpHash('forgot_password', 'devotee@example.com', '482910', otpHash), false);
});

test('validation helpers validate emails, usernames, passwords, and mobile numbers', () => {
  assert.equal(isValidEmail('devotee@example.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(normalizeMobile('98765 43210'), '+919876543210');
  assert.equal(normalizeMobile('123'), null);
  assert.equal(isValidUsername('siva_bhakt'), true);
  assert.equal(isValidUsername('ab'), false);
  assert.equal(isValidPassword('Sacred108'), true);
  assert.equal(isValidPassword('1234567'), false);
});

test('safeResolveUploadPath confines uploads strictly within uploadsDir', () => {
  const baseDir = path.resolve('/tmp/ask-aanmeegam-uploads');
  const safe = safeResolveUploadPath(baseDir, 'festival-poster.png');
  assert.ok(safe && safe.startsWith(baseDir + path.sep));
  const stripped = safeResolveUploadPath(baseDir, '../../../etc/passwd');
  assert.ok(stripped && stripped.startsWith(baseDir + path.sep));
  assert.equal(safeResolveUploadPath(baseDir, '..'), null);
  assert.equal(safeResolveUploadPath(baseDir, '.'), null);
});

test('isSafeUrl permits only relative /, http, and https URLs', () => {
  assert.equal(isSafeUrl('/uploads/poster.png'), true);
  assert.equal(isSafeUrl('https://youtube.com/watch?v=123'), true);
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(isSafeUrl('data:text/html,<script>'), false);
});

test('isRemovedDailyCategory rejects the 3 removed categories', () => {
  assert.equal(isRemovedDailyCategory('தினசரி பக்தி செய்திகள்'), true);
  assert.equal(isRemovedDailyCategory('ஆன்மீக நற்செய்திகள்'), true);
  assert.equal(isRemovedDailyCategory('பூஜை முறைகள்'), true);
  assert.equal(isRemovedDailyCategory('பஞ்சாங்கம்'), false);
});

test('sanitizePanditsHeading strictly returns பண்டிதர்கள்', () => {
  assert.equal(sanitizePanditsHeading('பூஜை செய்யும் பண்டிதர்கள்'), 'பண்டிதர்கள்');
  assert.equal(sanitizePanditsHeading('Verified Pooja Pandits'), 'பண்டிதர்கள்');
  assert.equal(sanitizePanditsHeading('பண்டிதர்கள்'), 'பண்டிதர்கள்');
});

test('validateOptionalMobile permits blank values and rejects malformed non-empty numbers', () => {
  assert.deepEqual(validateOptionalMobile(''), { valid: true, normalized: '' });
  assert.deepEqual(validateOptionalMobile('   '), { valid: true, normalized: '' });
  assert.deepEqual(validateOptionalMobile('9876543210'), { valid: true, normalized: '+919876543210' });
  assert.deepEqual(validateOptionalMobile('123'), { valid: false, normalized: '' });
});

test('deriveUniqueUsernameFromEmail derives valid unique usernames with collision suffixes', () => {
  const taken = new Set(['devotee', 'devotee_2']);
  assert.equal(deriveUniqueUsernameFromEmail('devotee@example.com', (u) => taken.has(u)), 'devotee_3');
  assert.equal(deriveUniqueUsernameFromEmail('a@example.com', () => false), 'a_user');
});

