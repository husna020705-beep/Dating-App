import { ChangeEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  BadgeCheck,
  Camera,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { UserProfile } from '../types';
import { validatePhotoFile } from '../utils/profileHelpers';

interface PhotoVerificationModalProps {
  currentUser: UserProfile;
  isReverification?: boolean;
  onClose: () => void;
  onCompleteVerification: (verifiedAt: string) => void;
}

const POSE_PROMPTS = [
  'Look slightly to your left with a relaxed, neutral expression.',
  'Hold up two fingers beside your cheek so your face remains clear.',
  'Look straight into the camera and smile softly.',
  'Tilt your head slightly to the right in good natural lighting.',
];

const CHECK_STEPS = [
  'Checking image clarity and lighting...',
  'Comparing facial structure with your profile photo...',
  'Confirming modesty & authenticity standards...',
];

export function PhotoVerificationModal({
  currentUser,
  isReverification = false,
  onClose,
  onCompleteVerification,
}: PhotoVerificationModalProps) {
  const [step, setStep] = useState<'consent' | 'capture' | 'review' | 'done'>(
    'consent'
  );
  const [consented, setConsented] = useState(false);
  const [poseIndex, setPoseIndex] = useState(() =>
    Math.floor(Math.random() * POSE_PROMPTS.length)
  );
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);
  const [usedDemoSelfie, setUsedDemoSelfie] = useState(false);
  const [error, setError] = useState('');
  const [reviewProgress, setReviewProgress] = useState(0);
  const [verifiedLabel] = useState(() =>
    new Date().toLocaleDateString('en-MY', {
      month: 'short',
      year: 'numeric',
    })
  );

  useEffect(() => {
    if (step !== 'review') return;

    const t1 = window.setTimeout(() => setReviewProgress(1), 750);
    const t2 = window.setTimeout(() => setReviewProgress(2), 1550);
    const t3 = window.setTimeout(() => {
      setReviewProgress(3);
      setStep('done');
    }, 2350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [step]);

  function handleShufflePose() {
    setPoseIndex((prev) => (prev + 1) % POSE_PROMPTS.length);
  }

  function handleSelfieChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    const check = validatePhotoFile(file);
    if (!check.valid) {
      setError(check.error || 'Please choose a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelfiePreview(reader.result);
        setUsedDemoSelfie(false);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleStartReview(demoMode = false) {
    if (demoMode) {
      setUsedDemoSelfie(true);
      setSelfiePreview(null);
      setError('');
    } else if (!selfiePreview) {
      setError(
        'Please capture or upload a selfie, or choose the demo test check below.'
      );
      return;
    }
    setReviewProgress(0);
    setStep('review');
  }

  function handleFinish() {
    onCompleteVerification(`Verified ${verifiedLabel}`);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-verify-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#21171D]/60 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-[#E6DFD6] bg-white shadow-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E6DFD6] bg-[#FAF8F5] px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#4A153B]/10 text-[#4A153B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#AD873E]">
                Optional · Prototype Simulation
              </p>
              <h2
                id="photo-verify-title"
                className="font-display text-2xl font-bold text-[#4A153B]"
              >
                {isReverification ? 'Re-Verify Your Photo' : 'Photo Verification'}
              </h2>
            </div>
          </div>
          {step !== 'review' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo verification"
              className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-[#5E5058] hover:bg-white hover:text-[#21171D]"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-6 space-y-5">
          {step === 'consent' && (
            <>
              <p className="text-sm leading-relaxed text-[#21171D]">
                {isReverification
                  ? 'Because you updated your profile photo, verifying your new photo restores your Photo Verified badge and protects community trust.'
                  : 'Earn a Photo Verified badge so potential matches know your profile photo is genuinely you. Verification is completely optional—you can remain unverified and continue using Mawaddah anytime.'}
              </p>

              <div className="space-y-3 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#5E5058]">
                <div className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#AD873E]" />
                  <p>
                    <strong className="text-[#21171D]">Modesty-First Privacy:</strong>{' '}
                    Your verification selfie is <strong className="text-[#21171D]">never shown</strong> to other members. Even after verification, your profile photo stays blurred unless you set <strong className="text-[#4A153B]">PhotoRevealed</strong> to Yes.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#AD873E]" />
                  <p>
                    <strong className="text-[#21171D]">PDPA 2010 Alignment:</strong>{' '}
                    In this prototype, your selfie preview stays in memory only and is discarded immediately. In production, it would run through encrypted e-KYC liveness checking and auto-delete after verification.
                  </p>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E6DFD6] bg-white p-4 text-xs leading-relaxed text-[#21171D]">
                <input
                  type="checkbox"
                  checked={consented}
                  onChange={(e) => setConsented(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#4A153B] rounded"
                />
                <span>
                  I understand this is a simulated verification flow and consent to comparing my check selfie privately against my profile photo.
                </span>
              </label>
            </>
          )}

          {step === 'capture' && (
            <>
              <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FAF8F5] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold tracking-wider text-[#AD873E]">
                    Guided Liveness Pose
                  </p>
                  <button
                    type="button"
                    onClick={handleShufflePose}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A153B] hover:underline"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>New pose</span>
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#21171D]">
                  {POSE_PROMPTS[poseIndex]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#5E5058]">
                    Your Profile Photo
                  </p>
                  <div className="overflow-hidden rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] aspect-[3/4]">
                    {currentUser.photoUrl ? (
                      <img
                        src={currentUser.photoUrl}
                        alt={currentUser.nickname}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center px-3 text-center text-xs text-[#5E5058]">
                        No photo uploaded yet
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#5E5058]">
                    Private Check Selfie
                  </p>
                  <label className="group flex aspect-[3/4] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#C5A059]/70 bg-[#FAF8F5] text-center transition-colors hover:border-[#4A153B] hover:bg-[#F3EFE9]">
                    {selfiePreview ? (
                      <img
                        src={selfiePreview}
                        alt="Verification selfie preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="space-y-2 p-3">
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4A153B] shadow-sm">
                          <Camera className="h-5 w-5" />
                        </div>
                        <p className="text-xs font-semibold text-[#4A153B]">
                          Take Selfie or Upload
                        </p>
                        <p className="text-[10px] text-[#5E5058]">
                          JPG, PNG, WebP · max 5 MB
                        </p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                      capture="user"
                      onChange={handleSelfieChange}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              <div className="rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-[11px] text-[#5E5058]">
                Presenting without a webcam? You can use{' '}
                <button
                  type="button"
                  onClick={() => handleStartReview(true)}
                  className="font-semibold text-[#4A153B] underline hover:text-[#340D29]"
                >
                  Skip camera &amp; run demo check
                </button>{' '}
                to demonstrate the verification flow.
              </div>
            </>
          )}

          {step === 'review' && (
            <div className="py-4 space-y-6">
              <div className="text-center space-y-2">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4A153B]/10 text-[#4A153B]">
                  <Loader2 className="h-7 w-7 animate-spin" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#4A153B]">
                  Verifying Your Photo
                </h3>
                <p className="text-xs text-[#5E5058]">
                  {usedDemoSelfie
                    ? 'Running simulated prototype authenticity check...'
                    : 'Privately comparing your check selfie with your profile photo...'}
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4">
                {CHECK_STEPS.map((label, idx) => {
                  const completed = reviewProgress > idx;
                  const active = reviewProgress === idx;
                  return (
                    <div
                      key={label}
                      className="flex items-center gap-3 text-xs font-medium"
                    >
                      {completed ? (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      ) : active ? (
                        <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#AD873E]" />
                      ) : (
                        <span className="h-5 w-5 shrink-0 rounded-full border border-[#E6DFD6] bg-white" />
                      )}
                      <span
                        className={
                          completed
                            ? 'font-semibold text-[#21171D]'
                            : active
                              ? 'text-[#4A153B]'
                              : 'text-[#5E5058]/70'
                        }
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 'done' && (
            <div className="py-2 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <BadgeCheck className="h-4 w-4 text-emerald-700" />
                  <span>Photo Verified · {verifiedLabel}</span>
                </div>
                <h3 className="font-display pt-1 text-2xl font-bold text-[#4A153B]">
                  Verification Complete
                </h3>
                <p className="mx-auto max-w-sm text-sm text-[#5E5058]">
                  Your Photo Verified badge is now active on Discover and your profile. Your check selfie has been discarded immediately.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-3.5 text-left text-xs leading-relaxed text-[#5E5058]">
                <p>
                  <strong className="text-[#21171D]">Privacy Reminder:</strong>{' '}
                  Your <strong className="text-[#4A153B]">PhotoRevealed</strong> setting stays unchanged. If you ever replace your profile photo, your badge will automatically reset until you re-verify.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {step !== 'review' && (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD6] bg-[#FAF8F5] px-6 py-4">
            {step === 'consent' && (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#5E5058] hover:text-[#21171D]"
                >
                  Skip for Now
                </button>
                <button
                  type="button"
                  disabled={!consented}
                  onClick={() => setStep('capture')}
                  className="min-h-[42px] rounded-xl bg-[#4A153B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Continue to Pose Check
                </button>
              </>
            )}

            {step === 'capture' && (
              <>
                <button
                  type="button"
                  onClick={() => setStep('consent')}
                  className="min-h-[42px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#5E5058] hover:text-[#21171D]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => handleStartReview(false)}
                  className="min-h-[42px] rounded-xl bg-[#4A153B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
                >
                  Verify Selfie
                </button>
              </>
            )}

            {step === 'done' && (
              <button
                type="button"
                onClick={handleFinish}
                className="ml-auto min-h-[42px] rounded-xl bg-[#4A153B] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
              >
                Done
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
