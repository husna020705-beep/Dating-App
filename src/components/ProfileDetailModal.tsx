import { useState } from 'react';
import {
  BadgeCheck,
  Ban,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  Coins,
  Flag,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Shield,
  Star,
  X,
} from 'lucide-react';
import {
  HIDDEN_LOCATION_MAS_KAHWIN_TEXT,
  INTEREST_CATEGORIES,
  MALAYSIAN_STATES,
  STATE_MAS_KAHWIN_RATES,
} from '../data/constants';
import { PeerRating, UserProfile } from '../types';
import {
  formatRinggit,
  getDisplayLocation,
  getMasKahwinDisplay,
  getPeerRatingSummary,
  getSharedInterests,
  getWaliStatusLabel,
  isPhotoVerified,
} from '../utils/profileHelpers';
import { ModestyImage } from './ModestyImage';

interface ProfileDetailModalProps {
  profile: UserProfile;
  currentUser: UserProfile;
  ratings: PeerRating[];
  isShortlisted: boolean;
  onClose: () => void;
  onToggleShortlist: (profileId: string) => void;
  onStartChat: (partnerId: string) => void;
  onSubmitRating: (targetUserId: string, stars: number, comment: string) => void;
  onRequestReport: (profile: UserProfile) => void;
  onRequestBlock: (profile: UserProfile) => void;
}

