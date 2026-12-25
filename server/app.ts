import crypto from 'node:crypto';
import fs from 'node:fs';
import express, { type Request, type Response, type NextFunction } from 'express';
import { db, initializeDatabase, UPLOADS_DIR } from './db.ts';
import {
  deriveUniqueUsernameFromEmail,
  generateOtpCode,
  generateSessionToken,
  hashOtpCode,
  hashPassword,
  hashSessionToken,
  isRemovedDailyCategory,
  isSafeUrl,
  isValidEmail,
  isValidPassword,
  isValidUsername,
  normalizeMobile,
  safeResolveUploadPath,
  sanitizePanditsHeading,
  sanitizeStringArray,
  sanitizeText,
  validateOptionalMobile,
  verifyOtpHash,
  verifyPassword,
} from './security.ts';
import {
  getStoredYouTubeVideos,
  getYouTubeSettings,
  normalizeYouTubeChannelUrl,
  resolveChannelIdFromUrl,
  syncYouTubeVideos,
} from './youtubeService.ts';

interface AuthSessionContext {
  role: 'customer' | 'admin';
  subjectId: string;
  username: string;
  fullName?: string;
}

type AuthenticatedRequest = Request & {
  auth?: AuthSessionContext;
};

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
const CUSTOMER_COOKIE = 'ask_customer_session';
const ADMIN_COOKIE = 'ask_admin_session';

const ALLOWED_IMAGE_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  if (!header) return {};
  const result: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}

function isHttpsRequest(req: Request): boolean {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  return req.secure || forwardedProto === 'https';
}

function getSessionCookieOptions(req: Request) {
  const https = isHttpsRequest(req);
  return {
    httpOnly: true,
    secure: https,
    sameSite: https ? ('none' as const) : ('lax' as const),
    ...(https ? { partitioned: true } : {}),
    path: '/',
  };
}

function setSessionCookie(req: Request, res: Response, name: string, token: string): void {
  res.cookie(name, token, {
    ...getSessionCookieOptions(req),
    maxAge: SESSION_TTL_MS,
  });
}

function clearSessionCookie(req: Request, res: Response, name: string): void {
  res.clearCookie(name, getSessionCookieOptions(req));
}

function extractToken(req: Request, role: 'customer' | 'admin'): string | null {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookies = parseCookies(req);
  const cookieName = role === 'admin' ? ADMIN_COOKIE : CUSTOMER_COOKIE;
  return cookies[cookieName] || null;
}

function resolveSession(
  req: Request,
  expectedRole: 'customer' | 'admin'
): AuthSessionContext | null {
  const rawToken = extractToken(req, expectedRole);
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const session = db
    .prepare(
      `SELECT id, role, subject_id, expires_at
       FROM sessions
       WHERE token_hash = ?`
    )
    .get(tokenHash) as
    | { id: string; role: 'customer' | 'admin'; subject_id: string; expires_at: string }
    | undefined;

  if (!session) return null;
  if (Date.parse(session.expires_at) <= Date.now()) {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(session.id);
    return null;
  }
  if (session.role !== expectedRole) return null;

  if (expectedRole === 'admin') {
    if (session.subject_id === 'env-admin') {
      return {
        role: 'admin',
        subjectId: 'env-admin',
        username: process.env.ADMIN_USERNAME?.trim() || 'admin',
      };
    }
    const admin = db
      .prepare('SELECT id, username FROM admins WHERE id = ?')
      .get(session.subject_id) as { id: string; username: string } | undefined;
    if (!admin) return null;
    return {
      role: 'admin',
      subjectId: admin.id,
      username: admin.username,
    };
  }

  const user = db
    .prepare(
      'SELECT id, username, full_name, is_active FROM users WHERE id = ?'
    )
    .get(session.subject_id) as
    | { id: string; username: string; full_name: string; is_active: number }
    | undefined;
  if (!user || user.is_active !== 1) return null;

  return {
    role: 'customer',
    subjectId: user.id,
    username: user.username,
    fullName: user.full_name,
  };
}

