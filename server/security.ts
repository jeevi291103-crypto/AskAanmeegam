import crypto from 'node:crypto';
import path from 'node:path';

let ephemeralServerSecret: string | null = null;

export function getServerSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured) return configured;
  if (!ephemeralServerSecret) {
    ephemeralServerSecret = crypto.randomBytes(32).toString('hex');
  }
  return ephemeralServerSecret;
}

export const REMOVED_DAILY_CATEGORIES = [
  'தினசரி பக்தி செய்திகள்',
  'ஆன்மீக நற்செய்திகள்',
  'பூஜை முறைகள்',
  'தினசரி பக்தி செய்தி',
  'ஆன்மீக நற்சிந்தனைகள் & பூஜை முறை',
  'இல்ல பூஜை முறை',
  'திவ்ய செய்தி',
  'Daily Devotional Messages',
  'Spiritual Tips & Home Pooja',
] as const;

export function isRemovedDailyCategory(text: string): boolean {
  const normalized = text.trim().toLowerCase();
  if (!normalized) return false;
  return REMOVED_DAILY_CATEGORIES.some((banned) =>
    normalized.includes(banned.toLowerCase())
  );
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.startsWith('scrypt$')) return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3) return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hashHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function generateOtpCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export function hashOtpCode(
  purpose: string,
  identifier: string,
  otpCode: string
): string {
  return crypto
    .createHmac('sha256', getServerSecret())
    .update(`${purpose}:${identifier.trim().toLowerCase()}:${otpCode.trim()}`)
    .digest('hex');
}

export function verifyOtpHash(
  purpose: string,
  identifier: string,
  otpCode: string,
  storedHash: string
): boolean {
  if (!storedHash || !/^\d{6}$/.test(otpCode.trim())) return false;
  const candidate = hashOtpCode(purpose, identifier, otpCode);
  try {
    const a = Buffer.from(candidate, 'hex');
    const b = Buffer.from(storedHash, 'hex');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString('base64url');
}

export function hashSessionToken(token: string): string {
  return crypto
    .createHmac('sha256', getServerSecret())
    .update(token)
    .digest('hex');
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) && trimmed.length <= 160;
}

export function normalizeMobile(mobile: string): string | null {
  const digits = mobile.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return `+${digits}`;
  }
  if (digits.length >= 8 && digits.length <= 15) {
    return `+${digits}`;
  }
  return null;
}

export function validateOptionalMobile(raw: unknown): { valid: boolean; normalized: string } {
  if (typeof raw !== 'string' || !raw.trim()) {
    return { valid: true, normalized: '' };
  }
  const normalized = normalizeMobile(raw.trim());
  if (!normalized) {
    return { valid: false, normalized: '' };
  }
  return { valid: true, normalized };
}

export function deriveUniqueUsernameFromEmail(
  email: string,
  exists: (candidate: string) => boolean
): string {
  const local = email
    .trim()
    .toLowerCase()
    .split('@')[0]
    .replace(/[^a-z0-9_.-]/g, '_')
    .replace(/^[._-]+|[._-]+$/g, '');
  let base = local || 'devotee';
  if (base.length < 3) {
    base = `${base}_user`.slice(0, 24);
  } else if (base.length > 24) {
    base = base.slice(0, 24);
  }

  let candidate = base;
  let suffix = 2;
  while (exists(candidate)) {
    candidate = `${base.slice(0, 20)}_${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export function isValidUsername(username: string): boolean {
  return /^[a-zA-Z0-9_.-]{3,32}$/.test(username.trim());
}

export function isValidPassword(password: string): boolean {
  return typeof password === 'string' && password.length >= 8 && password.length <= 128;
}

export function isSafeUrl(url: string | undefined | null): boolean {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/uploads/') || trimmed.startsWith('/assets/') || trimmed.startsWith('/src/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function safeResolveUploadPath(
  uploadsDir: string,
  filename: string
): string | null {
  const cleanName = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
  if (!cleanName || cleanName === '.' || cleanName === '..') return null;
  const resolvedRoot = path.resolve(uploadsDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleanName);
  if (!resolvedTarget.startsWith(resolvedRoot + path.sep)) {
    return null;
  }
  return resolvedTarget;
}

export function sanitizeText(value: unknown, maxLength = 4000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function sanitizeStringArray(value: unknown, maxItems = 20, maxLen = 120): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function sanitizePanditsHeading(value: string, fallback = 'பண்டிதர்கள்'): string {
  const cleaned = value.trim();
  if (!cleaned) return fallback;
  if (cleaned.includes('பூஜை செய்யும் பண்டிதர்கள்') || cleaned.toLowerCase().includes('verified pooja pandits')) {
    return 'பண்டிதர்கள்';
  }
  return cleaned;
}