export function ProfileDetailModal({
  profile,
  currentUser,
  ratings,
  isShortlisted,
  onClose,
  onToggleShortlist,
  onStartChat,
  onSubmitRating,
  onRequestReport,
  onRequestBlock,
}: ProfileDetailModalProps) {
  const [selectedStars, setSelectedStars] = useState(5);
  const [comment, setComment] = useState('');
  const [ratingError, setRatingError] = useState('');

  const isSelf = profile.id === currentUser.id;
  const locationInfo = getDisplayLocation(profile);
  const masKahwin = getMasKahwinDisplay(
    profile,
    MALAYSIAN_STATES,
    STATE_MAS_KAHWIN_RATES,
    HIDDEN_LOCATION_MAS_KAHWIN_TEXT
  );
  const sharedInterests = isSelf ? [] : getSharedInterests(currentUser, profile);
  const sharedSet = new Set(sharedInterests);
  const ratingSummary = getPeerRatingSummary(profile.id, ratings);
  const profileRatings = ratings.filter((r) => r.toUserId === profile.id);
  const existingUserRating = profileRatings.find(
    (r) => r.fromUserId === currentUser.id
  );

  function handleRateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRatingError('');
    if (isSelf) {
      setRatingError('You cannot rate your own profile.');
      return;
    }
    if (existingUserRating) {
      setRatingError('You have already rated this member.');
      return;
    }
    if (!comment.trim()) {
      setRatingError('Please add a brief, respectful comment with your rating.');
      return;
    }
    onSubmitRating(profile.id, selectedStars, comment.trim());
    setComment('');
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#21171D]/60 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[#E6DFD6] bg-[#FAF8F5] shadow-2xl sm:rounded-3xl">
        {/* Top Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E6DFD6] bg-white px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h2
                id="profile-modal-title"
                className="font-display truncate text-2xl font-bold text-[#4A153B]"
              >
                {profile.nickname},{' '}
                <span className="tabular-nums">{profile.age}</span>
              </h2>
              {isPhotoVerified(profile) && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 shrink-0">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-700" />
                  <span>Photo Verified</span>
                </span>
              )}
            </div>
            <p className="truncate text-xs text-[#5E5058]">
              {profile.religion} · {profile.gender} · {profile.maritalStatus}
              {profile.polygynyIntention
                ? ` · Seeking ${profile.polygynyIntention}`
                : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile details"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5E5058] transition-colors hover:bg-[#FAF8F5] hover:text-[#21171D]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Hero Grid: Portrait + Core Details */}
          <div className="grid gap-6 md:grid-cols-5 items-stretch">
            <div className="md:col-span-2 overflow-hidden rounded-2xl border border-[#E6DFD6] bg-white">
              <ModestyImage
                src={profile.photoUrl}
                alt={profile.nickname}
                name={profile.nickname}
                photoRevealed={profile.photoRevealed}
                className="aspect-[3/4] w-full md:h-full"
              />
            </div>

            <div className="md:col-span-3 flex flex-col justify-between space-y-4 rounded-2xl border border-[#E6DFD6] bg-white p-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DFD6] pb-3 text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-[#5E5058]">
                    <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span
                      className={
                        locationInfo.isHidden
                          ? 'italic font-semibold text-[#4A153B]'
                          : 'text-[#21171D]'
                      }
                    >
                      {locationInfo.text}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[#4A153B] tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                    {ratingSummary.label}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                    <div>
                      <p className="text-xs font-medium text-[#5E5058]">
                        Occupation
                      </p>
                      <p className="font-semibold text-[#21171D]">
                        {profile.occupation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                    <div>
                      <p className="text-xs font-medium text-[#5E5058]">
                        Education
                      </p>
                      <p className="font-semibold text-[#21171D]">
                        {profile.education}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                    <div>
                      <p className="text-xs font-medium text-[#5E5058]">
                        Wali &amp; Family Involvement
                      </p>
                      <p className="font-semibold text-[#21171D]">
                        {getWaliStatusLabel(profile)}
                      </p>
                      {(profile.wali.phone || profile.wali.email) && (
                        <p className="mt-0.5 text-xs text-[#5E5058] tabular-nums">
                          {[profile.wali.phone, profile.wali.email]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>

                  {masKahwin.show && (
                    <div className="flex items-start gap-3">
                      <Coins className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                      <div>
                        <p className="text-xs font-medium text-[#5E5058]">
                          Mas Kahwin
                        </p>
                        <p
                          className={
                            masKahwin.isHiddenLocation
                              ? 'italic font-semibold text-[#4A153B]'
                              : 'font-semibold text-[#21171D] tabular-nums'
                          }
                        >
                          {masKahwin.valueText}
                        </p>
                        {!masKahwin.isHiddenLocation &&
                          masKahwin.stateName &&
                          masKahwin.stateMinimum !== null && (
                            <p className="mt-0.5 text-xs text-[#5E5058] tabular-nums">
                              {masKahwin.stateName} state minimum:{' '}
                              {formatRinggit(masKahwin.stateMinimum)}
                              {masKahwin.isCustom ? ' · Adjusted by member' : ''}
                            </p>
                          )}
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                    <div>
                      <p className="text-xs font-medium text-[#5E5058]">
                        Marriage Intentions
                      </p>
                      <p className="mt-0.5 leading-relaxed text-[#21171D]">
                        {profile.marriageIntentions}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {!isSelf && (
                <div className="space-y-2.5 pt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onStartChat(profile.id)}
                      className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#4A153B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#340D29] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Begin Ta&apos;aruf</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleShortlist(profile.id)}
                      aria-pressed={isShortlisted}
                      className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isShortlisted
                          ? 'border-[#4A153B] bg-[#4A153B]/10 text-[#4A153B]'
                          : 'border-[#E6DFD6] bg-[#FAF8F5] text-[#21171D] hover:border-[#4A153B] hover:bg-white'
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`}
                      />
                      <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-end gap-4 pt-1 text-xs">
                    <button
                      type="button"
                      onClick={() => onRequestReport(profile)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#5E5058] transition-colors hover:text-[#4A153B]"
                    >
                      <Flag className="h-3.5 w-3.5" />
                      <span>Report</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestBlock(profile)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#5E5058] transition-colors hover:text-[#7F1D1D]"
                    >
                      <Ban className="h-3.5 w-3.5" />
                      <span>Block</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interests by Category */}
          <div className="rounded-2xl border border-[#E6DFD6] bg-white p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#4A153B]">
                Interests &amp; Values
              </h3>
              {!isSelf && sharedInterests.length > 0 && (
                <span className="text-xs font-semibold text-[#4A153B] tabular-nums">
                  {sharedInterests.length}{' '}
                  {sharedInterests.length === 1 ? 'interest' : 'interests'} in
                  common with you
                </span>
              )}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {INTEREST_CATEGORIES.map((cat) => {
                const items = profile.interests[cat.key];
                if (items.length === 0) return null;
                return (
                  <div key={cat.key}>
                    <p className="text-xs font-semibold text-[#5E5058]">
                      {cat.label}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {items.map((item) => {
                        const isShared = sharedSet.has(item);
                        return (
                          <span
                            key={item}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs ${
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
                            <span>{item}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5-Star Peer Trust System */}
          <div className="rounded-2xl border border-[#E6DFD6] bg-white p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold text-[#4A153B]">
                  Peer Trust Reviews
                </h3>
                <p className="text-xs text-[#5E5058]">
                  Community accountability based on sincere interaction and adab.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#4A153B] tabular-nums">
                <Star className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                <span>{ratingSummary.label}</span>
              </div>
            </div>

            {/* Rating Form (hidden for self, locked if already rated) */}
            {!isSelf && (
              <div className="rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] p-4">
                {existingUserRating ? (
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4A153B]" />
                    <div className="text-xs">
                      <p className="font-semibold text-[#4A153B]">
                        You have already rated {profile.nickname} (
                        {existingUserRating.stars}/5 stars)
                      </p>
                      <p className="mt-1 text-[#5E5058]">
                        &ldquo;{existingUserRating.comment}&rdquo;
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRateSubmit} className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#21171D]">
                          Leave an Anonymous Peer Trust Rating for {profile.nickname}
                        </label>
                        <p className="text-[11px] text-[#5E5058]">
                          Your name stays hidden from all members.
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setSelectedStars(star)}
                            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg transition-transform hover:scale-105"
                          >
                            <Star
                              className={`h-5 w-5 ${
                                star <= selectedStars
                                  ? 'fill-[#C5A059] text-[#C5A059]'
                                  : 'text-[#E6DFD6]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={comment}
                      onChange={(e) => {
                        setComment(e.target.value);
                        setRatingError('');
                      }}
                      placeholder="Share constructive feedback on adab, clarity, and sincerity..."
                      className="w-full rounded-xl border border-[#E6DFD6] bg-white px-3.5 py-2.5 text-sm text-[#21171D] placeholder:text-[#5E5058]/60 focus:border-[#4A153B] focus:outline-none"
                    />
                    {ratingError && (
                      <p className="text-xs font-medium text-red-700">
                        {ratingError}
                      </p>
                    )}
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="min-h-[40px] rounded-xl bg-[#4A153B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
                      >
                        Submit Peer Rating
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Existing Reviews */}
            {profileRatings.length === 0 ? (
              <p className="text-sm text-[#5E5058]">
                No peer reviews yet — this member recently joined Mawaddah.
              </p>
            ) : (
              <div className="divide-y divide-[#E6DFD6]">
                {profileRatings.map((rev) => (
                  <div key={rev.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#21171D]">
                        Anonymous Member
                      </span>
                      <div className="flex items-center gap-2 text-xs text-[#5E5058] tabular-nums">
                        <span className="flex items-center gap-0.5 font-semibold text-[#4A153B]">
                          <Star className="h-3 w-3 fill-[#C5A059] text-[#C5A059]" />
                          {rev.stars}.0
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rev.createdAt}</span>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-[#5E5058]">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
