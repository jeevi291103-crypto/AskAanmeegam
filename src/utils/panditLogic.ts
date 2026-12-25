import { PoojaPanditProfile } from '../types';

export interface PanditFilterCriteria {
  searchQuery?: string;
  location?: string;
  poojaType?: string;
  availability?: string;
}

/**
 * Filter Pandit profiles by search query (Tamil/English name or specialization),
 * location, pooja specialization type, and availability status.
 */
export function filterPanditProfiles(
  pandits: PoojaPanditProfile[],
  criteria: PanditFilterCriteria
): PoojaPanditProfile[] {
  const query = (criteria.searchQuery || '').trim().toLowerCase();
  const location = criteria.location || 'all';
  const poojaType = criteria.poojaType || 'all';
  const availability = criteria.availability || 'all';

  return pandits.filter((pandit) => {
    if (location !== 'all' && pandit.location !== location) {
      return false;
    }

    if (availability !== 'all' && pandit.availability !== availability) {
      return false;
    }

    if (poojaType !== 'all') {
      const poojaLower = poojaType.toLowerCase();
      const hasTa = pandit.specializationsTa.some((s) =>
        s.toLowerCase().includes(poojaLower)
      );
      const hasEn = pandit.specializationsEn.some((s) =>
        s.toLowerCase().includes(poojaLower)
      );
      if (!hasTa && !hasEn) return false;
    }

    if (!query) return true;

    return (
      pandit.nameTa.toLowerCase().includes(query) ||
      pandit.nameEn.toLowerCase().includes(query) ||
      pandit.location.toLowerCase().includes(query) ||
      pandit.locationTa.toLowerCase().includes(query) ||
      pandit.specializationsTa.some((s) => s.toLowerCase().includes(query)) ||
      pandit.specializationsEn.some((s) => s.toLowerCase().includes(query))
    );
  });
}

/**
 * Paginate Pandit cards cleanly or return all items when View All is toggled.
 */
export function paginatePandits(
  pandits: PoojaPanditProfile[],
  currentPage: number,
  pageSize: number,
  showAll: boolean
): {
  items: PoojaPanditProfile[];
  totalPages: number;
  safePage: number;
} {
  if (showAll || pandits.length <= pageSize) {
    return {
      items: pandits,
      totalPages: Math.max(1, Math.ceil(pandits.length / pageSize)),
      safePage: 1,
    };
  }

  const totalPages = Math.max(1, Math.ceil(pandits.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: pandits.slice(start, start + pageSize),
    totalPages,
    safePage,
  };
}

export interface PanditBookingInput {
  panditId: string;
  poojaType: string;
  preferredDate: string;
  devoteeName: string;
  phone: string;
  address: string;
}

export function validatePanditBookingForm(input: PanditBookingInput): {
  valid: boolean;
  errorField?: keyof PanditBookingInput;
} {
  if (!input.panditId) {
    return { valid: false, errorField: 'panditId' };
  }
  if (!input.poojaType) {
    return { valid: false, errorField: 'poojaType' };
  }
  if (!input.preferredDate || !input.preferredDate.trim()) {
    return { valid: false, errorField: 'preferredDate' };
  }
  if (!input.devoteeName || input.devoteeName.trim().length < 2) {
    return { valid: false, errorField: 'devoteeName' };
  }
  const phoneDigits = (input.phone || '').replace(/\D/g, '');
  if (!phoneDigits || phoneDigits.length < 7) {
    return { valid: false, errorField: 'phone' };
  }
  if (!input.address || input.address.trim().length < 4) {
    return { valid: false, errorField: 'address' };
  }
  return { valid: true };
}
