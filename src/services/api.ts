import {
  AanmeegathagavalarProfile,
  AdminUser,
  CategoryItem,
  CustomerUser,
  DailyUpdateItem,
  FestivalItem,
  MediaItem,
  PublicSiteContentResponse,
  SiddharWorshipProfile,
  YouTubeChannelSettings,
} from '../types';

let customerBearerToken: string | null = null;
let adminBearerToken: string | null = null;

export function setCustomerToken(token: string | null): void {
  customerBearerToken = token;
}

export function setAdminToken(token: string | null): void {
  adminBearerToken = token;
}

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  authRole: 'customer' | 'admin' | 'none' = 'none'
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('X-Requested-With', 'XMLHttpRequest');
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (authRole === 'customer' && customerBearerToken) {
    headers.set('Authorization', `Bearer ${customerBearerToken}`);
  } else if (authRole === 'admin' && adminBearerToken) {
    headers.set('Authorization', `Bearer ${adminBearerToken}`);
  }

  const res = await fetch(path, {
    ...options,
    headers,
    credentials: 'include',
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const publicApi = {
  getContent: () => apiRequest<PublicSiteContentResponse>('/api/public/content'),
  getYouTubeVideos: (refresh = false) =>
    apiRequest<{
      channelUrl: string;
      subscribeUrl: string;
      channelName: string;
      source: string;
      videos: MediaItem[];
    }>(`/api/youtube/videos${refresh ? '?refresh=1' : ''}`),
};

export interface OtpChallengeResponse {
  verificationId: string;
  expiresInSeconds: number;
  resendAfterSeconds?: number;
  deliveryChannel: 'email' | 'preview';
  previewOtp?: string;
}

export const customerAuthApi = {
  me: () => apiRequest<{ user: CustomerUser | null }>('/api/auth/me', {}, 'customer'),
  register: async (payload: {
    fullName: string;
    email: string;
    mobile?: string;
    password: string;
    confirmPassword: string;
  }) => {
    const res = await apiRequest<{ token: string; user: CustomerUser }>(
      '/api/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
    setCustomerToken(res.token);
    return res;
  },
  requestRegisterOtp: (payload: {
    fullName: string;
    username: string;
    mobile: string;
    email: string;
    password: string;
  }) =>
    apiRequest<OtpChallengeResponse>('/api/auth/register/request-otp', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  verifyRegisterOtp: async (payload: { verificationId: string; otpCode: string }) => {
    const res = await apiRequest<{ token: string; user: CustomerUser }>(
      '/api/auth/register/verify',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
    setCustomerToken(res.token);
    return res;
  },
  login: async (payload: { email?: string; username?: string; password: string }) => {
    const res = await apiRequest<{ token: string; user: CustomerUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setCustomerToken(res.token);
    return res;
  },
  getAccount: () =>
    apiRequest<{ user: CustomerUser }>('/api/auth/account', {}, 'customer'),
  updateAccount: (payload: { fullName: string; mobile: string }) =>
    apiRequest<{ user: CustomerUser }>(
      '/api/auth/account',
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      'customer'
    ),
  changePassword: (payload: {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }) =>
    apiRequest<{ ok: boolean }>(
      '/api/auth/account/change-password',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      'customer'
    ),
  requestForgotOtp: (identifier: string) =>
    apiRequest<OtpChallengeResponse>('/api/auth/forgot/request-otp', {
      method: 'POST',
      body: JSON.stringify({ identifier }),
    }),
  resetPasswordWithOtp: (payload: {
    verificationId: string;
    otpCode: string;
    newPassword: string;
  }) =>
    apiRequest<{ ok: boolean }>('/api/auth/forgot/reset', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  logout: async () => {
    await apiRequest<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }, 'customer');
    setCustomerToken(null);
  },
};

export interface AdminAuthStatusResponse {
  authenticated: boolean;
  admin: AdminUser | null;
  requiresFirstRunSetup: boolean;
  envConfigured: boolean;
  defaultUsernameHint?: string;
}

export const adminApi = {
  getAuthStatus: () =>
    apiRequest<AdminAuthStatusResponse>('/api/admin/auth/status', {}, 'admin'),
  setupFirstAdmin: async (payload: { username: string; password: string }) => {
    const res = await apiRequest<{ token: string; admin: AdminUser }>(
      '/api/admin/auth/setup',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
    setAdminToken(res.token);
    return res;
  },
  login: async (payload: { username: string; password: string }) => {
    const res = await apiRequest<{ token: string; admin: AdminUser }>(
      '/api/admin/auth/login',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
    setAdminToken(res.token);
    return res;
  },
  logout: async () => {
    await apiRequest<{ ok: boolean }>('/api/admin/auth/logout', { method: 'POST' }, 'admin');
    setAdminToken(null);
  },
  getOverview: () =>
    apiRequest<{
      counts: {
        dailyUpdates: number;
        categories: number;
        festivals: number;
        speakers: number;
        siddhars: number;
        youtubeVideos: number;
        users: number;
      };
    }>('/api/admin/overview', {}, 'admin'),
  uploadImage: (file: File): Promise<{ url: string }> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read selected file.'));
      reader.onload = async () => {
        try {
          if (typeof reader.result !== 'string') {
            reject(new Error('Invalid file data.'));
            return;
          }
          const res = await apiRequest<{ url: string }>(
            '/api/admin/upload',
            {
              method: 'POST',
              body: JSON.stringify({
                filename: file.name,
                mimeType: file.type,
                dataBase64: reader.result,
              }),
            },
            'admin'
          );
          resolve(res);
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsDataURL(file);
    }),

  // Categories
  getCategories: () =>
    apiRequest<{ categories: CategoryItem[] }>('/api/admin/categories', {}, 'admin'),
  createCategory: (payload: { nameTa: string; nameEn: string; sortOrder?: number }) =>
    apiRequest<CategoryItem>(
      '/api/admin/categories',
      { method: 'POST', body: JSON.stringify(payload) },
      'admin'
    ),
  deleteCategory: (id: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/admin/categories/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      'admin'
    ),

  // Daily Updates
  getDailyUpdates: () =>
    apiRequest<{ dailyUpdates: DailyUpdateItem[] }>('/api/admin/daily-updates', {}, 'admin'),
  createDailyUpdate: (payload: Partial<DailyUpdateItem>) =>
    apiRequest<{ dailyUpdate: DailyUpdateItem }>(
      '/api/admin/daily-updates',
      { method: 'POST', body: JSON.stringify(payload) },
      'admin'
    ),
  updateDailyUpdate: (id: string, payload: Partial<DailyUpdateItem>) =>
    apiRequest<{ dailyUpdate: DailyUpdateItem }>(
      `/api/admin/daily-updates/${encodeURIComponent(id)}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      'admin'
    ),
  deleteDailyUpdate: (id: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/admin/daily-updates/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      'admin'
    ),

  // Festivals
  getFestivals: () =>
    apiRequest<{ festivals: FestivalItem[] }>('/api/admin/festivals', {}, 'admin'),
  createFestival: (payload: Partial<FestivalItem>) =>
    apiRequest<{ festival: FestivalItem }>(
      '/api/admin/festivals',
      { method: 'POST', body: JSON.stringify(payload) },
      'admin'
    ),
  updateFestival: (id: string, payload: Partial<FestivalItem>) =>
    apiRequest<{ festival: FestivalItem }>(
      `/api/admin/festivals/${encodeURIComponent(id)}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      'admin'
    ),
  deleteFestival: (id: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/admin/festivals/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      'admin'
    ),

  // Speakers (Aanmeegathagavalar)
  getSpeakers: () =>
    apiRequest<{ speakers: AanmeegathagavalarProfile[] }>(
      '/api/admin/aanmeegathagavalar',
      {},
      'admin'
    ),
  createSpeaker: (
    payload: Partial<AanmeegathagavalarProfile> & { displayOrder?: number }
  ) =>
    apiRequest<{ speaker: AanmeegathagavalarProfile }>(
      '/api/admin/aanmeegathagavalar',
      { method: 'POST', body: JSON.stringify(payload) },
      'admin'
    ),
  updateSpeaker: (
    id: string,
    payload: Partial<AanmeegathagavalarProfile> & { displayOrder?: number }
  ) =>
    apiRequest<{ speaker: AanmeegathagavalarProfile }>(
      `/api/admin/aanmeegathagavalar/${encodeURIComponent(id)}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      'admin'
    ),
  deleteSpeaker: (id: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/admin/aanmeegathagavalar/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      'admin'
    ),

  // Siddhar Profiles
  getSiddhars: () =>
    apiRequest<{ siddhars: SiddharWorshipProfile[] }>('/api/admin/siddhars', {}, 'admin'),
  saveSiddhar: (id: string, payload: Partial<SiddharWorshipProfile>) =>
    apiRequest<{ siddhar: SiddharWorshipProfile }>(
      `/api/admin/siddhars/${encodeURIComponent(id)}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      'admin'
    ),
  deleteSiddhar: (id: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/admin/siddhars/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      'admin'
    ),

  // Website Content
  getWebsiteContent: () =>
    apiRequest<{
      items: Array<{
        key: string;
        label: string;
        valueTa: string;
        valueEn: string;
        imageUrl: string;
        updatedAt: string;
      }>;
    }>('/api/admin/website-content', {}, 'admin'),
  updateWebsiteContent: (
    key: string,
    payload: { valueTa: string; valueEn: string; imageUrl?: string }
  ) =>
    apiRequest<{
      item: {
        key: string;
        label: string;
        valueTa: string;
        valueEn: string;
        imageUrl: string;
        updatedAt: string;
      };
    }>(
      `/api/admin/website-content/${encodeURIComponent(key)}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      'admin'
    ),

  // YouTube Management
  getYouTubeAdmin: () =>
    apiRequest<{
      settings: YouTubeChannelSettings;
      videos: Array<{
        video_id: string;
        title: string;
        published_at: string;
        thumbnail_url: string;
        video_url: string;
        views_label: string;
      }>;
    }>('/api/admin/youtube', {}, 'admin'),
  updateYouTubeSettings: (payload: Partial<YouTubeChannelSettings>) =>
    apiRequest<{ settings: YouTubeChannelSettings; videos: unknown[]; source: string }>(
      '/api/admin/youtube',
      { method: 'PUT', body: JSON.stringify(payload) },
      'admin'
    ),
  refreshYouTube: () =>
    apiRequest<{ synced: boolean; source: string; lastSyncedAt: string | null }>(
      '/api/admin/youtube/refresh',
      { method: 'POST' },
      'admin'
    ),

  // Users Management
  getUsers: () =>
    apiRequest<{ users: Omit<CustomerUser, 'role'>[] }>('/api/admin/users', {}, 'admin'),
  toggleUserStatus: (id: string, isActive: boolean) =>
    apiRequest<{ ok: boolean; isActive: boolean }>(
      `/api/admin/users/${encodeURIComponent(id)}/status`,
      { method: 'PATCH', body: JSON.stringify({ isActive }) },
      'admin'
    ),
  deleteUser: (id: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/admin/users/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      'admin'
    ),
};
