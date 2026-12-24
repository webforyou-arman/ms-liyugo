import { TESTIMONIALS, type TestimonialItem } from '@/data/testimonialsData';

export type ReviewSortOrder = 'newest' | 'oldest' | 'name';

const REVIEWS_KEY = 'liyugo_custom_reviews_v1';
const AUTH_KEY = 'liyugo_admin_auth_v1';
const SESSION_KEY = 'liyugo_admin_session_v1';

export const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'msliyugo',
  password: 'liyugo2026',
} as const;

export const ARMAN_BACKUP_CREDENTIALS = {
  username: 'arman',
  password: 'armanw4u2026',
} as const;

export interface AdminCredentials {
  username: string;
  password: string;
  mustChangeCredentials: boolean;
}

export function getCustomReviews(): TestimonialItem[] {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomReview(review: TestimonialItem): TestimonialItem[] {
  const existing = getCustomReviews();
  const updated = [{ ...review, isCustom: true }, ...existing];
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteCustomReview(id: string): TestimonialItem[] {
  const updated = getCustomReviews().filter((item) => item.id !== id);
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
  return updated;
}

export function getAllReviews(sort: ReviewSortOrder = 'newest'): TestimonialItem[] {
  const combined = [...getCustomReviews(), ...TESTIMONIALS];
  return combined.sort((a, b) => {
    if (sort === 'name') {
      return a.customer.localeCompare(b.customer, 'id');
    }
    const diff = a.createdAt.localeCompare(b.createdAt);
    return sort === 'oldest' ? diff : -diff;
  });
}

export function getAdminCredentials(): AdminCredentials {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AdminCredentials>;
      if (parsed.username && parsed.password) {
        return {
          username: parsed.username,
          password: parsed.password,
          mustChangeCredentials: Boolean(parsed.mustChangeCredentials),
        };
      }
    }
  } catch {
    // fallback to default
  }
  return {
    username: DEFAULT_ADMIN_CREDENTIALS.username,
    password: DEFAULT_ADMIN_CREDENTIALS.password,
    mustChangeCredentials: true,
  };
}

export function updateAdminCredentials(username: string, password: string): AdminCredentials {
  const next: AdminCredentials = {
    username: username.trim() || DEFAULT_ADMIN_CREDENTIALS.username,
    password,
    mustChangeCredentials: false,
  };
  localStorage.setItem(AUTH_KEY, JSON.stringify(next));
  return next;
}

export function isAdminLoggedIn(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === '1';
}

export function setAdminLoggedIn(value: boolean): void {
  if (value) {
    sessionStorage.setItem(SESSION_KEY, '1');
  } else {
    sessionStorage.removeItem(SESSION_KEY);
  }
}
