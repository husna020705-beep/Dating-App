import { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bookmark,
  Briefcase,
  Check,
  Coins,
  MapPin,
  MessageCircle,
  Search,
  Shield,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import {
  HIDDEN_LOCATION_MAS_KAHWIN_TEXT,
  MALAYSIAN_STATES,
  MARITAL_STATUSES,
  RELIGIONS,
  STATE_MAS_KAHWIN_RATES,
} from '../data/constants';
import { MaritalStatus, PeerRating, Religion, UserProfile } from '../types';
import {
  getAllInterests,
  getDisplayLocation,
  getMasKahwinDisplay,
  getPeerRatingSummary,
  getProfileState,
  getSharedInterests,
  getWaliStatusLabel,
  isPhotoVerified,
} from '../utils/profileHelpers';
import { ModestyImage } from './ModestyImage';

interface DiscoverViewProps {
  profiles: UserProfile[];
  currentUser: UserProfile;
  ratings: PeerRating[];
  shortlistedIds: string[];
  excludedUserIds: string[];
  onToggleShortlist: (profileId: string) => void;
  onSelectProfile: (profile: UserProfile) => void;
  onStartChat: (partnerId: string) => void;
}

export function DiscoverView({
  profiles,
  currentUser,
  ratings,
  shortlistedIds,
  excludedUserIds,
  onToggleShortlist,
  onSelectProfile,
  onStartChat,
}: DiscoverViewProps) {
  const [listMode, setListMode] = useState<'all' | 'shortlisted'>('all');
  const [religionFilter, setReligionFilter] = useState<'All' | Religion>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [maritalFilter, setMaritalFilter] = useState<'All' | MaritalStatus>(
    'All'
  );
  const [verificationFilter, setVerificationFilter] = useState<
    'all' | 'verified' | 'unverified'
  >('all');
  const [excludePolygyny, setExcludePolygyny] = useState(false);

  // Reset filters cleanly when switching demo accounts
  const [lastUserId, setLastUserId] = useState(currentUser.id);
  if (lastUserId !== currentUser.id) {
    setLastUserId(currentUser.id);
    setListMode('all');
    setReligionFilter('All');
    setSearchQuery('');
    setMinAge('');
    setMaxAge('');
    setStateFilter('All');
    setMaritalFilter('All');
    setVerificationFilter('all');
    setExcludePolygyny(false);
  }

  const targetGender = currentUser.gender === 'Female' ? 'Male' : 'Female';
  const isFemaleUser = currentUser.gender === 'Female';

  const maritalOptions = useMemo(
    () =>
      isFemaleUser
        ? MARITAL_STATUSES
        : MARITAL_STATUSES.filter((s) => s !== 'Married'),
    [isFemaleUser]
  );

  const baseEligible = useMemo(() => {
    const excludedSet = new Set(excludedUserIds);
    return profiles.filter(
      (p) =>
        p.id !== currentUser.id &&
        p.gender === targetGender &&
        !excludedSet.has(p.id)
    );
  }, [profiles, currentUser.id, targetGender, excludedUserIds]);

  const shortlistedSet = useMemo(
    () => new Set(shortlistedIds),
    [shortlistedIds]
  );

  const shortlistedCount = useMemo(
    () => baseEligible.filter((p) => shortlistedSet.has(p.id)).length,
    [baseEligible, shortlistedSet]
  );

  const activeExtraFilterCount = useMemo(() => {
    let count = 0;
    if (minAge.trim() !== '') count += 1;
    if (maxAge.trim() !== '') count += 1;
    if (stateFilter !== 'All') count += 1;
    if (maritalFilter !== 'All') count += 1;
    if (verificationFilter !== 'all') count += 1;
    if (isFemaleUser && excludePolygyny) count += 1;
    return count;
  }, [
    minAge,
    maxAge,
    stateFilter,
    maritalFilter,
    verificationFilter,
    isFemaleUser,
    excludePolygyny,
  ]);

  const eligibleMatches = useMemo(() => {
    const parsedMin = minAge.trim() === '' ? null : Number(minAge);
    const parsedMax = maxAge.trim() === '' ? null : Number(maxAge);

    return baseEligible
      .filter((p) => (listMode === 'shortlisted' ? shortlistedSet.has(p.id) : true))
      .filter((p) =>
        religionFilter === 'All' ? true : p.religion === religionFilter
      )
      .filter((p) => {
        if (parsedMin !== null && Number.isFinite(parsedMin) && p.age < parsedMin) {
          return false;
        }
        if (parsedMax !== null && Number.isFinite(parsedMax) && p.age > parsedMax) {
          return false;
        }
        return true;
      })
      .filter((p) => {
        if (stateFilter === 'All') return true;
        // Preserve privacy: never match profiles with hidden locations
        if (!p.showLocation) return false;
        const state = getProfileState(p.location, MALAYSIAN_STATES);
        return state?.toLowerCase() === stateFilter.toLowerCase();
      })
      .filter((p) =>
        maritalFilter === 'All' ? true : p.maritalStatus === maritalFilter
      )
      .filter((p) => {
        if (verificationFilter === 'all') return true;
        const verified = isPhotoVerified(p);
        return verificationFilter === 'verified' ? verified : !verified;
      })
      .filter((p) => {
        if (!isFemaleUser || !excludePolygyny) return true;
        return p.maritalStatus !== 'Married' && !p.polygynyIntention;
      })
      .filter((p) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        const loc = p.showLocation ? p.location.toLowerCase() : '';
        return (
          p.nickname.toLowerCase().includes(q) ||
          p.occupation.toLowerCase().includes(q) ||
          p.education.toLowerCase().includes(q) ||
          loc.includes(q) ||
          getAllInterests(p).some((i) => i.toLowerCase().includes(q))
        );
      });
  }, [
    baseEligible,
    listMode,
    shortlistedSet,
    religionFilter,
    minAge,
    maxAge,
    stateFilter,
    maritalFilter,
    verificationFilter,
    isFemaleUser,
    excludePolygyny,
    searchQuery,
  ]);

  function handleResetAllFilters() {
    setReligionFilter('All');
    setSearchQuery('');
    setMinAge('');
    setMaxAge('');
    setStateFilter('All');
    setMaritalFilter('All');
    setVerificationFilter('all');
    setExcludePolygyny(false);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#AD873E]">
            Eligible {targetGender} Profiles Across Malaysia
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#4A153B] sm:text-4xl text-balance">
            Discover Eligible Matches
          </h1>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5058]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, role, interest..."
            className="min-h-[44px] w-full rounded-xl border border-[#E6DFD6] bg-white pl-10 pr-4 text-sm text-[#21171D] placeholder:text-[#5E5058]/60 focus:border-[#4A153B] focus:outline-none"
          />
        </div>
      </div>

      {/* Interactive View Switch, Religion Tabs & Filters Button */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {(['All', ...RELIGIONS] as const).map((filter) => {
            const active = religionFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setReligionFilter(filter)}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#4A153B] text-white'
                    : 'border border-[#E6DFD6] bg-white text-[#5E5058] hover:border-[#C5A059] hover:text-[#21171D]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex rounded-xl border border-[#E6DFD6] bg-white p-1">
            <button
              type="button"
              onClick={() => setListMode('all')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                listMode === 'all'
                  ? 'bg-[#4A153B] text-white'
                  : 'text-[#5E5058] hover:text-[#21171D]'
              }`}
            >
              All Matches
            </button>
            <button
              type="button"
              onClick={() => setListMode('shortlisted')}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                listMode === 'shortlisted'
                  ? 'bg-[#4A153B] text-white'
                  : 'text-[#5E5058] hover:text-[#21171D]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Shortlisted ({shortlistedCount})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-expanded={showFilters}
            className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              showFilters || activeExtraFilterCount > 0
                ? 'border-[#4A153B] bg-[#4A153B]/5 text-[#4A153B]'
                : 'border-[#E6DFD6] bg-white text-[#21171D] hover:border-[#C5A059]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>
              Filters
              {activeExtraFilterCount > 0 ? ` · ${activeExtraFilterCount}` : ''}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Preference Filters Panel */}
      {showFilters && (
        <div className="rounded-2xl border border-[#E6DFD6] bg-white p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="filter-min-age"
                className="block text-xs font-semibold text-[#21171D]"
              >
                Min Age
              </label>
              <input
                id="filter-min-age"
                type="number"
                min={18}
                max={99}
                value={minAge}
                onChange={(e) => setMinAge(e.target.value)}
                placeholder="18"
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#21171D] tabular-nums focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="filter-max-age"
                className="block text-xs font-semibold text-[#21171D]"
              >
                Max Age
              </label>
              <input
                id="filter-max-age"
                type="number"
                min={18}
                max={99}
                value={maxAge}
                onChange={(e) => setMaxAge(e.target.value)}
                placeholder="60"
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#21171D] tabular-nums focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="filter-state"
                className="block text-xs font-semibold text-[#21171D]"
              >
                State
              </label>
              <select
                id="filter-state"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              >
                <option value="All">All States</option>
                {MALAYSIAN_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-marital"
                className="block text-xs font-semibold text-[#21171D]"
              >
                Marital Status
              </label>
              <select
                id="filter-marital"
                value={maritalFilter}
                onChange={(e) => {
                  const next = e.target.value as 'All' | MaritalStatus;
                  setMaritalFilter(next);
                  if (next === 'Married') {
                    setExcludePolygyny(false);
                  }
                }}
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {maritalOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 border-t border-[#E6DFD6] pt-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-2">
              <label
                htmlFor="filter-verification"
                className="block text-xs font-semibold text-[#21171D]"
              >
                Photo Verification
              </label>
              <select
                id="filter-verification"
                value={verificationFilter}
                onChange={(e) =>
                  setVerificationFilter(
                    e.target.value as 'all' | 'verified' | 'unverified'
                  )
                }
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              >
                <option value="all">All Photos (Verified &amp; Unverified)</option>
                <option value="verified">Verified Photos Only</option>
                <option value="unverified">Unverified Photos Only</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD6] pt-3">
            <div className="flex flex-col gap-1.5">
              {isFemaleUser && (
                <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-xs font-medium text-[#21171D]">
                  <input
                    type="checkbox"
                    checked={excludePolygyny}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setExcludePolygyny(checked);
                      if (checked && maritalFilter === 'Married') {
                        setMaritalFilter('All');
                      }
                    }}
                    className="h-4 w-4 rounded accent-[#4A153B]"
                  />
                  <span>Exclude married men seeking polygyny</span>
                </label>
              )}
              {stateFilter !== 'All' && (
                <p className="text-[11px] text-[#5E5058]">
                  Profiles with hidden locations are omitted when filtering by
                  state to protect their privacy.
                </p>
              )}
            </div>

            {activeExtraFilterCount > 0 && (
              <button
                type="button"
                onClick={handleResetAllFilters}
                className="min-h-[38px] rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#4A153B] transition-colors hover:border-[#4A153B] hover:bg-white"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* Matches Grid */}
      {eligibleMatches.length === 0 ? (
        <div className="rounded-3xl border border-[#E6DFD6] bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold text-[#4A153B]">
            {listMode === 'shortlisted' && shortlistedCount === 0
              ? 'No shortlisted profiles yet'
              : 'No matching profiles found'}
          </p>
          <p className="mt-2 text-sm text-[#5E5058]">
            {listMode === 'shortlisted' && shortlistedCount === 0
              ? 'Tap the bookmark icon on any profile to save favorites here for easy review.'
              : 'Try adjusting your filters or clearing your search.'}
          </p>
          <button
            type="button"
            onClick={() => {
              if (listMode === 'shortlisted' && shortlistedCount === 0) {
                setListMode('all');
              } else {
                handleResetAllFilters();
                if (listMode === 'shortlisted') setListMode('all');
              }
            }}
            className="mt-5 min-h-[44px] rounded-xl bg-[#4A153B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#340D29]"
          >
            {listMode === 'shortlisted' && shortlistedCount === 0
              ? 'Browse All Matches'
              : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {eligibleMatches.map((profile) => {
            const loc = getDisplayLocation(profile);
            const masKahwin = getMasKahwinDisplay(
              profile,
              MALAYSIAN_STATES,
              STATE_MAS_KAHWIN_RATES,
              HIDDEN_LOCATION_MAS_KAHWIN_TEXT
            );
            const rating = getPeerRatingSummary(profile.id, ratings);
            const isShortlisted = shortlistedSet.has(profile.id);
            const sharedInterests = getSharedInterests(currentUser, profile);
            const sharedSet = new Set(sharedInterests);
            const allInterests = getAllInterests(profile);
            const sortedInterests = [
              ...allInterests.filter((i) => sharedSet.has(i)),
              ...allInterests.filter((i) => !sharedSet.has(i)),
            ];
            const shownInterests = sortedInterests.slice(0, 3);
            const remainingInterests = Math.max(0, sortedInterests.length - 3);

            return (
              <article
                key={profile.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E6DFD6] bg-white transition-shadow duration-200 hover:shadow-lg"
              >
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onSelectProfile(profile)}
                    className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A153B]"
                  >
                    <ModestyImage
                      src={profile.photoUrl}
                      alt={profile.nickname}
                      name={profile.nickname}
                      photoRevealed={profile.photoRevealed}
                      className="aspect-[4/4.3] w-full"
                    />
                    {/* Subtle bottom scrim only when photo is revealed for clean legibility */}
                    {profile.photoRevealed && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#21171D]/70 via-[#21171D]/20 to-transparent"
                      />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleShortlist(profile.id)}
                    aria-pressed={isShortlisted}
                    aria-label={
                      isShortlisted
                        ? `Remove ${profile.nickname} from shortlist`
                        : `Save ${profile.nickname} to shortlist`
                    }
                    className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A153B] ${
                      isShortlisted
                        ? 'border-[#4A153B] bg-[#4A153B] text-white'
                        : 'border-[#E6DFD6] bg-white/90 text-[#4A153B] hover:bg-white'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`}
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-3">
                    {/* Clean Title & Unboxed Metadata */}
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProfile(profile)}
                          className="text-left focus-visible:outline-2 focus-visible:outline-[#4A153B]"
                        >
                          <h2 className="font-display text-2xl font-bold leading-tight text-[#21171D] group-hover:text-[#4A153B] transition-colors">
                            {profile.nickname},{' '}
                            <span className="tabular-nums">{profile.age}</span>
                          </h2>
                          {isPhotoVerified(profile) && (
                            <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                              <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                              <span>Photo Verified</span>
                            </span>
                          )}
                        </button>
                        <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#4A153B] tabular-nums shrink-0">
                          <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                          {rating.label}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#5E5058]">
                        {profile.religion}
                        <span aria-hidden="true"> · </span>
                        {profile.maritalStatus}
                        {profile.polygynyIntention && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-semibold text-[#4A153B]">
                              Seeking {profile.polygynyIntention}
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    {/* Occupation, Location & Wali */}
                    <div className="space-y-1.5 text-xs text-[#5E5058]">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                        <span className="truncate font-medium text-[#21171D]">
                          {profile.occupation}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                        <span
                          className={
                            loc.isHidden
                              ? 'italic font-semibold text-[#4A153B]'
                              : 'truncate'
                          }
                        >
                          {loc.text}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                        <span className="truncate">
                          {getWaliStatusLabel(profile)}
                        </span>
                      </div>
                      {masKahwin.show && (
                        <div className="flex items-start gap-2">
                          <Coins className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                          <span className="leading-snug">
                            Mas Kahwin:{' '}
                            <span
                              className={
                                masKahwin.isHiddenLocation
                                  ? 'italic font-semibold text-[#4A153B]'
                                  : 'font-semibold text-[#4A153B] tabular-nums'
                              }
                            >
                              {masKahwin.valueText}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Shared Interests Summary & Badges */}
                    <div className="space-y-1.5 pt-1">
                      {sharedInterests.length > 0 && (
                        <p className="text-[11px] font-semibold text-[#4A153B] tabular-nums">
                          {sharedInterests.length} shared{' '}
                          {sharedInterests.length === 1
                            ? 'interest'
                            : 'interests'}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {shownInterests.map((interest) => {
                          const isShared = sharedSet.has(interest);
                          return (
                            <span
                              key={interest}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] ${
                                isShared
                                  ? 'border-[#C5A059] bg-[#C5A059]/12 font-semibold text-[#4A153B]'
                                  : 'border-[#E6DFD6] bg-[#FAF8F5] font-medium text-[#21171D]'
                              }`}
                            >
                              {isShared && (
                                <Check
                                  className="h-3 w-3 shrink-0 text-[#AD873E]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{interest}</span>
                            </span>
                          );
                        })}
                        {remainingInterests > 0 && (
                          <span className="rounded-lg border border-[#E6DFD6] bg-[#F3EFE9] px-2.5 py-1 text-[11px] font-semibold text-[#4A153B] tabular-nums">
                            +{remainingInterests} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#E6DFD6] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProfile(profile)}
                      className="min-h-[42px] rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#21171D] transition-colors hover:border-[#4A153B] hover:bg-white"
                    >
                      View Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartChat(profile.id)}
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#4A153B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Ta&apos;aruf</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
