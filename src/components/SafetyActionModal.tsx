import { useState } from 'react';
import {
  AlertCircle,
  Ban,
  Flag,
  LogOut,
  X,
} from 'lucide-react';
import { REPORT_REASONS } from '../data/constants';
import { ChatThread, UserProfile } from '../types';
import { getPoliteClosingMessage } from '../utils/profileHelpers';

export type SafetyModalState =
  | {
      mode: 'report';
      target: UserProfile;
      context: 'profile' | 'chat';
    }
  | {
      mode: 'block';
      target: UserProfile;
      context: 'profile' | 'chat';
    }
  | {
      mode: 'end-taaruf';
      target: UserProfile;
      context: 'chat';
      thread: ChatThread;
    };

interface SafetyActionModalProps {
  modal: SafetyModalState;
  currentUser: UserProfile;
  onClose: () => void;
  onConfirmReport: (
    target: UserProfile,
    reason: string,
    details: string,
    context: 'profile' | 'chat',
    alsoBlock: boolean
  ) => void;
  onConfirmBlock: (target: UserProfile) => void;
  onConfirmEndTaaruf: (
    thread: ChatThread,
    target: UserProfile,
    closingMessage?: string
  ) => void;
}

export function SafetyActionModal({
  modal,
  currentUser,
  onClose,
  onConfirmReport,
  onConfirmBlock,
  onConfirmEndTaaruf,
}: SafetyActionModalProps) {
  const [selectedReason, setSelectedReason] = useState(REPORT_REASONS[0]);
  const [reportDetails, setReportDetails] = useState('');
  const [alsoBlock, setAlsoBlock] = useState(false);
  const [error, setError] = useState('');

  const [sendClosingNote, setSendClosingNote] = useState(true);
  const [closingNote, setClosingNote] = useState(() =>
    getPoliteClosingMessage(currentUser, modal.target)
  );

  function handleReportSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedReason) {
      setError('Please select a reason for your report.');
      return;
    }
    if (selectedReason === 'Other safety concern' && !reportDetails.trim()) {
      setError('Please share a brief description so we can review it.');
      return;
    }
    onConfirmReport(
      modal.target,
      selectedReason,
      reportDetails.trim(),
      modal.context,
      alsoBlock
    );
  }

  function handleEndSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (modal.mode !== 'end-taaruf') return;
    if (sendClosingNote && !closingNote.trim()) {
      setError('Please enter a brief closing message or uncheck the option.');
      return;
    }
    onConfirmEndTaaruf(
      modal.thread,
      modal.target,
      sendClosingNote ? closingNote.trim() : undefined
    );
  }

  const firstName = modal.target.nickname.split(' ')[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="safety-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#21171D]/60 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-[#E6DFD6] bg-white shadow-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E6DFD6] bg-[#FAF8F5] px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4A153B]/10 text-[#4A153B]">
              {modal.mode === 'report' && <Flag className="h-5 w-5" />}
              {modal.mode === 'block' && <Ban className="h-5 w-5" />}
              {modal.mode === 'end-taaruf' && <LogOut className="h-5 w-5" />}
            </span>
            <div>
              <h2
                id="safety-modal-title"
                className="font-display text-2xl font-bold leading-tight text-[#4A153B]"
              >
                {modal.mode === 'report' && `Report ${modal.target.nickname}`}
                {modal.mode === 'block' && `Block ${modal.target.nickname}`}
                {modal.mode === 'end-taaruf' &&
                  `End Ta'aruf with ${modal.target.nickname}`}
              </h2>
              <p className="text-xs text-[#5E5058]">
                {modal.mode === 'report' &&
                  'Reports are kept confidential to protect community safety.'}
                {modal.mode === 'block' &&
                  'You can review or unblock members anytime in My Profile.'}
                {modal.mode === 'end-taaruf' &&
                  'Close this conversation with dignity and clarity.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-[#5E5058] transition-colors hover:bg-white hover:text-[#21171D]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Report Body */}
        {modal.mode === 'report' && (
          <form onSubmit={handleReportSubmit} className="overflow-y-auto p-6 space-y-5">
            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold text-[#21171D]">
                Select a reason
              </legend>
              <div className="space-y-2 pt-1">
                {REPORT_REASONS.map((reason) => {
                  const checked = selectedReason === reason;
                  return (
                    <label
                      key={reason}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2 text-sm transition-colors ${
                        checked
                          ? 'border-[#4A153B] bg-[#4A153B]/5 font-semibold text-[#4A153B]'
                          : 'border-[#E6DFD6] bg-[#FAF8F5] text-[#21171D] hover:border-[#C5A059]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="reportReason"
                        value={reason}
                        checked={checked}
                        onChange={() => {
                          setSelectedReason(reason);
                          setError('');
                        }}
                        className="h-4 w-4 accent-[#4A153B]"
                      />
                      <span>{reason}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="report-details"
                className="block text-xs font-semibold text-[#21171D]"
              >
                Additional details{' '}
                <span className="font-normal text-[#5E5058]">
                  (
                  {selectedReason === 'Other safety concern'
                    ? 'Required'
                    : 'Optional'}
                  )
                </span>
              </label>
              <textarea
                id="report-details"
                rows={3}
                value={reportDetails}
                onChange={(e) => {
                  setReportDetails(e.target.value);
                  setError('');
                }}
                placeholder="Share helpful context about what happened..."
                className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#21171D] placeholder:text-[#5E5058]/60 focus:border-[#4A153B] focus:bg-white focus:outline-none"
              />
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#21171D]">
              <input
                type="checkbox"
                checked={alsoBlock}
                onChange={(e) => setAlsoBlock(e.target.checked)}
                className="h-4 w-4 rounded accent-[#4A153B]"
              />
              <span>
                Also block <strong>{firstName}</strong> and hide their profile
                and chats
              </span>
            </label>

            {error && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-[#E6DFD6] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#21171D] transition-colors hover:bg-[#FAF8F5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#4A153B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}

        {/* Block Body */}
        {modal.mode === 'block' && (
          <div className="overflow-y-auto p-6 space-y-5">
            <div className="rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 space-y-2 text-sm text-[#5E5058]">
              <p className="font-semibold text-[#21171D]">
                What happens when you block {firstName}:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
                <li>
                  Their profile will no longer appear in your Discover feed or
                  shortlist.
                </li>
                <li>
                  Your profile will be hidden from them and they cannot message
                  you.
                </li>
                <li>
                  Any existing conversation will be hidden from your inbox.
                </li>
                <li>
                  {firstName} will not receive a notification that you blocked
                  them.
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#E6DFD6] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#21171D] transition-colors hover:bg-[#FAF8F5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => onConfirmBlock(modal.target)}
                className="min-h-[44px] rounded-xl bg-[#7F1D1D] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#651515]"
              >
                Block {firstName}
              </button>
            </div>
          </div>
        )}

        {/* End Ta'aruf Body */}
        {modal.mode === 'end-taaruf' && (
          <form onSubmit={handleEndSubmit} className="overflow-y-auto p-6 space-y-5">
            <p className="text-sm leading-relaxed text-[#5E5058]">
              Ending this conversation closes the chat without blocking{' '}
              <strong className="font-semibold text-[#21171D]">
                {firstName}
              </strong>
              . Neither of you will be able to send further replies in this
              thread.
            </p>

            <div className="space-y-3 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4">
              <label className="flex min-h-[36px] cursor-pointer items-center gap-3 text-xs font-semibold text-[#21171D]">
                <input
                  type="checkbox"
                  checked={sendClosingNote}
                  onChange={(e) => {
                    setSendClosingNote(e.target.checked);
                    setError('');
                  }}
                  className="h-4 w-4 rounded accent-[#4A153B]"
                />
                <span>Send a polite closing message first</span>
              </label>

              {sendClosingNote && (
                <textarea
                  rows={4}
                  value={closingNote}
                  onChange={(e) => {
                    setClosingNote(e.target.value);
                    setError('');
                  }}
                  aria-label="Polite closing message"
                  className="w-full rounded-xl border border-[#E6DFD6] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#21171D] focus:border-[#4A153B] focus:outline-none"
                />
              )}
            </div>

            {error && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-[#E6DFD6] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#21171D] transition-colors hover:bg-[#FAF8F5]"
              >
                Keep Chat Open
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#4A153B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29]"
              >
                End Ta&apos;aruf
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
