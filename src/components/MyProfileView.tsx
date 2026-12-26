import { ChangeEvent, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BadgeCheck,
  Check,
  Coins,
  Eye,
  EyeOff,
  Lock,
  MapPin,
  RotateCcw,
  Save,
  Scale,
  Shield,
  ShieldCheck,
  Star,
  Upload,
} from 'lucide-react';
import {
  HIDDEN_LOCATION_MAS_KAHWIN_TEXT,
  INTEREST_CATEGORIES,
  MALAYSIAN_LOCATIONS,
  MALAYSIAN_STATES,
  STATE_MAS_KAHWIN_RATES,
  WALI_RELATIONSHIPS,
} from '../data/constants';
import {
  PeerRating,
  UserInterests,
  UserProfile,
  WaliRelationship,
} from '../types';
import {
  formatRinggit,
  getDisplayLocation,
  getInitials,
  getMasKahwinDisplay,
  getPeerRatingSummary,
  getPhotoVerificationStatus,
  getStateMasKahwinRate,
  getWaliStatusLabel,
  isMasKahwinEligible,
  isPhotoVerified,
  validatePhotoFile,
} from '../utils/profileHelpers';
import { ModestyImage } from './ModestyImage';
import { PhotoVerificationModal } from './PhotoVerificationModal';

interface MyProfileViewProps {
  currentUser: UserProfile;
  ratings: PeerRating[];
  blockedProfiles: UserProfile[];
  onUnblockUser: (profile: UserProfile) => void;
  onUpdateProfile: (updated: UserProfile) => void;
  onRestartOnboarding: () => void;
  onNotify?: (message: string) => void;
}

