import { db } from './db.ts';

export interface YouTubeSettingsRow {
  id: string;
  channel_handle: string;
  channel_id: string;
  channel_url: string;
  subscribe_url: string;
  channel_name: string;
  display_limit: number;
  auto_sync: number;
  last_synced_at: string | null;
}

export interface YouTubeVideoRow {
  video_id: string;
  title: string;
  title_ta: string;
  category: string;
  duration: string;
  views_label: string;
  thumbnail_url: string;
  video_url: string;
  embed_url: string;
  published_at: string;
  description: string;
  updated_at: string;
}

const DEFAULT_CHANNEL_ID = 'UCYM0TMO3RF6X9tOUCVfHwKQ';
const DEFAULT_CHANNEL_URL = 'https://www.youtube.com/@ASKAANMEEGAM';

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function isAllowedYouTubeHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    lower === 'youtube.com' ||
    lower === 'www.youtube.com' ||
    lower === 'm.youtube.com' ||
    lower === 'www.googleapis.com'
  );
}

export function normalizeYouTubeChannelUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!isAllowedYouTubeHost(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function resolveChannelIdFromUrl(
  channelUrl: string,
  fallbackChannelId = DEFAULT_CHANNEL_ID
): Promise<string> {
  const safeUrl = normalizeYouTubeChannelUrl(channelUrl);
  if (!safeUrl) return fallbackChannelId;

  const parsed = new URL(safeUrl);
  const directMatch = parsed.pathname.match(/\/channel\/(UC[a-zA-Z0-9_-]{20,})/);
  if (directMatch) return directMatch[1];

  try {
    const response = await fetch(safeUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; AskAanmeegam/1.0)',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return fallbackChannelId;
    const html = await response.text();
    const idMatch =
      html.match(/"channelId":"(UC[a-zA-Z0-9_-]{20,})"/) ||
      html.match(/channel_id=(UC[a-zA-Z0-9_-]{20,})/);
    return idMatch ? idMatch[1] : fallbackChannelId;
  } catch {
    return fallbackChannelId;
  }
}

function parseIsoDurationToReadable(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 'Video';
  const h = Number(match[1] || 0);
  const m = Number(match[2] || 0);
  const s = Number(match[3] || 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
  return `${pad(m)}:${pad(s)}`;
}

async function fetchViaYouTubeDataApi(
  channelId: string,
  apiKey: string,
  maxResults: number
): Promise<YouTubeVideoRow[]> {
  const channelRes = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&id=${encodeURIComponent(
      channelId
    )}&key=${encodeURIComponent(apiKey)}`,
    { signal: AbortSignal.timeout(7000) }
  );
  if (!channelRes.ok) {
    throw new Error(`YouTube API channels failed: ${channelRes.status}`);
  }
  const channelJson = (await channelRes.json()) as {
    items?: Array<{
      contentDetails?: { relatedPlaylists?: { uploads?: string } };
    }>;
  };
  const uploadsId = channelJson.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsId) throw new Error('No uploads playlist found');

  const itemsRes = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=${Math.min(
      Math.max(maxResults, 1),
      20
    )}&playlistId=${encodeURIComponent(uploadsId)}&key=${encodeURIComponent(apiKey)}`,
    { signal: AbortSignal.timeout(7000) }
  );
  if (!itemsRes.ok) {
    throw new Error(`YouTube API playlistItems failed: ${itemsRes.status}`);
  }
  const itemsJson = (await itemsRes.json()) as {
    items?: Array<{
      contentDetails?: { videoId?: string; videoPublishedAt?: string };
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
      };
    }>;
  };
  const rawItems = itemsJson.items || [];
  const ids = rawItems
    .map((item) => item.contentDetails?.videoId)
    .filter((id): id is string => Boolean(id));
  if (ids.length === 0) return [];

  const detailsRes = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics&id=${encodeURIComponent(
      ids.join(',')
    )}&key=${encodeURIComponent(apiKey)}`,
    { signal: AbortSignal.timeout(7000) }
  );
  const detailsMap = new Map<string, { duration: string; views: string }>();
  if (detailsRes.ok) {
    const detailsJson = (await detailsRes.json()) as {
      items?: Array<{
        id: string;
        contentDetails?: { duration?: string };
        statistics?: { viewCount?: string };
      }>;
    };
    for (const v of detailsJson.items || []) {
      const viewsNum = Number(v.statistics?.viewCount || 0);
      const viewsLabel =
        viewsNum >= 1000
          ? `${(viewsNum / 1000).toFixed(1).replace(/\.0$/, '')}K views`
          : viewsNum > 0
          ? `${viewsNum} views`
          : 'YouTube';
      detailsMap.set(v.id, {
        duration: v.contentDetails?.duration
          ? parseIsoDurationToReadable(v.contentDetails.duration)
          : 'Video',
        views: viewsLabel,
      });
    }
  }

  const now = new Date().toISOString();
  return rawItems
    .map((item) => {
      const videoId = item.contentDetails?.videoId;
      if (!videoId) return null;
      const title = item.snippet?.title?.trim() || 'Ask Aanmeegam Video';
      const detail = detailsMap.get(videoId);
      const publishedAt =
        item.contentDetails?.videoPublishedAt || item.snippet?.publishedAt || now;
      const thumb =
        item.snippet?.thumbnails?.high?.url ||
        item.snippet?.thumbnails?.medium?.url ||
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      return {
        video_id: videoId,
        title,
        title_ta: title,
        category: title.toLowerCase().includes('#shorts') ? 'reel' : 'video',
        duration: detail?.duration || 'Video',
        views_label: detail?.views || 'YouTube',
        thumbnail_url: thumb,
        video_url: `https://www.youtube.com/watch?v=${videoId}`,
        embed_url: `https://www.youtube.com/embed/${videoId}`,
        published_at: publishedAt,
        description: (item.snippet?.description || '').slice(0, 600),
        updated_at: now,
      };
    })
    .filter((v): v is YouTubeVideoRow => v !== null);
}