function createSessionRecord(role: 'customer' | 'admin', subjectId: string): string {
  const token = generateSessionToken();
  const tokenHash = hashSessionToken(token);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);
  db.prepare(
    `INSERT INTO sessions (id, token_hash, role, subject_id, expires_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(crypto.randomUUID(), tokenHash, role, subjectId, expiresAt.toISOString(), now.toISOString());
  return token;
}

function verifyMutationCsrf(req: Request, res: Response, next: NextFunction): void {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    next();
    return;
  }
  const hasBearer =
    typeof req.headers.authorization === 'string' &&
    req.headers.authorization.startsWith('Bearer ');
  if (hasBearer) {
    next();
    return;
  }
  const cookies = parseCookies(req);
  if (cookies[CUSTOMER_COOKIE] || cookies[ADMIN_COOKIE]) {
    const requestedWith = req.headers['x-requested-with'];
    const origin = req.headers.origin;
    const host = (req.headers['x-forwarded-host'] || req.headers.host || '')
      .toString()
      .split(',')[0]
      .trim();
    const originMatchesHost =
      typeof origin === 'string' &&
      (() => {
        try {
          return new URL(origin).host === host;
        } catch {
          return false;
        }
      })();
    if (requestedWith !== 'XMLHttpRequest' && !originMatchesHost) {
      res.status(403).json({ error: 'CSRF check failed for mutating request.' });
      return;
    }
  }
  next();
}

function requireCustomerAuth(req: Request, res: Response, next: NextFunction): void {
  const ctx = resolveSession(req, 'customer');
  if (!ctx) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  (req as AuthenticatedRequest).auth = ctx;
  next();
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  // Explicitly reject customer-only bearer tokens with 403
  const customerOnly = resolveSession(req, 'customer');
  const adminCtx = resolveSession(req, 'admin');
  if (!adminCtx) {
    if (customerOnly) {
      res.status(403).json({ error: 'Administrator access required. Customer accounts are read-only.' });
      return;
    }
    res.status(401).json({ error: 'Administrator authentication required.' });
    return;
  }
  (req as AuthenticatedRequest).auth = adminCtx;
  next();
}

function getAdminAuthConfigState() {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  const envUser = process.env.ADMIN_USERNAME?.trim() || 'admin';
  const adminCount = (db.prepare('SELECT COUNT(*) as cnt FROM admins').get() as { cnt: number }).cnt;
  const requiresFirstRunSetup = !envPass && adminCount === 0;
  return {
    requiresFirstRunSetup,
    envConfigured: Boolean(envPass),
    defaultUsernameHint: envPass ? envUser : undefined,
  };
}

function mapDailyUpdateRow(row: Record<string, unknown>) {
  return {
    id: String(row.id),
    categoryId: String(row.category_id),
    title: String(row.title_en),
    titleTa: String(row.title_ta),
    category: String(row.category_en),
    categoryTa: String(row.category_ta),
    summary: String(row.summary_en),
    summaryTa: String(row.summary_ta),
    details: String(row.details_en),
    detailsTa: String(row.details_ta),
    highlightText: String(row.highlight_en || ''),
    highlightTextTa: String(row.highlight_ta || ''),
    iconName: String(row.icon_name || 'Sparkles'),
    imageUrl: String(row.image_url || ''),
    sortOrder: Number(row.sort_order || 0),
    isPublished: row.is_published === undefined || row.is_published === null ? true : Number(row.is_published) === 1,
    updatedAt: String(row.updated_at || ''),
  };
}

function mapFestivalRow(row: Record<string, unknown>) {
  return {
    id: String(row.id),
    name: String(row.name_en),
    nameTa: String(row.name_ta),
    tamilMonth: String(row.tamil_month),
    gregorianDate: String(row.gregorian_date),
    dayEn: String(row.day_en || ''),
    dayTa: String(row.day_ta || ''),
    importance: String(row.importance_en),
    importanceTa: String(row.importance_ta),
    traditionalImportanceEn: String(row.traditional_importance_en || ''),
    traditionalImportanceTa: String(row.traditional_importance_ta || ''),
    rituals: String(row.rituals_en),
    ritualsTa: String(row.rituals_ta),
    relevantInfoEn: String(row.relevant_info_en || ''),
    relevantInfoTa: String(row.relevant_info_ta || ''),
    imageUrl: String(row.image_url || ''),
    sortOrder: Number(row.sort_order || 0),
    isPublished: row.is_published === undefined || row.is_published === null ? true : Number(row.is_published) === 1,
  };
}

function mapSpeakerRow(row: Record<string, unknown>) {
  const safeParseArray = (raw: unknown): string[] => {
    if (typeof raw !== 'string') return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  };
  const safeParseGallery = (raw: unknown) => {
    if (typeof raw !== 'string') return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  return {
    id: String(row.id),
    nameTa: String(row.name_ta),
    nameEn: String(row.name_en),
    designationTa: String(row.designation_ta),
    designationEn: String(row.designation_en),
    cityTa: String(row.city_ta || ''),
    cityEn: String(row.city_en || ''),
    experienceLabelTa: String(row.experience_ta || ''),
    experienceLabelEn: String(row.experience_en || ''),
    shortIntroTa: String(row.short_intro_ta),
    shortIntroEn: String(row.short_intro_en),
    fullBioTa: String(row.full_bio_ta || ''),
    fullBioEn: String(row.full_bio_en || ''),
    spiritualBackgroundTa: String(row.spiritual_background_ta || ''),
    spiritualBackgroundEn: String(row.spiritual_background_en || ''),
    spiritualActivitiesTa: String(row.spiritual_activities_ta || ''),
    spiritualActivitiesEn: String(row.spiritual_activities_en || ''),
    contributionsTa: String(row.contributions_ta || ''),
    contributionsEn: String(row.contributions_en || ''),
    relatedEventsTa: String(row.related_events_ta || ''),
    relatedEventsEn: String(row.related_events_en || ''),
    knowledgeCategory: String(row.knowledge_category || 'spiritual-discourse'),
    knowledgeAreasTa: safeParseArray(row.knowledge_areas_ta_json),
    knowledgeAreasEn: safeParseArray(row.knowledge_areas_en_json),
    featuredTopicsTa: safeParseArray(row.featured_topics_ta_json),
    featuredTopicsEn: safeParseArray(row.featured_topics_en_json),
    portrait: String(row.portrait_url),
    galleryPhotos: safeParseGallery(row.gallery_json),
    displayOrder: Number(row.display_order || 0),
    isDemo: Number(row.is_demo || 0) === 1,
  };
}

function mapSiddharRow(row: Record<string, unknown>) {
  return {
    id: String(row.id),
    nameTa: String(row.name_ta),
    nameEn: String(row.name_en),
    imageUrl: String(row.image_url || ''),
    introductionTa: String(row.introduction_ta || ''),
    introductionEn: String(row.introduction_en || ''),
    spiritualBackgroundTa: String(row.spiritual_background_ta || ''),
    spiritualBackgroundEn: String(row.spiritual_background_en || ''),
    worshipInfoTa: String(row.worship_info_ta || ''),
    worshipInfoEn: String(row.worship_info_en || ''),
    relatedContentTa: String(row.related_content_ta || ''),
    relatedContentEn: String(row.related_content_en || ''),
    isDefault: Number(row.is_default || 0) === 1,
    updatedAt: String(row.updated_at || ''),
  };
}

export function createApiRouter(): express.Router {
  initializeDatabase();
  const router = express.Router();
  router.use(verifyMutationCsrf);

  // Health Check
  router.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  // ============================================================================
  // PUBLIC CONTENT & YOUTUBE APIS
  // ============================================================================
  router.get('/public/content', async (_req, res) => {
    const categories = (
      db
        .prepare(
          `SELECT id, slug, name_ta, name_en, sort_order
           FROM categories
           WHERE section = 'daily_updates' AND is_active = 1
           ORDER BY sort_order ASC, created_at ASC`
        )
        .all() as Array<Record<string, unknown>>
    )
      .filter(
        (c) =>
          !isRemovedDailyCategory(String(c.name_ta)) &&
          !isRemovedDailyCategory(String(c.name_en))
      )
      .map((c) => ({
        id: String(c.id),
        slug: String(c.slug),
        nameTa: String(c.name_ta),
        nameEn: String(c.name_en),
        sortOrder: Number(c.sort_order || 0),
      }));

    const dailyUpdates = (
      db
        .prepare(
          `SELECT * FROM daily_updates
           WHERE is_published = 1
           ORDER BY sort_order ASC, datetime(created_at) DESC`
        )
        .all() as Array<Record<string, unknown>>
    )
      .filter(
        (u) =>
          !isRemovedDailyCategory(String(u.title_ta)) &&
          !isRemovedDailyCategory(String(u.category_ta)) &&
          !isRemovedDailyCategory(String(u.title_en))
      )
      .map(mapDailyUpdateRow);

    const festivals = (
      db
        .prepare(
          `SELECT * FROM festivals
           WHERE is_published = 1
           ORDER BY sort_order ASC, datetime(created_at) ASC`
        )
        .all() as Array<Record<string, unknown>>
    ).map(mapFestivalRow);

    const speakers = (
      db
        .prepare(
          `SELECT * FROM aanmeegathagavalar
           ORDER BY display_order ASC, datetime(created_at) ASC`
        )
        .all() as Array<Record<string, unknown>>
    ).map(mapSpeakerRow);

    const siddharProfiles = (
      db
        .prepare(
          `SELECT * FROM siddhar_profiles
           ORDER BY sort_order ASC, name_ta ASC`
        )
        .all() as Array<Record<string, unknown>>
    ).map(mapSiddharRow);

    const contentRows = db
      .prepare('SELECT key, label, value_ta, value_en, image_url, updated_at FROM website_content')
      .all() as Array<Record<string, unknown>>;
    const websiteContent: Record<
      string,
      { label: string; valueTa: string; valueEn: string; imageUrl: string; updatedAt: string }
    > = {};
    for (const row of contentRows) {
      const key = String(row.key);
      let valueTa = String(row.value_ta || '');
      let valueEn = String(row.value_en || '');
      if (key === 'pandits_category_title') {
        valueTa = sanitizePanditsHeading(valueTa);
        valueEn = sanitizePanditsHeading(valueEn);
      }
      websiteContent[key] = {
        label: String(row.label),
        valueTa,
        valueEn,
        imageUrl: String(row.image_url || ''),
        updatedAt: String(row.updated_at || ''),
      };
    }

    const ytSettings = getYouTubeSettings();
    let ytVideos = getStoredYouTubeVideos(ytSettings.display_limit);
    if (ytVideos.length === 0 && ytSettings.auto_sync === 1) {
      const syncResult = await syncYouTubeVideos(false);
      ytVideos = syncResult.videos;
    }

    res.json({
      categories,
      dailyUpdates,
      festivals,
      speakers,
      siddharProfiles,
      websiteContent,
      youtube: {
        settings: {
          channelHandle: ytSettings.channel_handle,
          channelId: ytSettings.channel_id,
          channelUrl: ytSettings.channel_url,
          subscribeUrl: ytSettings.subscribe_url,
          channelName: ytSettings.channel_name,
          displayLimit: ytSettings.display_limit,
          lastSyncedAt: ytSettings.last_synced_at,
        },
        videos: ytVideos.map((v) => ({
          id: v.video_id,
          youtubeId: v.video_id,
          title: v.title,
          titleTa: v.title_ta,
          category: v.category,
          duration: v.duration,
          views: v.views_label,
          thumbnail: v.thumbnail_url,
          videoUrl: v.video_url,
          embedUrl: v.embed_url,
          publishedAt: v.published_at,
          description: v.description,
        })),
      },
    });
  });

  router.get('/youtube/videos', async (req, res) => {
    const force = req.query.refresh === '1';
    const settings = getYouTubeSettings();
    if (force || getStoredYouTubeVideos(settings.display_limit).length === 0) {
      const result = await syncYouTubeVideos(force);
      res.json({
        channelUrl: settings.channel_url,
        subscribeUrl: settings.subscribe_url,
        channelName: settings.channel_name,
        source: result.source,
        videos: result.videos.map((v) => ({
          id: v.video_id,
          youtubeId: v.video_id,
          title: v.title,
          titleTa: v.title_ta,
          category: v.category,
          duration: v.duration,
          views: v.views_label,
          thumbnail: v.thumbnail_url,
          videoUrl: v.video_url,
          embedUrl: v.embed_url,
          publishedAt: v.published_at,
          description: v.description,
        })),
      });
      return;
    }

    const videos = getStoredYouTubeVideos(settings.display_limit);
    res.json({
      channelUrl: settings.channel_url,
      subscribeUrl: settings.subscribe_url,
      channelName: settings.channel_name,
      source: 'cache',
      videos: videos.map((v) => ({
        id: v.video_id,
        youtubeId: v.video_id,
        title: v.title,
        titleTa: v.title_ta,
        category: v.category,
        duration: v.duration,
        views: v.views_label,
        thumbnail: v.thumbnail_url,
        videoUrl: v.video_url,
        embedUrl: v.embed_url,
        publishedAt: v.published_at,
        description: v.description,
      })),
    });
  });

  // ============================================================================
  // CUSTOMER AUTHENTICATION + OTP APIS
  // ============================================================================
  router.get('/auth/me', (req, res) => {
    const ctx = resolveSession(req, 'customer');
    if (!ctx) {
      res.json({ user: null });
      return;
    }
    const row = db
      .prepare(
        'SELECT id, full_name, username, mobile, email, is_verified, is_active, created_at FROM users WHERE id = ?'
      )
      .get(ctx.subjectId) as Record<string, unknown> | undefined;
    if (!row) {
      res.json({ user: null });
      return;
    }
    res.json({
      user: {
        id: String(row.id),
        fullName: String(row.full_name),
        username: String(row.username),
        mobile: String(row.mobile),
        email: String(row.email),
        isVerified: Number(row.is_verified) === 1,
        isActive: Number(row.is_active) === 1,
        createdAt: String(row.created_at),
        role: 'customer',
      },
    });
  });

  // Direct customer registration (Full Name, Email Address, Optional Mobile, Password, Confirm Password)
  router.post('/auth/register', (req, res) => {
    const fullName = sanitizeText(req.body?.fullName, 80);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const mobileCheck = validateOptionalMobile(req.body?.mobile);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const confirmPassword =
      typeof req.body?.confirmPassword === 'string' ? req.body.confirmPassword : '';

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!mobileCheck.valid) {
      res.status(400).json({ error: 'Please enter a valid mobile number or leave it blank.' });
      return;
    }
    if (!isValidPassword(password)) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }
    if (password !== confirmPassword) {
      res.status(400).json({ error: 'Passwords do not match.' });
      return;
    }

    const dupEmail = db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(email) as { id: string } | undefined;
    if (dupEmail) {
      res
        .status(409)
        .json({ error: 'This email address is already registered. Please log in instead.' });
      return;
    }

    if (mobileCheck.normalized) {
      const dupMobile = db
        .prepare("SELECT id FROM users WHERE mobile = ? AND mobile != ''")
        .get(mobileCheck.normalized) as { id: string } | undefined;
      if (dupMobile) {
        res.status(409).json({ error: 'This mobile number is already registered.' });
        return;
      }
    }

    const username = deriveUniqueUsernameFromEmail(email, (candidate) =>
      Boolean(db.prepare('SELECT id FROM users WHERE username = ?').get(candidate))
    );

    const userId = crypto.randomUUID();
    const now = new Date().toISOString();
    const passwordHash = hashPassword(password);

    try {
      db.prepare(
        `INSERT INTO users (
          id, full_name, username, mobile, email, password_hash, is_verified, is_active, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?, ?)`
      ).run(
        userId,
        fullName,
        username,
        mobileCheck.normalized,
        email,
        passwordHash,
        now,
        now
      );
    } catch {
      res.status(409).json({ error: 'An account with this email or mobile already exists.' });
      return;
    }

    const token = createSessionRecord('customer', userId);
    setSessionCookie(req, res, CUSTOMER_COOKIE, token);

    res.status(201).json({
      token,
      user: {
        id: userId,
        fullName,
        username,
        mobile: mobileCheck.normalized,
        email,
        isVerified: true,
        isActive: true,
        createdAt: now,
        role: 'customer',
      },
    });
  });

  router.post('/auth/register/request-otp', (req, res) => {
    const fullName = sanitizeText(req.body?.fullName, 80);
    const username = sanitizeText(req.body?.username, 32);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const rawMobile = sanitizeText(req.body?.mobile, 24);
    const mobile = normalizeMobile(rawMobile);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!isValidUsername(username)) {
      res.status(400).json({
        error: 'Username must be 3–32 characters using letters, numbers, dots, or underscores.',
      });
      return;
    }
    if (!mobile) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!isValidPassword(password)) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const dupUser = db
      .prepare('SELECT id FROM users WHERE username = ?')
      .get(username) as { id: string } | undefined;
    if (dupUser) {
      res.status(409).json({ error: 'This username is already registered.' });
      return;
    }
    const dupEmail = db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(email) as { id: string } | undefined;
    if (dupEmail) {
      res.status(409).json({ error: 'This email address is already registered.' });
      return;
    }
    const dupMobile = db
      .prepare('SELECT id FROM users WHERE mobile = ?')
      .get(mobile) as { id: string } | undefined;
    if (dupMobile) {
      res.status(409).json({ error: 'This mobile number is already registered.' });
      return;
    }

    // Check cooldown on recent pending OTP
    const recentOtp = db
      .prepare(
        `SELECT resend_after FROM otp_verifications
         WHERE purpose = 'register' AND identifier = ? AND consumed_at IS NULL
         ORDER BY datetime(created_at) DESC LIMIT 1`
      )
      .get(email) as { resend_after: string } | undefined;
    if (recentOtp && Date.parse(recentOtp.resend_after) > Date.now()) {
      const waitSec = Math.ceil((Date.parse(recentOtp.resend_after) - Date.now()) / 1000);
      res.status(429).json({ error: `Please wait ${waitSec}s before requesting another OTP.` });
      return;
    }

    // Invalidate earlier unused registration OTPs for same email/mobile
    db.prepare(
      `UPDATE otp_verifications SET consumed_at = ?
       WHERE purpose = 'register' AND identifier = ? AND consumed_at IS NULL`
    ).run(new Date().toISOString(), email);

    const otpCode = generateOtpCode();
    const otpHash = hashOtpCode('register', email, otpCode);
    const passwordHash = hashPassword(password);
    const verificationId = crypto.randomUUID();
    const now = Date.now();
    const expiresAt = new Date(now + OTP_TTL_MS).toISOString();
    const resendAfter = new Date(now + OTP_RESEND_COOLDOWN_MS).toISOString();

    db.prepare(
      `INSERT INTO otp_verifications (
        id, purpose, identifier, otp_hash, payload_json, attempts, max_attempts, resend_after, expires_at, created_at
      ) VALUES (?, 'register', ?, ?, ?, 0, 5, ?, ?, ?)`
    ).run(
      verificationId,
      email,
      otpHash,
      JSON.stringify({ fullName, username, mobile, email, passwordHash }),
      resendAfter,
      expiresAt,
      new Date(now).toISOString()
    );

    const smtpConfigured = Boolean(process.env.SMTP_HOST?.trim());
    res.status(200).json({
      verificationId,
      expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
      resendAfterSeconds: Math.floor(OTP_RESEND_COOLDOWN_MS / 1000),
      deliveryChannel: smtpConfigured ? 'email' : 'preview',
      ...(smtpConfigured ? {} : { previewOtp: otpCode }),
    });
  });

  router.post('/auth/register/verify', (req, res) => {
    const verificationId = sanitizeText(req.body?.verificationId, 80);
    const otpCode = sanitizeText(req.body?.otpCode, 10);

    if (!verificationId || !/^\d{6}$/.test(otpCode)) {
      res.status(400).json({ error: 'Please enter the 6-digit OTP code.' });
      return;
    }

    const otpRow = db
      .prepare('SELECT * FROM otp_verifications WHERE id = ? AND purpose = ?')
      .get(verificationId, 'register') as
      | {
          id: string;
          identifier: string;
          otp_hash: string;
          payload_json: string;
          attempts: number;
          max_attempts: number;
          expires_at: string;
          consumed_at: string | null;
        }
      | undefined;

    if (!otpRow || otpRow.consumed_at) {
      res.status(400).json({ error: 'OTP session is invalid or already used. Please request a new OTP.' });
      return;
    }
    if (Date.parse(otpRow.expires_at) <= Date.now()) {
      res.status(400).json({ error: 'OTP has expired. Please request a new OTP.' });
      return;
    }
    if (otpRow.attempts >= otpRow.max_attempts) {
      res.status(429).json({ error: 'Too many invalid OTP attempts. Please request a new OTP.' });
      return;
    }

    const valid = verifyOtpHash('register', otpRow.identifier, otpCode, otpRow.otp_hash);
    if (!valid) {
      db.prepare('UPDATE otp_verifications SET attempts = attempts + 1 WHERE id = ?').run(otpRow.id);
      const remaining = Math.max(0, otpRow.max_attempts - (otpRow.attempts + 1));
      res.status(400).json({
        error: `Invalid OTP code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`,
      });
      return;
    }

    let payload: {
      fullName: string;
      username: string;
      mobile: string;
      email: string;
      passwordHash: string;
    };
    try {
      payload = JSON.parse(otpRow.payload_json);
    } catch {
      res.status(500).json({ error: 'Registration payload corrupted. Please retry.' });
      return;
    }

    const userId = crypto.randomUUID();
    const now = new Date().toISOString();

    try {
      db.prepare('UPDATE otp_verifications SET consumed_at = ? WHERE id = ?').run(now, otpRow.id);
      db.prepare(
        `INSERT INTO users (
          id, full_name, username, mobile, email, password_hash, is_verified, is_active, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?, ?)`
      ).run(
        userId,
        payload.fullName,
        payload.username,
        payload.mobile,
        payload.email,
        payload.passwordHash,
        now,
        now
      );
    } catch {
      res.status(409).json({ error: 'An account with those credentials already exists.' });
      return;
    }

    const token = createSessionRecord('customer', userId);
    setSessionCookie(req, res, CUSTOMER_COOKIE, token);

    res.status(201).json({
      token,
      user: {
        id: userId,
        fullName: payload.fullName,
        username: payload.username,
        mobile: payload.mobile,
        email: payload.email,
        isVerified: true,
        isActive: true,
        role: 'customer',
      },
    });
  });

  router.post('/auth/login', (req, res) => {
    const rawIdentifier = req.body?.email ?? req.body?.username ?? '';
    const identifier = sanitizeText(rawIdentifier, 160);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!identifier || !password) {
      res.status(400).json({ error: 'Please enter your email address and password.' });
      return;
    }

    const maybeMobile = normalizeMobile(identifier);
    const userRow = db
      .prepare(
        `SELECT id, full_name, username, mobile, email, password_hash, is_verified, is_active, created_at
         FROM users
         WHERE email = ? OR username = ? OR (mobile != '' AND mobile = ?)
         LIMIT 1`
      )
      .get(identifier.toLowerCase(), identifier, maybeMobile || '') as
      | {
          id: string;
          full_name: string;
          username: string;
          mobile: string;
          email: string;
          password_hash: string;
          is_verified: number;
          is_active: number;
          created_at: string;
        }
      | undefined;

    if (!userRow || !verifyPassword(password, userRow.password_hash)) {
      res.status(401).json({ error: 'Invalid email address or password.' });
      return;
    }
    if (userRow.is_active !== 1) {
      res.status(403).json({ error: 'Your account has been suspended by the administrator.' });
      return;
    }

    const token = createSessionRecord('customer', userRow.id);
    setSessionCookie(req, res, CUSTOMER_COOKIE, token);

    res.json({
      token,
      user: {
        id: userRow.id,
        fullName: userRow.full_name,
        username: userRow.username,
        mobile: userRow.mobile,
        email: userRow.email,
        isVerified: userRow.is_verified === 1,
        isActive: userRow.is_active === 1,
        createdAt: userRow.created_at,
        role: 'customer',
      },
    });
  });

  // Protected customer account endpoints
  router.get('/auth/account', requireCustomerAuth, (req, res) => {
    const ctx = (req as AuthenticatedRequest).auth!;
    const row = db
      .prepare(
        'SELECT id, full_name, username, mobile, email, is_verified, is_active, created_at FROM users WHERE id = ?'
      )
      .get(ctx.subjectId) as Record<string, unknown> | undefined;
    if (!row) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }
    res.json({
      user: {
        id: String(row.id),
        fullName: String(row.full_name),
        username: String(row.username),
        mobile: String(row.mobile),
        email: String(row.email),
        isVerified: Number(row.is_verified) === 1,
        isActive: Number(row.is_active) === 1,
        createdAt: String(row.created_at),
        role: 'customer',
      },
    });
  });

  router.patch('/auth/account', requireCustomerAuth, (req, res) => {
    const ctx = (req as AuthenticatedRequest).auth!;
    const fullName = sanitizeText(req.body?.fullName, 80);
    const mobileCheck = validateOptionalMobile(req.body?.mobile);

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Full name must be at least 2 characters.' });
      return;
    }
    if (!mobileCheck.valid) {
      res.status(400).json({ error: 'Please enter a valid mobile number or leave it blank.' });
      return;
    }

    if (mobileCheck.normalized) {
      const dupMobile = db
        .prepare("SELECT id FROM users WHERE mobile = ? AND mobile != '' AND id != ?")
        .get(mobileCheck.normalized, ctx.subjectId) as { id: string } | undefined;
      if (dupMobile) {
        res.status(409).json({ error: 'This mobile number is already linked to another account.' });
        return;
      }
    }

    const now = new Date().toISOString();
    db.prepare('UPDATE users SET full_name = ?, mobile = ?, updated_at = ? WHERE id = ?').run(
      fullName,
      mobileCheck.normalized,
      now,
      ctx.subjectId
    );

    const row = db
      .prepare(
        'SELECT id, full_name, username, mobile, email, is_verified, is_active, created_at FROM users WHERE id = ?'
      )
      .get(ctx.subjectId) as Record<string, unknown>;

    res.json({
      user: {
        id: String(row.id),
        fullName: String(row.full_name),
        username: String(row.username),
        mobile: String(row.mobile),
        email: String(row.email),
        isVerified: Number(row.is_verified) === 1,
        isActive: Number(row.is_active) === 1,
        createdAt: String(row.created_at),
        role: 'customer',
      },
    });
  });

  router.post('/auth/account/change-password', requireCustomerAuth, (req, res) => {
    const ctx = (req as AuthenticatedRequest).auth!;
    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    const confirmNewPassword =
      typeof req.body?.confirmNewPassword === 'string' ? req.body.confirmNewPassword : '';

    if (!currentPassword) {
      res.status(400).json({ error: 'Please enter your current password.' });
      return;
    }
    if (!isValidPassword(newPassword)) {
      res.status(400).json({ error: 'New password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      res.status(400).json({ error: 'New passwords do not match.' });
      return;
    }

    const userRow = db
      .prepare('SELECT password_hash FROM users WHERE id = ?')
      .get(ctx.subjectId) as { password_hash: string } | undefined;
    if (!userRow || !verifyPassword(currentPassword, userRow.password_hash)) {
      res.status(401).json({ error: 'Current password is incorrect.' });
      return;
    }

    const now = new Date().toISOString();
    db.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?').run(
      hashPassword(newPassword),
      now,
      ctx.subjectId
    );
    res.json({ ok: true });
  });

  router.post('/auth/forgot/request-otp', (req, res) => {
    const identifier = sanitizeText(req.body?.identifier, 160);
    if (!identifier) {
      res.status(400).json({ error: 'Enter your registered email address, username, or mobile number.' });
      return;
    }

    const maybeMobile = normalizeMobile(identifier);
    const userRow = db
      .prepare(
        `SELECT id, email FROM users WHERE email = ? OR username = ? OR (mobile != '' AND mobile = ?) LIMIT 1`
      )
      .get(identifier.toLowerCase(), identifier, maybeMobile || '') as
      | { id: string; email: string }
      | undefined;

    if (!userRow) {
      res.status(404).json({ error: 'No registered user found matching that email, username, or mobile.' });
      return;
    }

    const otpCode = generateOtpCode();
    const otpHash = hashOtpCode('reset_password', userRow.email, otpCode);
    const verificationId = crypto.randomUUID();
    const now = Date.now();

    db.prepare(
      `UPDATE otp_verifications SET consumed_at = ?
       WHERE purpose = 'reset_password' AND identifier = ? AND consumed_at IS NULL`
    ).run(new Date(now).toISOString(), userRow.email);

    db.prepare(
      `INSERT INTO otp_verifications (
        id, purpose, identifier, otp_hash, payload_json, attempts, max_attempts, resend_after, expires_at, created_at
      ) VALUES (?, 'reset_password', ?, ?, ?, 0, 5, ?, ?, ?)`
    ).run(
      verificationId,
      userRow.email,
      otpHash,
      JSON.stringify({ userId: userRow.id }),
      new Date(now + OTP_RESEND_COOLDOWN_MS).toISOString(),
      new Date(now + OTP_TTL_MS).toISOString(),
      new Date(now).toISOString()
    );

    const smtpConfigured = Boolean(process.env.SMTP_HOST?.trim());
    res.json({
      verificationId,
      expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
      deliveryChannel: smtpConfigured ? 'email' : 'preview',
      ...(smtpConfigured ? {} : { previewOtp: otpCode }),
    });
  });

  router.post('/auth/forgot/reset', (req, res) => {
    const verificationId = sanitizeText(req.body?.verificationId, 80);
    const otpCode = sanitizeText(req.body?.otpCode, 10);
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (!verificationId || !/^\d{6}$/.test(otpCode)) {
      res.status(400).json({ error: 'Please enter the 6-digit OTP code.' });
      return;
    }
    if (!isValidPassword(newPassword)) {
      res.status(400).json({ error: 'New password must be at least 8 characters long.' });
      return;
    }

    const otpRow = db
      .prepare('SELECT * FROM otp_verifications WHERE id = ? AND purpose = ?')
      .get(verificationId, 'reset_password') as
      | {
          id: string;
          identifier: string;
          otp_hash: string;
          payload_json: string;
          attempts: number;
          max_attempts: number;
          expires_at: string;
          consumed_at: string | null;
        }
      | undefined;

    if (!otpRow || otpRow.consumed_at) {
      res.status(400).json({ error: 'OTP verification session is invalid or expired.' });
      return;
    }
    if (Date.parse(otpRow.expires_at) <= Date.now()) {
      res.status(400).json({ error: 'OTP has expired. Please request a new code.' });
      return;
    }
    if (otpRow.attempts >= otpRow.max_attempts) {
      res.status(429).json({ error: 'Too many invalid attempts. Please request a new OTP.' });
      return;
    }

    if (!verifyOtpHash('reset_password', otpRow.identifier, otpCode, otpRow.otp_hash)) {
      db.prepare('UPDATE otp_verifications SET attempts = attempts + 1 WHERE id = ?').run(otpRow.id);
      res.status(400).json({ error: 'Incorrect OTP code.' });
      return;
    }

    const { userId } = JSON.parse(otpRow.payload_json) as { userId: string };
    const now = new Date().toISOString();
    db.prepare('UPDATE otp_verifications SET consumed_at = ? WHERE id = ?').run(now, otpRow.id);
    db.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?').run(
      hashPassword(newPassword),
      now,
      userId
    );
    // Revoke existing sessions on password reset
    db.prepare("DELETE FROM sessions WHERE role = 'customer' AND subject_id = ?").run(userId);

    res.json({ ok: true });
  });

  router.post('/auth/logout', (req, res) => {
    const token = extractToken(req, 'customer');
    if (token) {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
    }
    clearSessionCookie(req, res, CUSTOMER_COOKIE);
    res.json({ ok: true });
  });

  // ============================================================================
  // ADMIN AUTHENTICATION (SEPARATE ROUTE + FIRST-RUN CLAIM)
  // ============================================================================
  router.get('/admin/auth/status', (req, res) => {
    const adminCtx = resolveSession(req, 'admin');
    const state = getAdminAuthConfigState();
    res.json({
      authenticated: Boolean(adminCtx),
      admin: adminCtx ? { id: adminCtx.subjectId, username: adminCtx.username, role: 'admin' } : null,
      ...state,
    });
  });

  router.post('/admin/auth/setup', (req, res) => {
    const state = getAdminAuthConfigState();
    if (!state.requiresFirstRunSetup) {
      res.status(409).json({ error: 'Administrator credentials are already configured.' });
      return;
    }

    const username = sanitizeText(req.body?.username, 32);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!isValidUsername(username)) {
      res.status(400).json({ error: 'Admin username must be 3–32 alphanumeric/underscore characters.' });
      return;
    }
    if (!isValidPassword(password)) {
      res.status(400).json({ error: 'Admin password must be at least 8 characters.' });
      return;
    }

    const adminId = crypto.randomUUID();
    const now = new Date().toISOString();
    try {
      db.prepare(
        `INSERT INTO admins (id, username, password_hash, role, created_at, updated_at)
         VALUES (?, ?, ?, 'admin', ?, ?)`
      ).run(adminId, username, hashPassword(password), now, now);
    } catch {
      res.status(409).json({ error: 'Administrator account already claimed.' });
      return;
    }

    const token = createSessionRecord('admin', adminId);
    setSessionCookie(req, res, ADMIN_COOKIE, token);
    res.status(201).json({
      token,
      admin: { id: adminId, username, role: 'admin' },
    });
  });

  router.post('/admin/auth/login', (req, res) => {
    const username = sanitizeText(req.body?.username, 64);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!username || !password) {
      res.status(400).json({ error: 'Please enter administrator username and password.' });
      return;
    }

    const envPass = process.env.ADMIN_PASSWORD?.trim();
    const envUser = process.env.ADMIN_USERNAME?.trim() || 'admin';

    if (envPass) {
      const userOk = username.toLowerCase() === envUser.toLowerCase();
      const passA = Buffer.from(password, 'utf8');
      const passB = Buffer.from(envPass, 'utf8');
      const passOk = passA.length === passB.length && crypto.timingSafeEqual(passA, passB);
      if (userOk && passOk) {
        const token = createSessionRecord('admin', 'env-admin');
        setSessionCookie(req, res, ADMIN_COOKIE, token);
        res.json({ token, admin: { id: 'env-admin', username: envUser, role: 'admin' } });
        return;
      }
    }

    const adminRow = db
      .prepare('SELECT id, username, password_hash FROM admins WHERE username = ?')
      .get(username) as { id: string; username: string; password_hash: string } | undefined;

    if (!adminRow || !verifyPassword(password, adminRow.password_hash)) {
      res.status(401).json({ error: 'Invalid administrator credentials.' });
      return;
    }

    const token = createSessionRecord('admin', adminRow.id);
    setSessionCookie(req, res, ADMIN_COOKIE, token);
    res.json({ token, admin: { id: adminRow.id, username: adminRow.username, role: 'admin' } });
  });

  router.post('/admin/auth/logout', (req, res) => {
    const token = extractToken(req, 'admin');
    if (token) {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
    }
    clearSessionCookie(req, res, ADMIN_COOKIE);
    res.json({ ok: true });
  });

  // ============================================================================
  // PROTECTED ADMIN MANAGEMENT APIS
  // ============================================================================
  router.get('/admin/overview', requireAdminAuth, (_req, res) => {
    const counts = {
      dailyUpdates: (db.prepare('SELECT COUNT(*) as c FROM daily_updates').get() as { c: number }).c,
      categories: (db.prepare('SELECT COUNT(*) as c FROM categories').get() as { c: number }).c,
      festivals: (db.prepare('SELECT COUNT(*) as c FROM festivals').get() as { c: number }).c,
      speakers: (db.prepare('SELECT COUNT(*) as c FROM aanmeegathagavalar').get() as { c: number }).c,
      siddhars: (db.prepare('SELECT COUNT(*) as c FROM siddhar_profiles').get() as { c: number }).c,
      youtubeVideos: (db.prepare('SELECT COUNT(*) as c FROM youtube_videos').get() as { c: number }).c,
      users: (db.prepare('SELECT COUNT(*) as c FROM users').get() as { c: number }).c,
    };
    res.json({ counts });
  });

  // Image Upload Endpoint (safe base64 JSON upload confined to UPLOADS_DIR)
  router.post('/admin/upload', requireAdminAuth, (req, res) => {
    const mimeType = sanitizeText(req.body?.mimeType, 60).toLowerCase();
    const rawName = sanitizeText(req.body?.filename, 120) || 'image';
    let dataBase64 = typeof req.body?.dataBase64 === 'string' ? req.body.dataBase64.trim() : '';

    const dataUriMatch = dataBase64.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
    const resolvedMime = dataUriMatch ? dataUriMatch[1].toLowerCase() : mimeType;
    if (dataUriMatch) {
      dataBase64 = dataUriMatch[2];
    }

    const ext = ALLOWED_IMAGE_MIME_TO_EXT[resolvedMime];
    if (!ext) {
      res.status(400).json({ error: 'Only PNG, JPG, WEBP, or GIF images are allowed.' });
      return;
    }

    const buffer = Buffer.from(dataBase64, 'base64');
    if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
      res.status(400).json({ error: 'Uploaded image must be non-empty and under 3 MB.' });
      return;
    }

    const stem = rawName.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 40) || 'upload';
    const finalName = `${stem}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
    const targetPath = safeResolveUploadPath(UPLOADS_DIR, finalName);
    if (!targetPath) {
      res.status(400).json({ error: 'Invalid upload filename.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ url: `/uploads/${finalName}` });
  });

  // Categories CRUD (Daily Updates)
  router.get('/admin/categories', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM categories ORDER BY sort_order ASC, created_at ASC')
      .all() as Array<Record<string, unknown>>;
    res.json({
      categories: rows.map((r) => ({
        id: String(r.id),
        section: String(r.section),
        slug: String(r.slug),
        nameTa: String(r.name_ta),
        nameEn: String(r.name_en),
        sortOrder: Number(r.sort_order || 0),
        isActive: Number(r.is_active) === 1,
      })),
    });
  });

  router.post('/admin/categories', requireAdminAuth, (req, res) => {
    const nameTa = sanitizeText(req.body?.nameTa, 80);
    const nameEn = sanitizeText(req.body?.nameEn, 80) || nameTa;
    if (!nameTa) {
      res.status(400).json({ error: 'Category name is required.' });
      return;
    }
    if (isRemovedDailyCategory(nameTa) || isRemovedDailyCategory(nameEn)) {
      res.status(400).json({ error: 'This removed category name cannot be added.' });
      return;
    }
    const id = `cat-${crypto.randomUUID().slice(0, 8)}`;
    const slug = (nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || id) + '-' + crypto.randomBytes(2).toString('hex');
    const sortOrder = Number(req.body?.sortOrder || 10);
    db.prepare(
      `INSERT INTO categories (id, section, slug, name_ta, name_en, sort_order, is_active, created_at)
       VALUES (?, 'daily_updates', ?, ?, ?, ?, 1, ?)`
    ).run(id, slug, nameTa, nameEn, sortOrder, new Date().toISOString());
    res.status(201).json({ id, slug, nameTa, nameEn, sortOrder, isActive: true });
  });

  router.delete('/admin/categories/:id', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    res.json({ ok: true });
  });

  // Daily Updates CRUD
  router.get('/admin/daily-updates', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM daily_updates ORDER BY sort_order ASC, datetime(created_at) DESC')
      .all() as Array<Record<string, unknown>>;
    res.json({ dailyUpdates: rows.map(mapDailyUpdateRow) });
  });

  router.post('/admin/daily-updates', requireAdminAuth, (req, res) => {
    const titleTa = sanitizeText(req.body?.titleTa, 120);
    const title = sanitizeText(req.body?.title, 120) || titleTa;
    const categoryId = sanitizeText(req.body?.categoryId, 80) || 'cat-sadhana';
    const categoryTa = sanitizeText(req.body?.categoryTa, 80);
    const category = sanitizeText(req.body?.category, 80) || categoryTa;
    const summaryTa = sanitizeText(req.body?.summaryTa, 600);
    const summary = sanitizeText(req.body?.summary, 600) || summaryTa;
    const detailsTa = sanitizeText(req.body?.detailsTa, 3000);
    const details = sanitizeText(req.body?.details, 3000) || detailsTa;
    const highlightTa = sanitizeText(req.body?.highlightTextTa, 80);
    const highlightEn = sanitizeText(req.body?.highlightText, 80);
    const iconName = sanitizeText(req.body?.iconName, 40) || 'Sparkles';
    const imageUrl = sanitizeText(req.body?.imageUrl, 500);

    if (!titleTa || !summaryTa) {
      res.status(400).json({ error: 'Title and summary are required.' });
      return;
    }
    if (
      isRemovedDailyCategory(titleTa) ||
      isRemovedDailyCategory(categoryTa) ||
      isRemovedDailyCategory(title) ||
      isRemovedDailyCategory(category)
    ) {
      res.status(400).json({ error: 'The removed Daily Updates categories cannot be used.' });
      return;
    }
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }

    const catRow = db
      .prepare('SELECT id, name_ta, name_en FROM categories WHERE id = ?')
      .get(categoryId) as { id: string; name_ta: string; name_en: string } | undefined;

    const id = `upd-${crypto.randomUUID().slice(0, 8)}`;
    const now = new Date().toISOString();
    const sortOrder = Number(req.body?.sortOrder ?? 10);
    const isPublishedFlag = req.body?.isPublished === false ? 0 : 1;

    db.prepare(
      `INSERT INTO daily_updates (
        id, category_id, title_en, title_ta, category_en, category_ta,
        summary_en, summary_ta, details_en, details_ta, highlight_en, highlight_ta,
        icon_name, image_url, sort_order, is_published, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      catRow?.id || categoryId,
      title,
      titleTa,
      category || catRow?.name_en || 'Daily Guidance',
      categoryTa || catRow?.name_ta || 'ஆன்மீக தகவல்',
      summary,
      summaryTa,
      details,
      detailsTa,
      highlightEn,
      highlightTa,
      iconName,
      imageUrl,
      sortOrder,
      isPublishedFlag,
      now,
      now
    );

    const created = db.prepare('SELECT * FROM daily_updates WHERE id = ?').get(id) as Record<string, unknown>;
    res.status(201).json({ dailyUpdate: mapDailyUpdateRow(created) });
  });

  router.put('/admin/daily-updates/:id', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const existing = db.prepare('SELECT * FROM daily_updates WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Daily update not found.' });
      return;
    }

    const titleTa = sanitizeText(req.body?.titleTa, 120) || String(existing.title_ta);
    const title = sanitizeText(req.body?.title, 120) || String(existing.title_en);
    const categoryId = sanitizeText(req.body?.categoryId, 80) || String(existing.category_id);
    const categoryTa = sanitizeText(req.body?.categoryTa, 80) || String(existing.category_ta);
    const category = sanitizeText(req.body?.category, 80) || String(existing.category_en);
    const summaryTa = sanitizeText(req.body?.summaryTa, 600);
    const summary = sanitizeText(req.body?.summary, 600) || summaryTa;
    const detailsTa = sanitizeText(req.body?.detailsTa, 3000);
    const details = sanitizeText(req.body?.details, 3000) || detailsTa;
    const highlightTa = sanitizeText(req.body?.highlightTextTa, 80);
    const highlightEn = sanitizeText(req.body?.highlightText, 80);
    const iconName = sanitizeText(req.body?.iconName, 40) || String(existing.icon_name);
    const imageUrl = sanitizeText(req.body?.imageUrl, 500);

    if (
      isRemovedDailyCategory(titleTa) ||
      isRemovedDailyCategory(categoryTa) ||
      isRemovedDailyCategory(title) ||
      isRemovedDailyCategory(category)
    ) {
      res.status(400).json({ error: 'The removed Daily Updates categories cannot be used.' });
      return;
    }
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }

    const now = new Date().toISOString();
    db.prepare(
      `UPDATE daily_updates SET
        category_id = ?, title_en = ?, title_ta = ?, category_en = ?, category_ta = ?,
        summary_en = ?, summary_ta = ?, details_en = ?, details_ta = ?,
        highlight_en = ?, highlight_ta = ?, icon_name = ?, image_url = ?,
        sort_order = ?, is_published = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      categoryId,
      title,
      titleTa,
      category,
      categoryTa,
      summary,
      summaryTa,
      details,
      detailsTa,
      highlightEn,
      highlightTa,
      iconName,
      imageUrl,
      Number(req.body?.sortOrder ?? existing.sort_order ?? 0),
      req.body?.isPublished === false ? 0 : 1,
      now,
      id
    );

    const updated = db.prepare('SELECT * FROM daily_updates WHERE id = ?').get(id) as Record<string, unknown>;
    res.json({ dailyUpdate: mapDailyUpdateRow(updated) });
  });

  router.delete('/admin/daily-updates/:id', requireAdminAuth, (req, res) => {
    db.prepare('DELETE FROM daily_updates WHERE id = ?').run(sanitizeText(req.params.id, 80));
    res.json({ ok: true });
  });

  // Festivals & Vratas CRUD
  router.get('/admin/festivals', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM festivals ORDER BY sort_order ASC, datetime(created_at) ASC')
      .all() as Array<Record<string, unknown>>;
    res.json({ festivals: rows.map(mapFestivalRow) });
  });

  router.post('/admin/festivals', requireAdminAuth, (req, res) => {
    const nameTa = sanitizeText(req.body?.nameTa, 120);
    const name = sanitizeText(req.body?.name, 120) || nameTa;
    const tamilMonth = sanitizeText(req.body?.tamilMonth, 80);
    const gregorianDate = sanitizeText(req.body?.gregorianDate, 80);
    const imageUrl = sanitizeText(req.body?.imageUrl, 500);
    if (!nameTa || !gregorianDate) {
      res.status(400).json({ error: 'Festival name and date are required.' });
      return;
    }
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }

    const id = `fest-${crypto.randomUUID().slice(0, 8)}`;
    const now = new Date().toISOString();
    const isPublishedFlag = req.body?.isPublished === false ? 0 : 1;
    db.prepare(
      `INSERT INTO festivals (
        id, name_en, name_ta, tamil_month, gregorian_date, day_en, day_ta,
        importance_en, importance_ta, traditional_importance_en, traditional_importance_ta,
        rituals_en, rituals_ta, relevant_info_en, relevant_info_ta, image_url,
        sort_order, is_published, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      name,
      nameTa,
      tamilMonth,
      gregorianDate,
      sanitizeText(req.body?.dayEn, 160),
      sanitizeText(req.body?.dayTa, 160),
      sanitizeText(req.body?.importance, 1000) || sanitizeText(req.body?.importanceTa, 1000),
      sanitizeText(req.body?.importanceTa, 1000),
      sanitizeText(req.body?.traditionalImportanceEn, 1500) || sanitizeText(req.body?.traditionalImportanceTa, 1500),
      sanitizeText(req.body?.traditionalImportanceTa, 1500),
      sanitizeText(req.body?.rituals, 1500) || sanitizeText(req.body?.ritualsTa, 1500),
      sanitizeText(req.body?.ritualsTa, 1500),
      sanitizeText(req.body?.relevantInfoEn, 1500) || sanitizeText(req.body?.relevantInfoTa, 1500),
      sanitizeText(req.body?.relevantInfoTa, 1500),
      imageUrl,
      Number(req.body?.sortOrder ?? 10),
      isPublishedFlag,
      now,
      now
    );

    const created = db.prepare('SELECT * FROM festivals WHERE id = ?').get(id) as Record<string, unknown>;
    res.status(201).json({ festival: mapFestivalRow(created) });
  });

  router.put('/admin/festivals/:id', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const existing = db.prepare('SELECT * FROM festivals WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Festival not found.' });
      return;
    }

    const nameTa = sanitizeText(req.body?.nameTa, 120) || String(existing.name_ta);
    const name = sanitizeText(req.body?.name, 120) || nameTa;
    const imageUrl = req.body?.imageUrl === undefined
      ? String(existing.image_url || '')
      : sanitizeText(req.body?.imageUrl, 500);
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }
    const now = new Date().toISOString();

    db.prepare(
      `UPDATE festivals SET
        name_en = ?, name_ta = ?, tamil_month = ?, gregorian_date = ?,
        day_en = ?, day_ta = ?, importance_en = ?, importance_ta = ?,
        traditional_importance_en = ?, traditional_importance_ta = ?,
        rituals_en = ?, rituals_ta = ?, relevant_info_en = ?, relevant_info_ta = ?,
        image_url = ?, sort_order = ?, is_published = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      name,
      nameTa,
      sanitizeText(req.body?.tamilMonth, 80),
      sanitizeText(req.body?.gregorianDate, 80),
      sanitizeText(req.body?.dayEn, 160),
      sanitizeText(req.body?.dayTa, 160),
      sanitizeText(req.body?.importance, 1000) || sanitizeText(req.body?.importanceTa, 1000),
      sanitizeText(req.body?.importanceTa, 1000),
      sanitizeText(req.body?.traditionalImportanceEn, 1500) || sanitizeText(req.body?.traditionalImportanceTa, 1500),
      sanitizeText(req.body?.traditionalImportanceTa, 1500),
      sanitizeText(req.body?.rituals, 1500) || sanitizeText(req.body?.ritualsTa, 1500),
      sanitizeText(req.body?.ritualsTa, 1500),
      sanitizeText(req.body?.relevantInfoEn, 1500) || sanitizeText(req.body?.relevantInfoTa, 1500),
      sanitizeText(req.body?.relevantInfoTa, 1500),
      imageUrl,
      Number(req.body?.sortOrder ?? existing.sort_order ?? 0),
      req.body?.isPublished === false ? 0 : 1,
      now,
      id
    );

    const updated = db.prepare('SELECT * FROM festivals WHERE id = ?').get(id) as Record<string, unknown>;
    res.json({ festival: mapFestivalRow(updated) });
  });

  router.delete('/admin/festivals/:id', requireAdminAuth, (req, res) => {
    db.prepare('DELETE FROM festivals WHERE id = ?').run(sanitizeText(req.params.id, 80));
    res.json({ ok: true });
  });

  // Aanmeegathagavalar Speakers CRUD
  router.get('/admin/aanmeegathagavalar', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM aanmeegathagavalar ORDER BY display_order ASC, datetime(created_at) ASC')
      .all() as Array<Record<string, unknown>>;
    res.json({ speakers: rows.map(mapSpeakerRow) });
  });

  router.post('/admin/aanmeegathagavalar', requireAdminAuth, (req, res) => {
    const nameTa = sanitizeText(req.body?.nameTa, 120);
    const nameEn = sanitizeText(req.body?.nameEn, 120) || nameTa;
    const portrait = sanitizeText(req.body?.portrait, 500);
    if (!nameTa || !portrait) {
      res.status(400).json({ error: 'Speaker name and portrait image are required.' });
      return;
    }
    if (!isSafeUrl(portrait)) {
      res.status(400).json({ error: 'Invalid portrait URL.' });
      return;
    }

    const id = `speaker-${crypto.randomUUID().slice(0, 8)}`;
    const now = new Date().toISOString();
    const galleryPhotos = Array.isArray(req.body?.galleryPhotos) ? req.body.galleryPhotos : [];

    db.prepare(
      `INSERT INTO aanmeegathagavalar (
        id, name_ta, name_en, designation_ta, designation_en, city_ta, city_en,
        experience_ta, experience_en, short_intro_ta, short_intro_en,
        full_bio_ta, full_bio_en, spiritual_background_ta, spiritual_background_en,
        spiritual_activities_ta, spiritual_activities_en, contributions_ta, contributions_en,
        related_events_ta, related_events_en, knowledge_category,
        knowledge_areas_ta_json, knowledge_areas_en_json,
        featured_topics_ta_json, featured_topics_en_json,
        portrait_url, gallery_json, display_order, is_demo, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      nameTa,
      nameEn,
      sanitizeText(req.body?.designationTa, 80) || 'ஆன்மீகத் தகவலாளர்',
      sanitizeText(req.body?.designationEn, 80) || 'Aanmeega Thagavalar',
      sanitizeText(req.body?.cityTa, 80),
      sanitizeText(req.body?.cityEn, 80),
      sanitizeText(req.body?.experienceLabelTa, 80),
      sanitizeText(req.body?.experienceLabelEn, 80),
      sanitizeText(req.body?.shortIntroTa, 500),
      sanitizeText(req.body?.shortIntroEn, 500) || sanitizeText(req.body?.shortIntroTa, 500),
      sanitizeText(req.body?.fullBioTa, 3000),
      sanitizeText(req.body?.fullBioEn, 3000),
      sanitizeText(req.body?.spiritualBackgroundTa, 1000),
      sanitizeText(req.body?.spiritualBackgroundEn, 1000),
      sanitizeText(req.body?.spiritualActivitiesTa, 2000),
      sanitizeText(req.body?.spiritualActivitiesEn, 2000),
      sanitizeText(req.body?.contributionsTa, 2000),
      sanitizeText(req.body?.contributionsEn, 2000),
      sanitizeText(req.body?.relatedEventsTa, 2000),
      sanitizeText(req.body?.relatedEventsEn, 2000),
      sanitizeText(req.body?.knowledgeCategory, 40) || 'spiritual-discourse',
      JSON.stringify(sanitizeStringArray(req.body?.knowledgeAreasTa)),
      JSON.stringify(sanitizeStringArray(req.body?.knowledgeAreasEn)),
      JSON.stringify(sanitizeStringArray(req.body?.featuredTopicsTa)),
      JSON.stringify(sanitizeStringArray(req.body?.featuredTopicsEn)),
      portrait,
      JSON.stringify(galleryPhotos),
      Number(req.body?.displayOrder ?? 20),
      req.body?.isDemo ? 1 : 0,
      now,
      now
    );

    const created = db.prepare('SELECT * FROM aanmeegathagavalar WHERE id = ?').get(id) as Record<string, unknown>;
    res.status(201).json({ speaker: mapSpeakerRow(created) });
  });

  router.put('/admin/aanmeegathagavalar/:id', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const existing = db.prepare('SELECT * FROM aanmeegathagavalar WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Speaker profile not found.' });
      return;
    }

    const portrait = sanitizeText(req.body?.portrait, 500) || String(existing.portrait_url);
    if (!isSafeUrl(portrait)) {
      res.status(400).json({ error: 'Invalid portrait URL.' });
      return;
    }

    const galleryPhotos = Array.isArray(req.body?.galleryPhotos)
      ? req.body.galleryPhotos
      : JSON.parse(String(existing.gallery_json || '[]'));

    const now = new Date().toISOString();
    db.prepare(
      `UPDATE aanmeegathagavalar SET
        name_ta = ?, name_en = ?, designation_ta = ?, designation_en = ?,
        city_ta = ?, city_en = ?, experience_ta = ?, experience_en = ?,
        short_intro_ta = ?, short_intro_en = ?, full_bio_ta = ?, full_bio_en = ?,
        spiritual_background_ta = ?, spiritual_background_en = ?,
        spiritual_activities_ta = ?, spiritual_activities_en = ?,
        contributions_ta = ?, contributions_en = ?, related_events_ta = ?, related_events_en = ?,
        knowledge_category = ?, knowledge_areas_ta_json = ?, knowledge_areas_en_json = ?,
        featured_topics_ta_json = ?, featured_topics_en_json = ?,
        portrait_url = ?, gallery_json = ?, display_order = ?, is_demo = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      sanitizeText(req.body?.nameTa, 120) || String(existing.name_ta),
      sanitizeText(req.body?.nameEn, 120) || String(existing.name_en),
      sanitizeText(req.body?.designationTa, 80) || 'ஆன்மீகத் தகவலாளர்',
      sanitizeText(req.body?.designationEn, 80) || 'Aanmeega Thagavalar',
      sanitizeText(req.body?.cityTa, 80),
      sanitizeText(req.body?.cityEn, 80),
      sanitizeText(req.body?.experienceLabelTa, 80),
      sanitizeText(req.body?.experienceLabelEn, 80),
      sanitizeText(req.body?.shortIntroTa, 500),
      sanitizeText(req.body?.shortIntroEn, 500) || sanitizeText(req.body?.shortIntroTa, 500),
      sanitizeText(req.body?.fullBioTa, 3000),
      sanitizeText(req.body?.fullBioEn, 3000),
      sanitizeText(req.body?.spiritualBackgroundTa, 1000),
      sanitizeText(req.body?.spiritualBackgroundEn, 1000),
      sanitizeText(req.body?.spiritualActivitiesTa, 2000),
      sanitizeText(req.body?.spiritualActivitiesEn, 2000),
      sanitizeText(req.body?.contributionsTa, 2000),
      sanitizeText(req.body?.contributionsEn, 2000),
      sanitizeText(req.body?.relatedEventsTa, 2000),
      sanitizeText(req.body?.relatedEventsEn, 2000),
      sanitizeText(req.body?.knowledgeCategory, 40) || String(existing.knowledge_category),
      JSON.stringify(
        Array.isArray(req.body?.knowledgeAreasTa)
          ? sanitizeStringArray(req.body.knowledgeAreasTa)
          : JSON.parse(String(existing.knowledge_areas_ta_json || '[]'))
      ),
      JSON.stringify(
        Array.isArray(req.body?.knowledgeAreasEn)
          ? sanitizeStringArray(req.body.knowledgeAreasEn)
          : JSON.parse(String(existing.knowledge_areas_en_json || '[]'))
      ),
      JSON.stringify(
        Array.isArray(req.body?.featuredTopicsTa)
          ? sanitizeStringArray(req.body.featuredTopicsTa)
          : JSON.parse(String(existing.featured_topics_ta_json || '[]'))
      ),
      JSON.stringify(
        Array.isArray(req.body?.featuredTopicsEn)
          ? sanitizeStringArray(req.body.featuredTopicsEn)
          : JSON.parse(String(existing.featured_topics_en_json || '[]'))
      ),
      portrait,
      JSON.stringify(galleryPhotos),
      Number(req.body?.displayOrder ?? existing.display_order ?? 0),
      req.body?.isDemo ? 1 : 0,
      now,
      id
    );

    const updated = db.prepare('SELECT * FROM aanmeegathagavalar WHERE id = ?').get(id) as Record<string, unknown>;
    res.json({ speaker: mapSpeakerRow(updated) });
  });

  router.delete('/admin/aanmeegathagavalar/:id', requireAdminAuth, (req, res) => {
    db.prepare('DELETE FROM aanmeegathagavalar WHERE id = ?').run(sanitizeText(req.params.id, 80));
    res.json({ ok: true });
  });

  // Siddhar Profiles CRUD (Admin-only instead of public mutation)
  router.get('/admin/siddhars', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM siddhar_profiles ORDER BY sort_order ASC, name_ta ASC')
      .all() as Array<Record<string, unknown>>;
    res.json({ siddhars: rows.map(mapSiddharRow) });
  });

  router.put('/admin/siddhars/:id', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const nameTa = sanitizeText(req.body?.nameTa, 120);
    const nameEn = sanitizeText(req.body?.nameEn, 120) || nameTa;
    const imageUrl = sanitizeText(req.body?.imageUrl, 500);
    if (!nameTa) {
      res.status(400).json({ error: 'Siddhar name is required.' });
      return;
    }
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }

    const now = new Date().toISOString();
    const existing = db.prepare('SELECT id FROM siddhar_profiles WHERE id = ?').get(id);
    if (!existing) {
      db.prepare(
        `INSERT INTO siddhar_profiles (
          id, name_ta, name_en, image_url, introduction_ta, introduction_en,
          spiritual_background_ta, spiritual_background_en, worship_info_ta, worship_info_en,
          related_content_ta, related_content_en, is_default, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 10, ?)`
      ).run(
        id,
        nameTa,
        nameEn,
        imageUrl,
        sanitizeText(req.body?.introductionTa, 2000),
        sanitizeText(req.body?.introductionEn, 2000),
        sanitizeText(req.body?.spiritualBackgroundTa, 2000),
        sanitizeText(req.body?.spiritualBackgroundEn, 2000),
        sanitizeText(req.body?.worshipInfoTa, 2000),
        sanitizeText(req.body?.worshipInfoEn, 2000),
        sanitizeText(req.body?.relatedContentTa, 2000),
        sanitizeText(req.body?.relatedContentEn, 2000),
        now
      );
    } else {
      db.prepare(
        `UPDATE siddhar_profiles SET
          name_ta = ?, name_en = ?, image_url = ?,
          introduction_ta = ?, introduction_en = ?,
          spiritual_background_ta = ?, spiritual_background_en = ?,
          worship_info_ta = ?, worship_info_en = ?,
          related_content_ta = ?, related_content_en = ?,
          updated_at = ?
         WHERE id = ?`
      ).run(
        nameTa,
        nameEn,
        imageUrl,
        sanitizeText(req.body?.introductionTa, 2000),
        sanitizeText(req.body?.introductionEn, 2000),
        sanitizeText(req.body?.spiritualBackgroundTa, 2000),
        sanitizeText(req.body?.spiritualBackgroundEn, 2000),
        sanitizeText(req.body?.worshipInfoTa, 2000),
        sanitizeText(req.body?.worshipInfoEn, 2000),
        sanitizeText(req.body?.relatedContentTa, 2000),
        sanitizeText(req.body?.relatedContentEn, 2000),
        now,
        id
      );
    }

    const row = db.prepare('SELECT * FROM siddhar_profiles WHERE id = ?').get(id) as Record<string, unknown>;
    res.json({ siddhar: mapSiddharRow(row) });
  });

  router.delete('/admin/siddhars/:id', requireAdminAuth, (req, res) => {
    db.prepare('DELETE FROM siddhar_profiles WHERE id = ? AND is_default = 0').run(
      sanitizeText(req.params.id, 80)
    );
    res.json({ ok: true });
  });

  // Website Content Management
  router.get('/admin/website-content', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare('SELECT key, label, value_ta, value_en, image_url, updated_at FROM website_content ORDER BY key ASC')
      .all() as Array<Record<string, unknown>>;
    res.json({
      items: rows.map((r) => ({
        key: String(r.key),
        label: String(r.label),
        valueTa: String(r.value_ta || ''),
        valueEn: String(r.value_en || ''),
        imageUrl: String(r.image_url || ''),
        updatedAt: String(r.updated_at || ''),
      })),
    });
  });

  router.put('/admin/website-content/:key', requireAdminAuth, (req, res) => {
    const key = sanitizeText(req.params.key, 80);
    const existing = db.prepare('SELECT * FROM website_content WHERE key = ?').get(key) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Content block not found.' });
      return;
    }

    let valueTa = sanitizeText(req.body?.valueTa, 4000);
    let valueEn = sanitizeText(req.body?.valueEn, 4000);
    const imageUrl = sanitizeText(req.body?.imageUrl, 500);
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }
    if (key === 'pandits_category_title') {
      valueTa = sanitizePanditsHeading(valueTa);
      valueEn = sanitizePanditsHeading(valueEn);
    }

    const now = new Date().toISOString();
    db.prepare(
      `UPDATE website_content SET value_ta = ?, value_en = ?, image_url = ?, updated_at = ? WHERE key = ?`
    ).run(valueTa, valueEn, imageUrl, now, key);

    res.json({
      item: {
        key,
        label: String(existing.label),
        valueTa,
        valueEn,
        imageUrl,
        updatedAt: now,
      },
    });
  });

  // YouTube Admin Settings & Manual Refresh
  router.get('/admin/youtube', requireAdminAuth, (_req, res) => {
    const settings = getYouTubeSettings();
    const videos = getStoredYouTubeVideos(20);
    res.json({
      settings: {
        channelHandle: settings.channel_handle,
        channelId: settings.channel_id,
        channelUrl: settings.channel_url,
        subscribeUrl: settings.subscribe_url,
        channelName: settings.channel_name,
        displayLimit: settings.display_limit,
        autoSync: settings.auto_sync === 1,
        lastSyncedAt: settings.last_synced_at,
      },
      videos,
    });
  });

  router.put('/admin/youtube', requireAdminAuth, async (req, res) => {
    const current = getYouTubeSettings();
    const rawUrl = sanitizeText(req.body?.channelUrl, 240) || current.channel_url;
    const safeUrl = normalizeYouTubeChannelUrl(rawUrl);
    if (!safeUrl) {
      res.status(400).json({ error: 'Please provide a valid YouTube channel URL.' });
      return;
    }

    const displayLimit = Math.min(Math.max(Number(req.body?.displayLimit ?? current.display_limit), 1), 15);
    const channelHandle = sanitizeText(req.body?.channelHandle, 80) || current.channel_handle;
    const channelName = sanitizeText(req.body?.channelName, 80) || current.channel_name;
    const subscribeUrl = safeUrl.includes('?') ? safeUrl : `${safeUrl}?sub_confirmation=1`;
    const resolvedChannelId = await resolveChannelIdFromUrl(safeUrl, current.channel_id);

    db.prepare(
      `UPDATE youtube_settings SET
        channel_handle = ?, channel_id = ?, channel_url = ?, subscribe_url = ?,
        channel_name = ?, display_limit = ?, auto_sync = ?
       WHERE id = 'default'`
    ).run(
      channelHandle,
      resolvedChannelId,
      safeUrl,
      subscribeUrl,
      channelName,
      displayLimit,
      req.body?.autoSync === false ? 0 : 1
    );

    const refreshed = await syncYouTubeVideos(true);
    res.json({
      settings: getYouTubeSettings(),
      videos: refreshed.videos,
      source: refreshed.source,
    });
  });

  router.post('/admin/youtube/refresh', requireAdminAuth, async (_req, res) => {
    const result = await syncYouTubeVideos(true);
    res.json({
      synced: result.synced,
      source: result.source,
      error: result.error,
      videos: result.videos,
      lastSyncedAt: getYouTubeSettings().last_synced_at,
    });
  });

  // Registered Users Management (Admin-only, read/status/delete — never expose password hashes)
  router.get('/admin/users', requireAdminAuth, (_req, res) => {
    const rows = db
      .prepare(
        `SELECT id, full_name, username, mobile, email, is_verified, is_active, created_at
         FROM users ORDER BY datetime(created_at) DESC`
      )
      .all() as Array<Record<string, unknown>>;

    res.json({
      users: rows.map((u) => ({
        id: String(u.id),
        fullName: String(u.full_name),
        username: String(u.username),
        mobile: String(u.mobile),
        email: String(u.email),
        isVerified: Number(u.is_verified) === 1,
        isActive: Number(u.is_active) === 1,
        createdAt: String(u.created_at),
      })),
    });
  });

  router.patch('/admin/users/:id/status', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const isActive = req.body?.isActive === false ? 0 : 1;
    db.prepare('UPDATE users SET is_active = ?, updated_at = ? WHERE id = ?').run(
      isActive,
      new Date().toISOString(),
      id
    );
    if (isActive === 0) {
      db.prepare("DELETE FROM sessions WHERE role = 'customer' AND subject_id = ?").run(id);
    }
    res.json({ ok: true, isActive: isActive === 1 });
  });

  router.delete('/admin/users/:id', requireAdminAuth, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    db.prepare("DELETE FROM sessions WHERE role = 'customer' AND subject_id = ?").run(id);
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.json({ ok: true });
  });

  return router;
}

export function createBaseApp(): express.Application {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '5mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));
  app.use('/api', createApiRouter());
  return app;
}