export function MyProfileView({
  currentUser,
  ratings,
  blockedProfiles,
  onUnblockUser,
  onUpdateProfile,
  onRestartOnboarding,
  onNotify,
}: MyProfileViewProps) {
  const [nickname, setNickname] = useState(currentUser.nickname);
  const [location, setLocation] = useState(currentUser.location);
  const [education, setEducation] = useState(currentUser.education);
  const [occupation, setOccupation] = useState(currentUser.occupation);
  const [marriageIntentions, setMarriageIntentions] = useState(
    currentUser.marriageIntentions
  );
  const [waliRelationship, setWaliRelationship] = useState<
    WaliRelationship | ''
  >(currentUser.wali.relationship ?? '');
  const [waliPhone, setWaliPhone] = useState(currentUser.wali.phone ?? '');
  const [waliEmail, setWaliEmail] = useState(currentUser.wali.email ?? '');
  const [interests, setInterests] = useState<UserInterests>(
    currentUser.interests
  );
  const [masKahwinInput, setMasKahwinInput] = useState<string>(
    typeof currentUser.masKahwin === 'number'
      ? String(currentUser.masKahwin)
      : ''
  );

  const [photoFeedback, setPhotoFeedback] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [showVerifyModal, setShowVerifyModal] = useState(false);

  // Sync local form fields when user switches profile via Quick Demo Switcher
  const [lastProfileId, setLastProfileId] = useState(currentUser.id);
  if (lastProfileId !== currentUser.id) {
    setLastProfileId(currentUser.id);
    setNickname(currentUser.nickname);
    setLocation(currentUser.location);
    setEducation(currentUser.education);
    setOccupation(currentUser.occupation);
    setMarriageIntentions(currentUser.marriageIntentions);
    setWaliRelationship(currentUser.wali.relationship ?? '');
    setWaliPhone(currentUser.wali.phone ?? '');
    setWaliEmail(currentUser.wali.email ?? '');
    setInterests(currentUser.interests);
    setMasKahwinInput(
      typeof currentUser.masKahwin === 'number'
        ? String(currentUser.masKahwin)
        : ''
    );
    setPhotoFeedback('');
    setPhotoError('');
    setSavedNotice('');
    setShowVerifyModal(false);
  }

  const locationInfo = getDisplayLocation(currentUser);
  const ratingSummary = getPeerRatingSummary(currentUser.id, ratings);
  const myRatings = ratings.filter((r) => r.toUserId === currentUser.id);
  const verificationStatus = getPhotoVerificationStatus(currentUser);
  const verified = isPhotoVerified(currentUser);
  const eligibleForMasKahwin = isMasKahwinEligible(currentUser);
  const draftStateRate = getStateMasKahwinRate(
    location.trim() || currentUser.location,
    currentUser.maritalStatus,
    MALAYSIAN_STATES,
    STATE_MAS_KAHWIN_RATES
  );
  const parsedDraftMasKahwin =
    masKahwinInput.trim() === '' ? null : Number(masKahwinInput);
  const validDraftMasKahwin =
    parsedDraftMasKahwin !== null &&
    Number.isFinite(parsedDraftMasKahwin) &&
    parsedDraftMasKahwin >= 0
      ? parsedDraftMasKahwin
      : null;
  const previewMasKahwin = getMasKahwinDisplay(
    currentUser,
    MALAYSIAN_STATES,
    STATE_MAS_KAHWIN_RATES,
    HIDDEN_LOCATION_MAS_KAHWIN_TEXT
  );

  function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    setPhotoFeedback('');

    const check = validatePhotoFile(file);
    if (!check.valid) {
      setPhotoError(check.error || 'Invalid file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const wasVerified =
          getPhotoVerificationStatus(currentUser) === 'verified';
        onUpdateProfile({
          ...currentUser,
          photoUrl: reader.result,
          photoVerificationStatus: wasVerified
            ? 'needs-reverification'
            : getPhotoVerificationStatus(currentUser),
          photoVerifiedAt: wasVerified ? undefined : currentUser.photoVerifiedAt,
        });
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        setPhotoFeedback(
          wasVerified
            ? `Updated photo (${sizeMb} MB) · Re-verification needed`
            : `Updated photo (${sizeMb} MB)`
        );
        if (wasVerified) {
          onNotify?.(
            'Profile photo updated. Your Photo Verified badge was reset until you verify the new photo.'
          );
        }
      }
    };
    reader.readAsDataURL(file);
  }

  function handleCompleteVerification(verifiedAt: string) {
    onUpdateProfile({
      ...currentUser,
      photoVerificationStatus: 'verified',
      photoVerifiedAt: verifiedAt,
    });
    setShowVerifyModal(false);
    onNotify?.('Your Photo Verified badge is now active.');
  }

  function handleTogglePhotoRevealed(revealed: boolean) {
    onUpdateProfile({
      ...currentUser,
      photoRevealed: revealed,
    });
  }

  function handleToggleShowLocation(show: boolean) {
    onUpdateProfile({
      ...currentUser,
      showLocation: show,
    });
  }

  function toggleInterest(category: keyof UserInterests, option: string) {
    setInterests((prev) => {
      const current = prev[category];
      const exists = current.includes(option);
      return {
        ...prev,
        [category]: exists
          ? current.filter((item) => item !== option)
          : [...current, option],
      };
    });
  }

  function handleSaveDetails(e: React.FormEvent) {
    e.preventDefault();
    onUpdateProfile({
      ...currentUser,
      nickname: nickname.trim() || currentUser.nickname,
      location: location.trim() || currentUser.location,
      education: education.trim() || currentUser.education,
      occupation: occupation.trim() || currentUser.occupation,
      marriageIntentions:
        marriageIntentions.trim() || currentUser.marriageIntentions,
      wali: {
        relationship: waliRelationship,
        phone: waliPhone.trim() || undefined,
        email: waliEmail.trim() || undefined,
      },
      interests,
      masKahwin: eligibleForMasKahwin ? validDraftMasKahwin : currentUser.masKahwin,
    });
    setSavedNotice('Profile changes saved.');
    setTimeout(() => setSavedNotice(''), 3000);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#AD873E]">
            Owner Privacy &amp; Profile Management
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#4A153B] sm:text-4xl">
            My Profile
          </h1>
        </div>
        <button
          type="button"
          onClick={onRestartOnboarding}
          className="flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#4A153B] transition-colors hover:border-[#4A153B] hover:bg-[#F3EFE9]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Run Onboarding Gate</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: Live Card Preview & Privacy Toggles */}
        <div className="space-y-6 lg:col-span-5">
          {/* Live Modesty & Privacy Controls */}
          <div className="rounded-3xl border border-[#E6DFD6] bg-white p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#4A153B]">
                Modesty &amp; Privacy Controls
              </h2>
              <p className="mt-1 text-xs text-[#5E5058]">
                Only you can toggle photo visibility or hide your location.
              </p>
            </div>

            {/* PhotoRevealed Owner Toggle */}
            <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#21171D]">
                    PhotoRevealed
                  </p>
                  <p className="text-xs text-[#5E5058]">
                    {currentUser.photoRevealed
                      ? 'Visible cleanly on Discover'
                      : 'Blurred with Modesty Photo Guard'}
                  </p>
                </div>
                <div className="inline-flex rounded-xl border border-[#E6DFD6] bg-white p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTogglePhotoRevealed(true)}
                    className={`flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                      currentUser.photoRevealed
                        ? 'bg-[#4A153B] text-white'
                        : 'text-[#5E5058] hover:text-[#21171D]'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTogglePhotoRevealed(false)}
                    className={`flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                      !currentUser.photoRevealed
                        ? 'bg-[#4A153B] text-white'
                        : 'text-[#5E5058] hover:text-[#21171D]'
                    }`}
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    No
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E6DFD6]">
                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-[#4A153B]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#4A153B] transition-colors hover:bg-[#4A153B] hover:text-white">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload New Photo</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
                {photoFeedback && (
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                    {photoFeedback}
                  </span>
                )}
                {photoError && (
                  <span className="flex items-center gap-1 text-xs font-medium text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {photoError}
                  </span>
                )}
              </div>
            </div>

            {/* Optional Photo Verification Security States */}
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                verificationStatus === 'needs-reverification'
                  ? 'border-amber-300 bg-amber-50/70'
                  : verificationStatus === 'verified'
                    ? 'border-emerald-200 bg-emerald-50/60'
                    : 'border-[#E6DFD6] bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {verificationStatus === 'verified' ? (
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  ) : verificationStatus === 'needs-reverification' ? (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  ) : (
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#AD873E]" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#21171D]">
                      {verificationStatus === 'verified'
                        ? 'Photo Verified'
                        : verificationStatus === 'needs-reverification'
                          ? 'Re-Verification Needed'
                          : 'Photo Verification (Optional)'}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5E5058]">
                      {verificationStatus === 'verified'
                        ? `${currentUser.photoVerifiedAt ?? 'Verified'} · Your badge is shown on Discover while your modesty setting stays unchanged.`
                        : verificationStatus === 'needs-reverification'
                          ? 'Your photo was changed, so your previous badge was paused for member safety. Verify your new photo to restore it.'
                          : 'Stay unverified or complete a quick private pose check to earn a Photo Verified badge.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-[#5E5058]">
                  {verificationStatus === 'verified'
                    ? 'Optional badge active'
                    : 'Completely optional'}
                </span>
                {verificationStatus === 'verified' ? (
                  <button
                    type="button"
                    onClick={() => setShowVerifyModal(true)}
                    className="min-h-[36px] rounded-xl border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:border-emerald-400"
                  >
                    Re-verify
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowVerifyModal(true)}
                    className="min-h-[38px] rounded-xl bg-[#4A153B] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
                  >
                    {verificationStatus === 'needs-reverification'
                      ? 'Verify New Photo'
                      : 'Verify Photo'}
                  </button>
                )}
              </div>
            </div>

            {/* Show_Location Toggle */}
            <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#21171D]">
                    Show_Location
                  </p>
                  <p className="text-xs text-[#5E5058]">
                    Display city/state or privacy banner
                  </p>
                </div>
                <div className="inline-flex rounded-xl border border-[#E6DFD6] bg-white p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleShowLocation(true)}
                    className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      currentUser.showLocation
                        ? 'bg-[#4A153B] text-white'
                        : 'text-[#5E5058] hover:text-[#21171D]'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleShowLocation(false)}
                    className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      !currentUser.showLocation
                        ? 'bg-[#4A153B] text-white'
                        : 'text-[#5E5058] hover:text-[#21171D]'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-[#5E5058]">
                <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>Shown on Discover as:</span>
                <strong className="text-[#4A153B]">{locationInfo.text}</strong>
              </p>
            </div>
          </div>

          {/* Public Profile Card Preview */}
          <div className="overflow-hidden rounded-3xl border border-[#E6DFD6] bg-white shadow-sm">
            <div className="border-b border-[#E6DFD6] bg-[#FAF8F5] px-5 py-3 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#4A153B]">
                Live Match Card Preview
              </span>
              <span className="flex items-center gap-1 text-[#5E5058]">
                {!currentUser.photoRevealed && (
                  <>
                    <Lock className="h-3 w-3 text-[#C5A059]" />
                    <span>Guarded</span>
                  </>
                )}
              </span>
            </div>
            <ModestyImage
              src={currentUser.photoUrl}
              alt={currentUser.nickname}
              name={currentUser.nickname}
              photoRevealed={currentUser.photoRevealed}
              className="aspect-[4/4] w-full"
            />
            <div className="p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold text-[#21171D]">
                    {currentUser.nickname},{' '}
                    <span className="tabular-nums">{currentUser.age}</span>
                  </h3>
                  {verified && (
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Photo Verified</span>
                    </span>
                  )}
                </div>
                <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#4A153B] tabular-nums shrink-0">
                  <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                  {ratingSummary.label}
                </span>
              </div>
              <p className="text-xs text-[#5E5058]">
                {currentUser.religion} · {currentUser.gender} ·{' '}
                {currentUser.maritalStatus}
                {currentUser.polygynyIntention
                  ? ` · Seeking ${currentUser.polygynyIntention}`
                  : ''}
              </p>
              <p className="text-xs font-medium text-[#21171D]">
                {currentUser.occupation}
              </p>
              <p className="flex items-center gap-1.5 text-xs">
                <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                <span
                  className={
                    locationInfo.isHidden
                      ? 'italic font-semibold text-[#4A153B]'
                      : 'text-[#5E5058]'
                  }
                >
                  {locationInfo.text}
                </span>
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#5E5058]">
                <Shield className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>{getWaliStatusLabel(currentUser)}</span>
              </p>
              {previewMasKahwin.show && (
                <p className="flex items-start gap-1.5 text-xs">
                  <Coins className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                  <span className="text-[#5E5058]">
                    Mas Kahwin:{' '}
                    <span
                      className={
                        previewMasKahwin.isHiddenLocation
                          ? 'italic font-semibold text-[#4A153B]'
                          : 'font-semibold text-[#4A153B] tabular-nums'
                      }
                    >
                      {previewMasKahwin.valueText}
                    </span>
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Editable Profile Form & Received Peer Reviews */}
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleSaveDetails}
            className="rounded-3xl border border-[#E6DFD6] bg-white p-6 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#4A153B]">
              Profile Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#21171D]">
                  Nickname / Preferred Name
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21171D]">
                  City / State
                </label>
                <input
                  type="text"
                  list="profile-locations"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
                />
                <datalist id="profile-locations">
                  {MALAYSIAN_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#21171D]">
                  Education
                </label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#21171D]">
                  Occupation
                </label>
                <input
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#21171D]">
                Marriage Intentions
              </label>
              <textarea
                rows={3}
                value={marriageIntentions}
                onChange={(e) => setMarriageIntentions(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 space-y-3">
              <p className="text-xs font-semibold text-[#4A153B]">
                Wali Details
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <select
                  value={waliRelationship}
                  onChange={(e) =>
                    setWaliRelationship(e.target.value as WaliRelationship | '')
                  }
                  aria-label="Wali Relationship"
                  className="rounded-xl border border-[#E6DFD6] bg-white px-3 py-2 text-xs text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                >
                  <option value="">Wali Relationship...</option>
                  {WALI_RELATIONSHIPS.map((rel) => (
                    <option key={rel} value={rel}>
                      {rel}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={waliPhone}
                  onChange={(e) => setWaliPhone(e.target.value)}
                  placeholder="Wali Phone"
                  className="rounded-xl border border-[#E6DFD6] bg-white px-3 py-2 text-xs text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                />
                <input
                  type="email"
                  value={waliEmail}
                  onChange={(e) => setWaliEmail(e.target.value)}
                  placeholder="Wali Email"
                  className="rounded-xl border border-[#E6DFD6] bg-white px-3 py-2 text-xs text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                />
              </div>
            </div>

            {eligibleForMasKahwin && (
              <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FAF8F5] p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#4A153B]">
                      <Coins className="h-3.5 w-3.5 text-[#C5A059]" />
                      <span>Mas Kahwin Preference</span>
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#5E5058]">
                      {draftStateRate.amount !== null ? (
                        <>
                          Official minimum in{' '}
                          <strong className="text-[#21171D]">
                            {draftStateRate.state}
                          </strong>{' '}
                          ({currentUser.maritalStatus === 'Divorced' ||
                          currentUser.maritalStatus === 'Widowed'
                            ? 'Divorced / Widowed'
                            : 'Single'}
                          ):{' '}
                          <strong className="text-[#4A153B] tabular-nums">
                            {formatRinggit(draftStateRate.amount)}
                          </strong>
                          . You are free to adjust this higher or lower as you wish.
                        </>
                      ) : (
                        <>
                          {draftStateRate.state ? (
                            <>
                              <strong className="text-[#21171D]">
                                {draftStateRate.state}
                              </strong>{' '}
                              has no fixed minimum mas kahwin (by mutual
                              agreement). Set your preferred amount or leave it
                              blank.
                            </>
                          ) : (
                            <>
                              Add a Malaysian state in City / State above to see
                              its official minimum, or enter any preferred amount.
                            </>
                          )}
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative min-w-[160px] flex-1">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5E5058]">
                      RM
                    </span>
                    <input
                      type="number"
                      min={0}
                      step="0.50"
                      value={masKahwinInput}
                      onChange={(e) => setMasKahwinInput(e.target.value)}
                      placeholder={
                        draftStateRate.amount !== null
                          ? String(draftStateRate.amount)
                          : 'Mutual agreement'
                      }
                      aria-label="Preferred mas kahwin amount in RM"
                      className="min-h-[40px] w-full rounded-xl border border-[#E6DFD6] bg-white pl-10 pr-3 py-2 text-sm font-medium text-[#21171D] tabular-nums focus:border-[#4A153B] focus:outline-none"
                    />
                  </div>
                  {draftStateRate.amount !== null && (
                    <button
                      type="button"
                      onClick={() =>
                        setMasKahwinInput(String(draftStateRate.amount))
                      }
                      className="min-h-[40px] rounded-xl border border-[#E6DFD6] bg-white px-3 py-2 text-xs font-semibold text-[#4A153B] transition-colors hover:border-[#4A153B] whitespace-nowrap"
                    >
                      Use state min ({formatRinggit(draftStateRate.amount)})
                    </button>
                  )}
                  {masKahwinInput.trim() !== '' && (
                    <button
                      type="button"
                      onClick={() => setMasKahwinInput('')}
                      className="min-h-[40px] rounded-xl px-3 py-2 text-xs font-medium text-[#5E5058] hover:bg-white hover:text-[#21171D]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {validDraftMasKahwin !== null &&
                  draftStateRate.amount !== null &&
                  Math.abs(validDraftMasKahwin - draftStateRate.amount) >
                    0.001 && (
                    <p className="text-[11px] font-medium text-[#4A153B]">
                      {validDraftMasKahwin > draftStateRate.amount
                        ? `Adjusted above ${draftStateRate.state}'s minimum (${formatRinggit(draftStateRate.amount)}).`
                        : `Adjusted below ${draftStateRate.state}'s minimum (${formatRinggit(draftStateRate.amount)}) — verify statutory requirements with your state religious department before nikah.`}
                    </p>
                  )}

                <div className="rounded-xl border border-[#E6DFD6] bg-white px-3 py-2 text-[11px] text-[#5E5058]">
                  <span className="font-semibold text-[#21171D]">
                    Shown on your profile:{' '}
                  </span>
                  {currentUser.showLocation ? (
                    <span className="font-semibold text-[#4A153B] tabular-nums">
                      {validDraftMasKahwin !== null
                        ? formatRinggit(validDraftMasKahwin)
                        : draftStateRate.amount !== null
                          ? formatRinggit(draftStateRate.amount)
                          : 'By mutual agreement'}
                    </span>
                  ) : (
                    <span className="italic font-semibold text-[#4A153B]">
                      &ldquo;{HIDDEN_LOCATION_MAS_KAHWIN_TEXT}&rdquo;
                    </span>
                  )}{' '}
                  {!currentUser.showLocation && (
                    <span>(because Show_Location is Off)</span>
                  )}
                </div>

                <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#5E5058]">
                  <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#AD873E]" />
                  <span>
                    Rates are set by each state&apos;s Islamic religious department, may differ across states, and can change according to current regulations. Please verify the latest rate with your local PAID or SPPIM.
                  </span>
                </p>
              </div>
            )}

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#4A153B]">
                Interests
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {INTEREST_CATEGORIES.map((cat) => (
                  <div
                    key={cat.key}
                    className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-3.5"
                  >
                    <p className="text-xs font-semibold text-[#21171D]">
                      {cat.label}
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {cat.options.map((opt) => {
                        const checked = interests[cat.key].includes(opt);
                        return (
                          <label
                            key={opt}
                            className="flex cursor-pointer items-center gap-2 text-xs text-[#5E5058]"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleInterest(cat.key, opt)}
                              className="h-3.5 w-3.5 accent-[#4A153B] rounded"
                            />
                            <span
                              className={
                                checked ? 'font-semibold text-[#4A153B]' : ''
                              }
                            >
                              {opt}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD6] pt-4">
              {savedNotice ? (
                <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Check className="h-4 w-4" />
                  {savedNotice}
                </span>
              ) : (
                <span className="text-xs text-[#5E5058]">
                  Changes update your Discover card immediately.
                </span>
              )}
              <button
                type="submit"
                className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A153B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
              >
                <Save className="h-4 w-4" />
                <span>Save Profile</span>
              </button>
            </div>
          </form>

          {/* Received Peer Trust Reviews */}
          <div className="rounded-3xl border border-[#E6DFD6] bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#4A153B]">
                My Peer Trust Reviews
              </h2>
              <span className="flex items-center gap-1 text-sm font-semibold text-[#4A153B] tabular-nums">
                <Star className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                {ratingSummary.label}
              </span>
            </div>

            {myRatings.length === 0 ? (
              <p className="text-sm text-[#5E5058]">
                No peer reviews yet. Thoughtful conversations in Ta&apos;aruf build your community trust score.
              </p>
            ) : (
              <div className="divide-y divide-[#E6DFD6]">
                {myRatings.map((rev) => (
                  <div key={rev.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#21171D]">
                        Anonymous Member
                      </span>
                      <span className="flex items-center gap-1 text-[#4A153B] font-semibold tabular-nums">
                        <Star className="h-3 w-3 fill-[#C5A059] text-[#C5A059]" />
                        {rev.stars}.0 · {rev.createdAt}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#5E5058]">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Safety & Blocked Members */}
          <div className="rounded-3xl border border-[#E6DFD6] bg-white p-6 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#4A153B]">
                Blocked Members
              </h2>
              <p className="mt-1 text-xs text-[#5E5058]">
                Blocked accounts are hidden from Discover and cannot message you.
              </p>
            </div>

            {blockedProfiles.length === 0 ? (
              <p className="text-sm text-[#5E5058]">
                You haven&apos;t blocked any members. You can report or block an
                account anytime from a profile or conversation.
              </p>
            ) : (
              <div className="divide-y divide-[#E6DFD6]">
                {blockedProfiles.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3EFE9] text-xs font-semibold text-[#4A153B]">
                        {getInitials(member.nickname)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#21171D]">
                          {member.nickname}
                        </p>
                        <p className="truncate text-xs text-[#5E5058]">
                          {member.religion} · {member.occupation}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUnblockUser(member)}
                      className="min-h-[40px] shrink-0 rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#4A153B] transition-colors hover:border-[#4A153B] hover:bg-white"
                    >
                      Unblock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showVerifyModal && (
        <PhotoVerificationModal
          currentUser={currentUser}
          isReverification={verificationStatus === 'needs-reverification'}
          onClose={() => setShowVerifyModal(false)}
          onCompleteVerification={handleCompleteVerification}
        />
      )}
    </section>
  );
}
