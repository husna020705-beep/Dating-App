import { PeerRating, PhotoVerificationStatus, UserProfile } from '../types';

export function getDisplayLocation(profile: Pick<UserProfile, 'location' | 'showLocation' | 'religion'>): {
  text: string;
  isHidden: boolean;
} {
  if (profile.showLocation) {
    return {
      text: profile.location || 'Malaysia',
      isHidden: false,
    };
  }
  return {
    text: profile.religion === 'Muslim' ? "Under Allah's sky" : 'Under the same sky',
    isHidden: true,
  };
}

export function getPeerRatingSummary(
  userId: string,
  ratings: PeerRating[]
): { average: number | null; count: number; label: string } {
  const userRatings = ratings.filter((r) => r.toUserId === userId);
  if (userRatings.length === 0) {
    return {
      average: null,
      count: 0,
      label: 'New Member',
    };
  }
  const total = userRatings.reduce((acc, r) => acc + r.stars, 0);
  const avg = total / userRatings.length;
  return {
    average: avg,
    count: userRatings.length,
    label: `${avg.toFixed(1)} (${userRatings.length})`,
  };
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'M';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getAllInterests(profile: UserProfile): string[] {
  return [
    ...profile.interests.activities,
    ...profile.interests.foodAndDrink,
    ...profile.interests.sport,
    ...profile.interests.causes,
  ];
}

export function getWaliStatusLabel(profile: UserProfile): string {
  if (profile.wali?.relationship) {
    return `Wali: ${profile.wali.relationship}`;
  }
  if (profile.religion === 'Muslim' && profile.gender === 'Female') {
    return 'Wali details pending';
  }
  return 'Family-supported';
}

export function validatePhotoFile(file: File): { valid: boolean; error?: string } {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Please choose a JPG, PNG, or WebP image file.',
    };
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: 'Image size must be 5 MB or smaller.',
    };
  }
  return { valid: true };
}

export function formatTimeNow(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function getSharedInterests(
  userA: UserProfile,
  userB: UserProfile
): string[] {
  const setB = new Set(getAllInterests(userB));
  return getAllInterests(userA).filter((interest) => setB.has(interest));
}

export function getProfileState(
  location: string,
  states: string[]
): string | null {
  const normalized = location.trim().toLowerCase();
  if (!normalized) return null;
  const matched = states.find((state) =>
    normalized.includes(state.toLowerCase())
  );
  if (matched) return matched;
  const parts = location.split(',').map((s) => s.trim()).filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : null;
}

export function getPoliteClosingMessage(
  currentUser: UserProfile,
  partner: UserProfile
): string {
  const isMuslimPair =
    currentUser.religion === 'Muslim' && partner.religion === 'Muslim';
  if (isMuslimPair) {
    return "Assalamualaikum. Thank you sincerely for your time and respectful conversation during our ta'aruf. After reflection, I feel we may not be the right match, and I pray Allah grants you peace and the very best spouse. Take care.";
  }
  return "Hi, thank you sincerely for your time and thoughtful conversation. After reflection, I feel we may not be the right match, and I truly wish you peace and all the best on your journey ahead. Take care.";
}

export function getPhotoVerificationStatus(
  profile: Pick<UserProfile, 'photoVerificationStatus'>
): PhotoVerificationStatus {
  return profile.photoVerificationStatus ?? 'unverified';
}

export function isPhotoVerified(
  profile: Pick<UserProfile, 'photoVerificationStatus'>
): boolean {
  return getPhotoVerificationStatus(profile) === 'verified';
}

export function formatRinggit(amount: number): string {
  const hasDecimals = Math.round(amount * 100) % 100 !== 0;
  return `RM${amount.toLocaleString('en-MY', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function isMasKahwinEligible(
  profile: Pick<UserProfile, 'gender' | 'religion'>
): boolean {
  return profile.gender === 'Female' && profile.religion === 'Muslim';
}

export function getStateMasKahwinRate(
  location: string,
  maritalStatus: UserProfile['maritalStatus'],
  states: string[],
  rates: {
    state: string;
    single: number | null;
    divorcedOrWidowed: number | null;
    note?: string;
  }[]
): { state: string | null; amount: number | null; note?: string } {
  const state = getProfileState(location, states);
  if (!state) return { state: null, amount: null };
  const normalized = state.toLowerCase();
  const entry = rates.find(
    (r) =>
      r.state.toLowerCase() === normalized ||
      (normalized === 'pulau pinang' && r.state === 'Penang')
  );
  if (!entry) return { state, amount: null };
  const isPreviouslyMarried =
    maritalStatus === 'Divorced' || maritalStatus === 'Widowed';
  return {
    state: entry.state,
    amount: isPreviouslyMarried ? entry.divorcedOrWidowed : entry.single,
    note: entry.note,
  };
}

export function getMasKahwinDisplay(
  profile: Pick<
    UserProfile,
    'gender' | 'religion' | 'showLocation' | 'location' | 'maritalStatus' | 'masKahwin'
  >,
  states: string[],
  rates: {
    state: string;
    single: number | null;
    divorcedOrWidowed: number | null;
    note?: string;
  }[],
  hiddenText: string
): {
  show: boolean;
  isHiddenLocation: boolean;
  valueText: string;
  stateName: string | null;
  stateMinimum: number | null;
  effectiveAmount: number | null;
  isCustom: boolean;
  note?: string;
} {
  if (!isMasKahwinEligible(profile)) {
    return {
      show: false,
      isHiddenLocation: false,
      valueText: '',
      stateName: null,
      stateMinimum: null,
      effectiveAmount: null,
      isCustom: false,
    };
  }

  const rateInfo = getStateMasKahwinRate(
    profile.location,
    profile.maritalStatus,
    states,
    rates
  );
  const hasCustom =
    typeof profile.masKahwin === 'number' && Number.isFinite(profile.masKahwin);
  const effectiveAmount = hasCustom ? profile.masKahwin! : rateInfo.amount;
  const isCustom =
    hasCustom &&
    (rateInfo.amount === null ||
      Math.abs(profile.masKahwin! - rateInfo.amount) > 0.001);

  if (!profile.showLocation) {
    return {
      show: true,
      isHiddenLocation: true,
      valueText: hiddenText,
      stateName: rateInfo.state,
      stateMinimum: rateInfo.amount,
      effectiveAmount,
      isCustom,
      note: rateInfo.note,
    };
  }

  return {
    show: true,
    isHiddenLocation: false,
    valueText:
      effectiveAmount !== null
        ? formatRinggit(effectiveAmount)
        : 'By mutual agreement',
    stateName: rateInfo.state,
    stateMinimum: rateInfo.amount,
    effectiveAmount,
    isCustom,
    note: rateInfo.note,
  };
}