async function fetchViaAtomFeed(
  channelId: string,
  maxResults: number
): Promise<YouTubeVideoRow[]> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(
    channelId
  )}`;
  const res = await fetch(feedUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; AskAanmeegam/1.0)',
      Accept: 'application/atom+xml,application/xml,text/xml',
    },
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) {
    throw new Error(`YouTube RSS feed failed: ${res.status}`);
  }
  const xml = await res.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  const now = new Date().toISOString();

  const parsed: YouTubeVideoRow[] = [];
  for (const entry of entries.slice(0, Math.min(Math.max(maxResults, 1), 15))) {
    const videoIdMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([^<]*)<\/title>/);
    const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
    const linkMatch = entry.match(/<link rel="alternate" href="([^"]+)"/);
    const thumbMatch = entry.match(/<media:thumbnail url="([^"]+)"/);
    const descMatch = entry.match(/<media:description>([\s\S]*?)<\/media:description>/);
    const viewsMatch = entry.match(/<media:statistics views="(\d+)"/);

    const videoId = videoIdMatch?.[1]?.trim();
    if (!videoId) continue;

    const rawTitle = decodeXmlEntities(titleMatch?.[1]?.trim() || 'ASKஆன்மீகம் Video');
    const publishedAt = publishedMatch?.[1]?.trim() || now;
    const rawLink = linkMatch?.[1]?.trim() || `https://www.youtube.com/watch?v=${videoId}`;
    const isShort = rawLink.includes('/shorts/') || rawTitle.toLowerCase().includes('#shorts');
    const viewCount = Number(viewsMatch?.[1] || 0);
    const viewsLabel =
      viewCount >= 100000
        ? `${Math.round(viewCount / 1000)}K views`
        : viewCount >= 1000
        ? `${(viewCount / 1000).toFixed(1).replace(/\.0$/, '')}K views`
        : viewCount > 0
        ? `${viewCount} views`
        : 'ASKஆன்மீகம்';

    parsed.push({
      video_id: videoId,
      title: rawTitle,
      title_ta: rawTitle,
      category: isShort ? 'reel' : 'video',
      duration: isShort ? 'Short' : 'Video',
      views_label: viewsLabel,
      thumbnail_url: thumbMatch?.[1]?.trim() || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      video_url: `https://www.youtube.com/watch?v=${videoId}`,
      embed_url: `https://www.youtube.com/embed/${videoId}`,
      published_at: publishedAt,
      description: decodeXmlEntities(descMatch?.[1]?.trim() || '').slice(0, 600),
      updated_at: now,
    });
  }

  return parsed;
}

