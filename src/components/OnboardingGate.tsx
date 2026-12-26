import { ChangeEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Coins,
  Eye,
  EyeOff,
  Lock,
  MapPin,
  Scale,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  HIDDEN_LOCATION_MAS_KAHWIN_TEXT,
  INTEREST_CATEGORIES,
  MALAYSIAN_LOCATIONS,
  MALAYSIAN_STATES,
  MARITAL_STATUSES,
  POLYGYNY_OPTIONS,
  RELIGIONS,
  STATE_MAS_KAHWIN_RATES,
  WALI_RELATIONSHIPS,
} from '../data/constants';
import {
  Gender,
  MaritalStatus,
  PolygynyIntention,
  Religion,
  UserInterests,
  UserProfile,
  WaliRelationship,
} from '../types';
import {
  formatRinggit,
  getStateMasKahwinRate,
  validatePhotoFile,
} from '../utils/profileHelpers';

interface OnboardingGateProps {
  onComplete: (profile: UserProfile) => void;
}

interface KickOutModalState {
  title: string;
  message: string;
  reason: 'underage' | 'married-female' | 'four-wives';
}

const STEP_LABELS = [
  'Identity & Privacy',
  'Age Verification',
  'Gender & Marital Status',
  'Background & Wali',
  'Interests',
];