export function getYouTubeSettings(): YouTubeSettingsRow {
  const row = db
    .prepare("SELECT * FROM youtube_settings WHERE id = 'default'")
    .get() as YouTubeSettingsRow | undefined;
  if (row) return row;
  return {
    id: 'default',
    channel_handle: '@ASKAANMEEGAM',
    channel_id: DEFAULT_CHANNEL_ID,
    channel_url: DEFAULT_CHANNEL_URL,
    subscribe_url: `${DEFAULT_CHANNEL_URL}?sub_confirmation=1`,
    channel_name: 'ASKஆன்மீகம்',
    display_limit: 8,
    auto_sync: 1,
    last_synced_at: null,
  };
}

export function getStoredYouTubeVideos(limit?: number): YouTubeVideoRow[] {
  const settings = getYouTubeSettings();
  const maxRows = Math.min(Math.max(limit ?? settings.display_limit ?? 8, 1), 20);
  return db
    .prepare(
      `SELECT * FROM youtube_videos
       ORDER BY datetime(published_at) DESC
       LIMIT ?`
    )
    .all(maxRows) as unknown as YouTubeVideoRow[];
}

export async function syncYouTubeVideos(force = false): Promise<{
  synced: boolean;
  videos: YouTubeVideoRow[];
  source: 'api' | 'rss' | 'cache';
  error?: string;
}> {
  const settings = getYouTubeSettings();
  const existing = getStoredYouTubeVideos(settings.display_limit);

  // Skip external network call on routine reads if synced within last 30 mins
  if (!force && settings.last_synced_at && existing.length > 0) {
    const ageMs = Date.now() - Date.parse(settings.last_synced_at);
    if (Number.isFinite(ageMs) && ageMs < 30 * 60 * 1000) {
      return { synced: false, videos: existing, source: 'cache' };
    }
  }

  let videos: YouTubeVideoRow[] = [];
  let source: 'api' | 'rss' | 'cache' = 'cache';

  const channelId = settings.channel_id || DEFAULT_CHANNEL_ID;
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();

  try {
    if (apiKey) {
      videos = await fetchViaYouTubeDataApi(channelId, apiKey, 15);
      source = 'api';
    } else {
      videos = await fetchViaAtomFeed(channelId, 15);
      source = 'rss';
    }
  } catch (err) {
    // Retry via RSS if API key path failed
    if (apiKey) {
      try {
        videos = await fetchViaAtomFeed(channelId, 15);
        source = 'rss';
      } catch {
        return {
          synced: false,
          videos: existing,
          source: 'cache',
          error: err instanceof Error ? err.message : 'Unable to sync YouTube feed',
        };
      }
    } else {
      return {
        synced: false,
        videos: existing,
        source: 'cache',
        error: err instanceof Error ? err.message : 'Unable to sync YouTube feed',
      };
    }
  }

  if (videos.length > 0) {
    const upsert = db.prepare(
      `INSERT INTO youtube_videos (
        video_id, title, title_ta, category, duration, views_label,
        thumbnail_url, video_url, embed_url, published_at, description, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(video_id) DO UPDATE SET
        title = excluded.title,
        title_ta = excluded.title_ta,
        category = excluded.category,
        duration = excluded.duration,
        views_label = excluded.views_label,
        thumbnail_url = excluded.thumbnail_url,
        video_url = excluded.video_url,
        embed_url = excluded.embed_url,
        published_at = excluded.published_at,
        description = excluded.description,
        updated_at = excluded.updated_at`
    );

    for (const v of videos) {
      upsert.run(
        v.video_id,
        v.title,
        v.title_ta,
        v.category,
        v.duration,
        v.views_label,
        v.thumbnail_url,
        v.video_url,
        v.embed_url,
        v.published_at,
        v.description,
        v.updated_at
      );
    }

    const now = new Date().toISOString();
    db.prepare(`UPDATE youtube_settings SET last_synced_at = ? WHERE id = 'default'`).run(now);
  }

  return {
    synced: true,
    videos: getStoredYouTubeVideos(settings.display_limit),
    source,
  };
}