export function OnboardingGate({ onComplete }: OnboardingGateProps) {
  const [step, setStep] = useState(1);

  // Step 1
  const [nickname, setNickname] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoFeedback, setPhotoFeedback] = useState<string>('');
  const [photoError, setPhotoError] = useState<string>('');
  const [photoRevealed, setPhotoRevealed] = useState<boolean>(false);
  const [religion, setReligion] = useState<Religion | ''>('');
  const [location, setLocation] = useState('');
  const [showLocation, setShowLocation] = useState<boolean>(true);

  // Step 2
  const [ageInput, setAgeInput] = useState('');

  // Step 3
  const [gender, setGender] = useState<Gender | ''>('');
  const [maritalStatus, setMaritalStatus] = useState<MaritalStatus | ''>('');
  const [polygynyIntention, setPolygynyIntention] = useState<
    PolygynyIntention | ''
  >('');

  // Step 4
  const [education, setEducation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [marriageIntentions, setMarriageIntentions] = useState('');
  const [waliRelationship, setWaliRelationship] = useState<
    WaliRelationship | ''
  >('');
  const [waliPhone, setWaliPhone] = useState('');
  const [waliEmail, setWaliEmail] = useState('');
  const [masKahwinInput, setMasKahwinInput] = useState('');

  // Step 5
  const [interests, setInterests] = useState<UserInterests>({
    activities: [],
    foodAndDrink: [],
    sport: [],
    causes: [],
  });

  const [stepError, setStepError] = useState('');
  const [kickOutModal, setKickOutModal] = useState<KickOutModalState | null>(
    null
  );
  const [exitedGate, setExitedGate] = useState<KickOutModalState | null>(null);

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
        setPhotoUrl(reader.result);
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        setPhotoFeedback(`Uploaded ${file.name} (${sizeMb} MB)`);
      }
    };
    reader.readAsDataURL(file);
  }

  function triggerAgeGateCheck(rawAge: string): boolean {
    const trimmed = rawAge.trim();
    if (!trimmed) {
      setStepError('Please enter your age to continue.');
      return false;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed) || parsed <= 0 || !Number.isInteger(parsed)) {
      setStepError('Please enter a valid whole age.');
      return false;
    }
    if (parsed < 18) {
      setKickOutModal({
        reason: 'underage',
        title: 'Come Back When You Are 18+',
        message:
          "You have much more to explore in life! Come back when you're 18+.",
      });
      return false;
    }
    return true;
  }

  function checkGenderMaritalRule(
    nextGender: Gender | '',
    nextMarital: MaritalStatus | '',
    nextPolygyny: PolygynyIntention | ''
  ): boolean {
    if (nextGender === 'Female' && nextMarital === 'Married') {
      setKickOutModal({
        reason: 'married-female',
        title: 'Eligibility Notice',
        message:
          'Married women are not permitted on a matrimonial platform. Only Single (Never Married), Divorced, or Widowed women may proceed.',
      });
      return false;
    }
    if (
      nextGender === 'Male' &&
      nextMarital === 'Married' &&
      nextPolygyny === 'Already have 4 wives'
    ) {
      setKickOutModal({
        reason: 'four-wives',
        title: 'Maximum Capacity Reached',
        message:
          'MashaAllah brother, you already have soo much on your plate!',
      });
      return false;
    }
    return true;
  }

  function handleSelectGender(nextGender: Gender) {
    setGender(nextGender);
    setStepError('');
    if (nextGender === 'Female') {
      setPolygynyIntention('');
    }
    checkGenderMaritalRule(nextGender, maritalStatus, polygynyIntention);
  }

  function handleSelectMaritalStatus(nextStatus: MaritalStatus) {
    setMaritalStatus(nextStatus);
    setStepError('');
    if (nextStatus !== 'Married') {
      setPolygynyIntention('');
    }
    checkGenderMaritalRule(gender, nextStatus, polygynyIntention);
  }

  function handleSelectPolygyny(nextPolygyny: PolygynyIntention) {
    setPolygynyIntention(nextPolygyny);
    setStepError('');
    checkGenderMaritalRule(gender, maritalStatus, nextPolygyny);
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

  function handleNextStep() {
    setStepError('');

    if (step === 1) {
      if (!nickname.trim()) {
        setStepError('Please enter your nickname or preferred name.');
        return;
      }
      if (!religion) {
        setStepError('Please select your religious background.');
        return;
      }
      if (!location.trim()) {
        setStepError('Please enter your city or state in Malaysia.');
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!triggerAgeGateCheck(ageInput)) {
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (!gender) {
        setStepError('Please select your gender.');
        return;
      }
      if (!maritalStatus) {
        setStepError('Please select your marital status.');
        return;
      }
      if (!checkGenderMaritalRule(gender, maritalStatus, polygynyIntention)) {
        return;
      }
      if (gender === 'Male' && maritalStatus === 'Married' && !polygynyIntention) {
        setStepError('Please specify which wife you are seeking.');
        return;
      }
      setStep(4);
      return;
    }

    if (step === 4) {
      if (!education.trim()) {
        setStepError('Please enter your highest qualification or field of study.');
        return;
      }
      if (!occupation.trim()) {
        setStepError('Please enter your occupation or profession.');
        return;
      }
      if (!marriageIntentions.trim()) {
        setStepError('Please share your marriage intentions and timeline.');
        return;
      }
      setStep(5);
    }
  }

  function handleSubmitOnboarding() {
    setStepError('');
    const totalSelected =
      interests.activities.length +
      interests.foodAndDrink.length +
      interests.sport.length +
      interests.causes.length;

    if (totalSelected === 0) {
      setStepError('Please select at least one interest so matches can get to know you.');
      return;
    }

    // Final safety re-validation
    const age = Number(ageInput);
    if (age < 18) {
      triggerAgeGateCheck(ageInput);
      return;
    }
    if (!checkGenderMaritalRule(gender, maritalStatus, polygynyIntention)) {
      return;
    }

    const newProfile: UserProfile = {
      id: `user-${Date.now()}`,
      nickname: nickname.trim(),
      age,
      gender: gender as Gender,
      religion: religion as Religion,
      maritalStatus: maritalStatus as MaritalStatus,
      polygynyIntention:
        gender === 'Male' &&
        maritalStatus === 'Married' &&
        polygynyIntention &&
        polygynyIntention !== 'Already have 4 wives'
          ? polygynyIntention
          : undefined,
      location: location.trim(),
      showLocation,
      photoUrl,
      photoRevealed,
      photoVerificationStatus: 'unverified',
      education: education.trim(),
      occupation: occupation.trim(),
      marriageIntentions: marriageIntentions.trim(),
      wali: {
        relationship: waliRelationship,
        phone: waliPhone.trim() || undefined,
        email: waliEmail.trim() || undefined,
      },
      interests,
      masKahwin:
        religion === 'Muslim' &&
        gender === 'Female' &&
        masKahwinInput.trim() !== '' &&
        Number.isFinite(Number(masKahwinInput)) &&
        Number(masKahwinInput) >= 0
          ? Number(masKahwinInput)
          : null,
    };

    onComplete(newProfile);
  }

  function handleExitFromModal() {
    if (kickOutModal) {
      setExitedGate(kickOutModal);
      setKickOutModal(null);
    }
  }

  if (exitedGate) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl items-center justify-center px-4 py-12">
        <div className="w-full rounded-3xl border border-[#E6DFD6] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4A153B]/10 text-[#4A153B]">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="font-display mt-5 text-3xl font-bold text-[#4A153B]">
            {exitedGate.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5E5058]">
            {exitedGate.message}
          </p>
          <div className="mt-6 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-xs text-[#5E5058]">
            Access to Mawaddah has been closed in accordance with our Shariah-compliant eligibility rules.
          </div>
          <p className="mt-5 text-xs text-[#5E5058]">
            Live Demo Presenter? Use the <strong className="text-[#4A153B]">Quick Demo Profile Switcher</strong> in the top corner to switch accounts or restart onboarding.
          </p>
        </div>
      </div>
    );
  }

  const locationPreview = showLocation
    ? location.trim() || 'Your City, State'
    : religion === 'Muslim'
      ? "Under Allah's sky"
      : 'Under the same sky';

  const onboardingStateRate = getStateMasKahwinRate(
    location,
    (maritalStatus || 'Single (Never Married)') as MaritalStatus,
    MALAYSIAN_STATES,
    STATE_MAS_KAHWIN_RATES
  );
  const parsedOnboardingMasKahwin =
    masKahwinInput.trim() === '' ? null : Number(masKahwinInput);
  const validOnboardingMasKahwin =
    parsedOnboardingMasKahwin !== null &&
    Number.isFinite(parsedOnboardingMasKahwin) &&
    parsedOnboardingMasKahwin >= 0
      ? parsedOnboardingMasKahwin
      : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Intro Heading */}
      <div className="mb-8 text-center">
        <img
          src="/assets/aistudio/Mawaddah_dating_app_logo_7731b015.png"
          alt="Mawaddah official logo"
          className="mx-auto mb-5 h-28 w-28 rounded-3xl border border-[#E6DFD6] object-cover shadow-sm sm:h-32 sm:w-32"
        />
        <p className="text-xs font-semibold tracking-wider text-[#AD873E]">
          Shariah-Compliant &amp; Privacy-First Ta&apos;aruf
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-[#4A153B] sm:text-4xl text-balance">
          Begin Your Matrimonial Journey with Clarity
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5E5058]">
          Complete this short eligibility and profile setup before entering Mawaddah. Open to Malaysians of all backgrounds seeking purposeful marriage.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#5E5058]">
          <span className="font-semibold text-[#4A153B] tabular-nums">
            Step {step} of 5
          </span>
          <span>{STEP_LABELS[step - 1]}</span>
        </div>
        <div className="mt-2.5 grid grid-cols-5 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const active = stepNum === step;
            const done = stepNum < step;
            return (
              <div
                key={label}
                className={`h-1.5 rounded-full transition-colors ${
                  done
                    ? 'bg-[#C5A059]'
                    : active
                      ? 'bg-[#4A153B]'
                      : 'bg-[#E6DFD6]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="rounded-3xl border border-[#E6DFD6] bg-white p-6 shadow-sm sm:p-8">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#21171D]">
                Basic Identity &amp; Privacy Toggles
              </h2>
              <p className="mt-1 text-sm text-[#5E5058]">
                Control what matches see from the very first moment.
              </p>
            </div>

            <div>
              <label
                htmlFor="nickname"
                className="block text-sm font-semibold text-[#21171D]"
              >
                Nickname or preferred name shown to potential matches{' '}
                <span className="text-[#4A153B]">*</span>
              </label>
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="e.g., Nurul Iman, Daniel Lim, Amirul"
                className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-sm text-[#21171D] placeholder:text-[#5E5058]/60 focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Profile Photo & PhotoRevealed */}
            <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 sm:p-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E6DFD6] bg-white">
                  {photoUrl ? (
                    <>
                      <img
                        src={photoUrl}
                        alt="Profile preview"
                        className={`h-full w-full object-cover transition-all ${
                          photoRevealed ? '' : 'blur-md scale-105 brightness-90'
                        }`}
                      />
                      {!photoRevealed && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#21171D]/35">
                          <Lock className="h-5 w-5 text-[#C5A059]" />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-[#5E5058]">
                      <Upload className="h-5 w-5 text-[#C5A059]" />
                      <span className="mt-1 text-[10px] font-medium">
                        No photo
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-[#21171D]">
                      Profile Photo (Optional)
                    </p>
                    <p className="text-xs text-[#5E5058]">
                      Accepts JPG, PNG, or WebP up to 5 MB.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-[#4A153B]/30 bg-white px-4 py-2 text-xs font-semibold text-[#4A153B] transition-colors hover:bg-[#4A153B] hover:text-white">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{photoUrl ? 'Replace Photo' : 'Choose Photo'}</span>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                    {photoUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoUrl('');
                          setPhotoFeedback('');
                          setPhotoError('');
                        }}
                        className="min-h-[40px] rounded-xl px-3 py-2 text-xs font-medium text-[#5E5058] hover:bg-white hover:text-[#21171D]"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  {photoFeedback && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                      {photoFeedback}
                    </p>
                  )}
                  {photoError && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {photoError}
                    </p>
                  )}

                  <div className="pt-2 border-t border-[#E6DFD6]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#21171D]">
                          PhotoRevealed Toggle
                        </p>
                        <p className="text-[11px] text-[#5E5058]">
                          If &ldquo;No&rdquo;, your photo is blurred behind Modesty Photo Guard.
                        </p>
                      </div>
                      <div className="inline-flex rounded-xl border border-[#E6DFD6] bg-white p-1">
                        <button
                          type="button"
                          onClick={() => setPhotoRevealed(true)}
                          className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                            photoRevealed
                              ? 'bg-[#4A153B] text-white'
                              : 'text-[#5E5058] hover:text-[#21171D]'
                          }`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhotoRevealed(false)}
                          className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                            !photoRevealed
                              ? 'bg-[#4A153B] text-white'
                              : 'text-[#5E5058] hover:text-[#21171D]'
                          }`}
                        >
                          <EyeOff className="h-3.5 w-3.5" />
                          No
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Religious Background */}
            <div>
              <label
                htmlFor="religion"
                className="block text-sm font-semibold text-[#21171D]"
              >
                Religious Background <span className="text-[#4A153B]">*</span>
              </label>
              <select
                id="religion"
                value={religion}
                onChange={(e) => setReligion(e.target.value as Religion | '')}
                className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              >
                <option value="">Select your religious background...</option>
                {RELIGIONS.map((rel) => (
                  <option key={rel} value={rel}>
                    {rel}
                  </option>
                ))}
              </select>
            </div>

            {/* Location & Show_Location */}
            <div className="space-y-3 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 sm:p-5">
              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-semibold text-[#21171D]"
                >
                  Location (City / State in Malaysia){' '}
                  <span className="text-[#4A153B]">*</span>
                </label>
                <input
                  id="location"
                  type="text"
                  list="malaysian-locations"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Shah Alam, Selangor"
                  className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-white px-4 py-3 text-sm text-[#21171D] placeholder:text-[#5E5058]/60 focus:border-[#4A153B] focus:outline-none"
                />
                <datalist id="malaysian-locations">
                  {MALAYSIAN_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6DFD6]">
                <div>
                  <p className="text-xs font-semibold text-[#21171D]">
                    Show_Location Toggle
                  </p>
                  <p className="text-[11px] text-[#5E5058]">
                    Hide your exact city/state with a poetic privacy badge.
                  </p>
                </div>
                <div className="inline-flex rounded-xl border border-[#E6DFD6] bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setShowLocation(true)}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      showLocation
                        ? 'bg-[#4A153B] text-white'
                        : 'text-[#5E5058] hover:text-[#21171D]'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLocation(false)}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      !showLocation
                        ? 'bg-[#4A153B] text-white'
                        : 'text-[#5E5058] hover:text-[#21171D]'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#C5A059]/40 bg-white px-3.5 py-2.5 text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                <span className="text-[#5E5058]">Profile card will show:</span>
                <span className="font-semibold text-[#4A153B]">
                  {locationPreview}
                </span>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#21171D]">
                Age Verification Gate
              </h2>
              <p className="mt-1 text-sm text-[#5E5058]">
                Mawaddah is strictly for consenting adults aged 18 and above.
              </p>
            </div>

            <div>
              <label
                htmlFor="age"
                className="block text-sm font-semibold text-[#21171D]"
              >
                Your Age <span className="text-[#4A153B]">*</span>
              </label>
              <input
                id="age"
                type="number"
                min={1}
                max={99}
                value={ageInput}
                onChange={(e) => {
                  setAgeInput(e.target.value);
                  setStepError('');
                }}
                onBlur={() => {
                  if (ageInput.trim() !== '' && Number(ageInput) < 18) {
                    triggerAgeGateCheck(ageInput);
                  }
                }}
                placeholder="Enter your age (minimum 18)"
                className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-base font-medium text-[#21171D] tabular-nums focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
              <p className="mt-2 text-xs text-[#5E5058]">
                Applicants under 18 years old are not eligible to register.
              </p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#21171D]">
                Gender &amp; Marital Status Gate
              </h2>
              <p className="mt-1 text-sm text-[#5E5058]">
                Guided by Shariah-compliant matrimonial eligibility and full transparency.
              </p>
            </div>

            <div>
              <p className="block text-sm font-semibold text-[#21171D]">
                Gender <span className="text-[#4A153B]">*</span>
              </p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {(['Male', 'Female'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleSelectGender(g)}
                    className={`flex min-h-[48px] items-center justify-center rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      gender === g
                        ? 'border-[#4A153B] bg-[#4A153B] text-white'
                        : 'border-[#E6DFD6] bg-[#FAF8F5] text-[#21171D] hover:border-[#4A153B]/50'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="maritalStatus"
                className="block text-sm font-semibold text-[#21171D]"
              >
                Marital Status <span className="text-[#4A153B]">*</span>
              </label>
              <select
                id="maritalStatus"
                value={maritalStatus}
                onChange={(e) =>
                  handleSelectMaritalStatus(e.target.value as MaritalStatus)
                }
                className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              >
                <option value="">Select your marital status...</option>
                {MARITAL_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {gender === 'Male' && maritalStatus === 'Married' && (
              <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FAF8F5] p-4 sm:p-5">
                <label
                  htmlFor="polygynyIntention"
                  className="block text-sm font-semibold text-[#4A153B]"
                >
                  Looking for which wife? <span className="text-[#4A153B]">*</span>
                </label>
                <p className="mt-1 text-xs text-[#5E5058]">
                  Polygyny intentions are displayed transparently on your profile for honesty and clarity.
                </p>
                <select
                  id="polygynyIntention"
                  value={polygynyIntention}
                  onChange={(e) =>
                    handleSelectPolygyny(e.target.value as PolygynyIntention)
                  }
                  className="mt-3 w-full rounded-xl border border-[#E6DFD6] bg-white px-4 py-3 text-sm text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                >
                  <option value="">Please select...</option>
                  {POLYGYNY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E6DFD6] bg-white px-3 py-2.5 text-xs leading-relaxed text-[#5E5058]">
                  <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#AD873E]" />
                  <p>
                    Under Malaysian law (<span className="font-semibold text-[#21171D]">Section 23, Act 303</span>), married men require <span className="font-semibold text-[#4A153B]">prior written Syariah Court approval</span> before entering a polygamous marriage.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#21171D]">
                Background, Intentions &amp; Wali Details
              </h2>
              <p className="mt-1 text-sm text-[#5E5058]">
                Help potential matches understand your readiness and family support.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="education"
                  className="block text-sm font-semibold text-[#21171D]"
                >
                  Education <span className="text-[#4A153B]">*</span>
                </label>
                <input
                  id="education"
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g., B.Sc. Computer Science, IIUM"
                  className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="occupation"
                  className="block text-sm font-semibold text-[#21171D]"
                >
                  Occupation <span className="text-[#4A153B]">*</span>
                </label>
                <input
                  id="occupation"
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  placeholder="e.g., Civil Engineer, Educator"
                  className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="marriageIntentions"
                className="block text-sm font-semibold text-[#21171D]"
              >
                Marriage Intentions <span className="text-[#4A153B]">*</span>
              </label>
              <textarea
                id="marriageIntentions"
                rows={3}
                value={marriageIntentions}
                onChange={(e) => setMarriageIntentions(e.target.value)}
                placeholder="Share your timeline, readiness, and what matters most in a spouse..."
                className="mt-2 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-sm text-[#21171D] focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 sm:p-5 space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#4A153B]">
                  Wali / Family Guardian Details{' '}
                  <span className="font-normal text-[#5E5058]">
                    (
                    {religion === 'Muslim' && gender === 'Female'
                      ? 'Strongly Recommended'
                      : 'Optional'}
                    )
                  </span>
                </p>
                <p className="mt-1 text-xs text-[#5E5058]">
                  Involving a Wali or trusted family representative nurtures trust and blessing in ta&apos;aruf.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="waliRelationship"
                    className="block text-xs font-semibold text-[#21171D]"
                  >
                    Wali_Relationship
                  </label>
                  <select
                    id="waliRelationship"
                    value={waliRelationship}
                    onChange={(e) =>
                      setWaliRelationship(e.target.value as WaliRelationship | '')
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-white px-3 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                  >
                    <option value="">Select...</option>
                    {WALI_RELATIONSHIPS.map((rel) => (
                      <option key={rel} value={rel}>
                        {rel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="waliPhone"
                    className="block text-xs font-semibold text-[#21171D]"
                  >
                    Wali_Phone
                  </label>
                  <input
                    id="waliPhone"
                    type="tel"
                    value={waliPhone}
                    onChange={(e) => setWaliPhone(e.target.value)}
                    placeholder="+60 12-345 6789"
                    className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-white px-3 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waliEmail"
                    className="block text-xs font-semibold text-[#21171D]"
                  >
                    Wali_Email
                  </label>
                  <input
                    id="waliEmail"
                    type="email"
                    value={waliEmail}
                    onChange={(e) => setWaliEmail(e.target.value)}
                    placeholder="wali@example.my"
                    className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-white px-3 py-2.5 text-sm text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {religion === 'Muslim' && gender === 'Female' && (
              <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FAF8F5] p-4 sm:p-5 space-y-3">
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#4A153B]">
                    <Coins className="h-4 w-4 text-[#C5A059]" />
                    <span>Mas Kahwin Preference</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E5058]">
                    {onboardingStateRate.amount !== null ? (
                      <>
                        Official minimum in{' '}
                        <strong className="text-[#21171D]">
                          {onboardingStateRate.state}
                        </strong>
                        :{' '}
                        <strong className="text-[#4A153B] tabular-nums">
                          {formatRinggit(onboardingStateRate.amount)}
                        </strong>
                        . Feel free to adjust this higher or lower according to
                        your preference.
                      </>
                    ) : onboardingStateRate.state ? (
                      <>
                        <strong className="text-[#21171D]">
                          {onboardingStateRate.state}
                        </strong>{' '}
                        has no fixed minimum mas kahwin (by mutual agreement).
                        You can enter a preferred amount or leave it blank.
                      </>
                    ) : (
                      <>
                        Enter your preferred mas kahwin amount or leave it blank
                        to use your state&apos;s minimum.
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative min-w-[160px] flex-1">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5E5058]">
                      RM
                    </span>
                    <input
                      id="onboardingMasKahwin"
                      type="number"
                      min={0}
                      step="0.50"
                      value={masKahwinInput}
                      onChange={(e) => setMasKahwinInput(e.target.value)}
                      placeholder={
                        onboardingStateRate.amount !== null
                          ? String(onboardingStateRate.amount)
                          : 'Mutual agreement'
                      }
                      className="min-h-[42px] w-full rounded-xl border border-[#E6DFD6] bg-white pl-10 pr-3 py-2 text-sm font-medium text-[#21171D] tabular-nums focus:border-[#4A153B] focus:outline-none"
                    />
                  </div>
                  {onboardingStateRate.amount !== null && (
                    <button
                      type="button"
                      onClick={() =>
                        setMasKahwinInput(String(onboardingStateRate.amount))
                      }
                      className="min-h-[42px] rounded-xl border border-[#E6DFD6] bg-white px-3.5 py-2 text-xs font-semibold text-[#4A153B] transition-colors hover:border-[#4A153B] whitespace-nowrap"
                    >
                      Use state min ({formatRinggit(onboardingStateRate.amount)})
                    </button>
                  )}
                </div>

                <div className="rounded-xl border border-[#E6DFD6] bg-white px-3.5 py-2 text-xs text-[#5E5058]">
                  <span className="font-semibold text-[#21171D]">
                    Profile will display:{' '}
                  </span>
                  {showLocation ? (
                    <span className="font-semibold text-[#4A153B] tabular-nums">
                      {validOnboardingMasKahwin !== null
                        ? formatRinggit(validOnboardingMasKahwin)
                        : onboardingStateRate.amount !== null
                          ? formatRinggit(onboardingStateRate.amount)
                          : 'By mutual agreement'}
                    </span>
                  ) : (
                    <span className="italic font-semibold text-[#4A153B]">
                      &ldquo;{HIDDEN_LOCATION_MAS_KAHWIN_TEXT}&rdquo;
                    </span>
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
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#21171D]">
                Your Interests &amp; Values
              </h2>
              <p className="mt-1 text-sm text-[#5E5058]">
                Select the activities, food, sports, and causes that reflect your everyday rhythm.
              </p>
            </div>

            <div className="space-y-6">
              {INTEREST_CATEGORIES.map((category) => (
                <div
                  key={category.key}
                  className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4"
                >
                  <p className="text-sm font-semibold text-[#4A153B]">
                    {category.label}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {category.options.map((option) => {
                      const checked = interests[category.key].includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2 text-sm transition-colors ${
                            checked
                              ? 'border-[#4A153B] bg-[#4A153B]/5 font-semibold text-[#4A153B]'
                              : 'border-[#E6DFD6] bg-white text-[#21171D] hover:border-[#C5A059]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleInterest(category.key, option)}
                            className="h-4 w-4 accent-[#4A153B] rounded"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {stepError && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{stepError}</span>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E6DFD6] pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setStepError('');
                setStep((prev) => Math.max(1, prev - 1));
              }}
              className="flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6DFD6] bg-white px-4 py-2.5 text-sm font-semibold text-[#21171D] transition-colors hover:bg-[#FAF8F5]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A153B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#340D29]"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitOnboarding}
              className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A153B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#340D29]"
            >
              <Check className="h-4 w-4" />
              <span>Enter Mawaddah</span>
            </button>
          )}
        </div>
      </div>

      {/* Strict Eligibility Kick-Out Modal */}
      {kickOutModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kickout-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#21171D]/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#E6DFD6] bg-white p-6 text-center shadow-2xl sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#4A153B]/10 text-[#4A153B]">
              <X className="h-6 w-6" />
            </div>
            <h3
              id="kickout-title"
              className="font-display mt-4 text-2xl font-bold text-[#4A153B]"
            >
              {kickOutModal.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5058]">
              {kickOutModal.message}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={handleExitFromModal}
                className="min-h-[44px] w-full rounded-xl bg-[#4A153B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#340D29]"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
