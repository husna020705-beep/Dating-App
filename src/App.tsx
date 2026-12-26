import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { DiscoverView } from './components/DiscoverView';
import { MessagesView } from './components/MessagesView';
import { MyProfileView } from './components/MyProfileView';
import { OnboardingGate } from './components/OnboardingGate';
import { ProfileDetailModal } from './components/ProfileDetailModal';
import {
  SafetyActionModal,
  SafetyModalState,
} from './components/SafetyActionModal';
import { SakinahHubView } from './components/SakinahHubView';
import { TopBar } from './components/TopBar';
import {
  createStarterChatsForUser,
  DEMO_PROFILES,
  INITIAL_CHAT_THREADS,
  INITIAL_PEER_RATINGS,
} from './data/seedData';
import {
  AppTab,
  ChatThread,
  PeerRating,
  SafetyReport,
  TopicTag,
  UserProfile,
} from './types';
import { formatTimeNow } from './utils/profileHelpers';

const STORAGE_KEYS = {
  profiles: 'mawaddah_profiles_v1',
  currentUserId: 'mawaddah_current_user_id_v1',
  ratings: 'mawaddah_ratings_v1',
  threads: 'mawaddah_threads_v1',
  shortlists: 'mawaddah_shortlists_v1',
  blockedByUser: 'mawaddah_blocked_v1',
  reports: 'mawaddah_reports_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mergeById<T extends { id: string }>(stored: T[], seeds: T[]): T[] {
  const existingIds = new Set(stored.map((item) => item.id));
  const missing = seeds.filter((seed) => !existingIds.has(seed.id));
  return missing.length > 0 ? [...stored, ...missing] : stored;
}

export default function App() {
  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    const merged = mergeById(
      loadFromStorage<UserProfile[]>(STORAGE_KEYS.profiles, DEMO_PROFILES),
      DEMO_PROFILES
    );
    const seedById = new Map(DEMO_PROFILES.map((p) => [p.id, p]));
    return merged.map((p) => {
      if (p.photoVerificationStatus !== undefined) return p;
      const seed = seedById.get(p.id);
      if (seed) {
        return {
          ...p,
          photoVerificationStatus: seed.photoVerificationStatus ?? 'unverified',
          photoVerifiedAt: seed.photoVerifiedAt,
        };
      }
      return { ...p, photoVerificationStatus: 'unverified' };
    });
  });
  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    loadFromStorage<string | null>(STORAGE_KEYS.currentUserId, null)
  );
  const [ratings, setRatings] = useState<PeerRating[]>(() =>
    mergeById(
      loadFromStorage<PeerRating[]>(STORAGE_KEYS.ratings, INITIAL_PEER_RATINGS),
      INITIAL_PEER_RATINGS
    )
  );
  const [threads, setThreads] = useState<ChatThread[]>(() =>
    mergeById(
      loadFromStorage<ChatThread[]>(STORAGE_KEYS.threads, INITIAL_CHAT_THREADS),
      INITIAL_CHAT_THREADS
    )
  );

  const [shortlists, setShortlists] = useState<Record<string, string[]>>(() =>
    loadFromStorage<Record<string, string[]>>(STORAGE_KEYS.shortlists, {})
  );
  const [blockedByUser, setBlockedByUser] = useState<Record<string, string[]>>(
    () =>
      loadFromStorage<Record<string, string[]>>(STORAGE_KEYS.blockedByUser, {})
  );
  const [reports, setReports] = useState<SafetyReport[]>(() =>
    loadFromStorage<SafetyReport[]>(STORAGE_KEYS.reports, [])
  );

  const [activeTab, setActiveTab] = useState<AppTab>('discover');
  const [selectedProfileModal, setSelectedProfileModal] =
    useState<UserProfile | null>(null);
  const [safetyModal, setSafetyModal] = useState<SafetyModalState | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [onboardingInstanceKey, setOnboardingInstanceKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(profiles));
    } catch {
      // Ignore quota errors on large base64 images
    }
  }, [profiles]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.currentUserId,
        JSON.stringify(currentUserId)
      );
    } catch {
      // Ignore storage errors
    }
  }, [currentUserId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ratings, JSON.stringify(ratings));
    } catch {
      // Ignore storage errors
    }
  }, [ratings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.threads, JSON.stringify(threads));
    } catch {
      // Ignore storage errors
    }
  }, [threads]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.shortlists, JSON.stringify(shortlists));
    } catch {
      // Ignore storage errors
    }
  }, [shortlists]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.blockedByUser,
        JSON.stringify(blockedByUser)
      );
    } catch {
      // Ignore storage errors
    }
  }, [blockedByUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
    } catch {
      // Ignore storage errors
    }
  }, [reports]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const currentUser =
    profiles.find((p) => p.id === currentUserId) ?? null;

  const myShortlistedIds = useMemo(
    () => (currentUser ? (shortlists[currentUser.id] ?? []) : []),
    [currentUser, shortlists]
  );

  const myBlockedIds = useMemo(
    () => (currentUser ? (blockedByUser[currentUser.id] ?? []) : []),
    [currentUser, blockedByUser]
  );

  const blockedProfiles = useMemo(
    () => profiles.filter((p) => myBlockedIds.includes(p.id)),
    [profiles, myBlockedIds]
  );

  // Exclude users blocked by currentUser and users who blocked currentUser
  const excludedUserIds = useMemo(() => {
    if (!currentUser) return [];
    const excluded = new Set<string>(myBlockedIds);
    Object.entries(blockedByUser).forEach(([blockerId, targets]) => {
      if (targets.includes(currentUser.id)) {
        excluded.add(blockerId);
      }
    });
    return Array.from(excluded);
  }, [currentUser, myBlockedIds, blockedByUser]);

  function handleCompleteOnboarding(newProfile: UserProfile) {
    const starterThreads = createStarterChatsForUser(
      newProfile.id,
      newProfile.religion,
      newProfile.gender
    );
    setProfiles((prev) => [newProfile, ...prev]);
    setThreads((prev) => [...starterThreads, ...prev]);
    setCurrentUserId(newProfile.id);
    setActiveThreadId(starterThreads[0]?.id ?? null);
    setActiveTab('discover');
  }

  function handleSelectDemoProfile(profileId: string) {
    setCurrentUserId(profileId);
    setSelectedProfileModal(null);
    setSafetyModal(null);
    setActiveThreadId(null);
    setActiveTab('discover');
  }

  function handleStartFreshOnboarding() {
    setCurrentUserId(null);
    setSelectedProfileModal(null);
    setSafetyModal(null);
    setActiveThreadId(null);
    setOnboardingInstanceKey((k) => k + 1);
  }

  function handleUpdateCurrentProfile(updated: UserProfile) {
    setProfiles((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
  }

  function handleToggleShortlist(profileId: string) {
    if (!currentUser || profileId === currentUser.id) return;
    if (excludedUserIds.includes(profileId)) return;

    const current = shortlists[currentUser.id] ?? [];
    const exists = current.includes(profileId);
    const next = exists
      ? current.filter((id) => id !== profileId)
      : [profileId, ...current];

    setShortlists((prev) => ({ ...prev, [currentUser.id]: next }));
    const target = profiles.find((p) => p.id === profileId);
    const label = target ? target.nickname.split(' ')[0] : 'Profile';
    setToastMessage(
      exists ? `Removed ${label} from shortlist.` : `Saved ${label} to shortlist.`
    );
  }

  function applyBlock(target: UserProfile, showToast = true) {
    if (!currentUser || target.id === currentUser.id) return;

    setBlockedByUser((prev) => {
      const existing = prev[currentUser.id] ?? [];
      if (existing.includes(target.id)) return prev;
      return { ...prev, [currentUser.id]: [...existing, target.id] };
    });

    setShortlists((prev) => {
      const existing = prev[currentUser.id] ?? [];
      if (!existing.includes(target.id)) return prev;
      return {
        ...prev,
        [currentUser.id]: existing.filter((id) => id !== target.id),
      };
    });

    if (selectedProfileModal?.id === target.id) {
      setSelectedProfileModal(null);
    }

    if (activeThreadId) {
      const active = threads.find((t) => t.id === activeThreadId);
      if (active?.participantIds.includes(target.id)) {
        setActiveThreadId(null);
      }
    }

    setSafetyModal(null);
    if (showToast) {
      setToastMessage(
        `${target.nickname} has been blocked. You can unblock them anytime in My Profile.`
      );
    }
  }

  function handleUnblockUser(target: UserProfile) {
    if (!currentUser) return;
    setBlockedByUser((prev) => ({
      ...prev,
      [currentUser.id]: (prev[currentUser.id] ?? []).filter(
        (id) => id !== target.id
      ),
    }));
    setToastMessage(`${target.nickname} has been unblocked.`);
  }

  function handleConfirmReport(
    target: UserProfile,
    reason: string,
    details: string,
    context: 'profile' | 'chat',
    alsoBlock: boolean
  ) {
    if (!currentUser || target.id === currentUser.id) return;

    const newReport: SafetyReport = {
      id: `rep-${Date.now()}`,
      reporterId: currentUser.id,
      reportedUserId: target.id,
      reason,
      details,
      context,
      createdAt: formatTimeNow(),
    };
    setReports((prev) => [newReport, ...prev]);

    if (alsoBlock) {
      applyBlock(target, false);
      setToastMessage(
        `Report submitted and ${target.nickname} has been blocked.`
      );
    } else {
      setSafetyModal(null);
      setToastMessage(
        'Thank you. Your confidential report has been submitted for review.'
      );
    }
  }

  function handleConfirmEndTaaruf(
    thread: ChatThread,
    partner: UserProfile,
    closingMessage?: string
  ) {
    if (!currentUser) return;
    const now = formatTimeNow();

    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== thread.id) return t;
        const nextMessages = closingMessage
          ? [
              ...t.messages,
              {
                id: `msg-close-${Date.now()}`,
                senderId: currentUser.id,
                text: closingMessage,
                topic: 'General Question' as TopicTag,
                timestamp: now,
              },
            ]
          : t.messages;
        return {
          ...t,
          messages: nextMessages,
          endedBy: currentUser.id,
          endedAt: now,
        };
      })
    );

    setSafetyModal(null);
    setToastMessage(`Ta'aruf with ${partner.nickname} ended gracefully.`);
  }

  function handleDismissEndedThread(threadId: string) {
    if (!currentUser) return;
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t;
        const hiddenBy = t.hiddenBy ?? [];
        if (hiddenBy.includes(currentUser.id)) return t;
        return { ...t, hiddenBy: [...hiddenBy, currentUser.id] };
      })
    );
    if (activeThreadId === threadId) {
      setActiveThreadId(null);
    }
    setToastMessage('Conversation removed from your inbox.');
  }

  function handleStartChat(partnerId: string) {
    if (!currentUser || partnerId === currentUser.id) return;
    if (excludedUserIds.includes(partnerId)) return;
    const partner = profiles.find((p) => p.id === partnerId);
    if (!partner || partner.gender === currentUser.gender) return;

    const existingActive = threads.find(
      (t) =>
        !t.endedBy &&
        !t.hiddenBy?.includes(currentUser.id) &&
        t.participantIds.includes(currentUser.id) &&
        t.participantIds.includes(partnerId)
    );

    if (existingActive) {
      setActiveThreadId(existingActive.id);
    } else {
      const newThread: ChatThread = {
        id: `thread-${currentUser.id}-${partnerId}-${Date.now()}`,
        participantIds: [currentUser.id, partnerId],
        messages: [],
      };
      setThreads((prev) => [newThread, ...prev]);
      setActiveThreadId(newThread.id);
    }

    setSelectedProfileModal(null);
    setActiveTab('messages');
  }

  function handleSendMessage(threadId: string, text: string, topic: TopicTag) {
    if (!currentUser) return;
    const thread = threads.find((t) => t.id === threadId);
    if (!thread || thread.endedBy) return;
    const partnerId = thread.participantIds.find(
      (id) => id !== currentUser.id
    );
    if (
      !partnerId ||
      partnerId === currentUser.id ||
      excludedUserIds.includes(partnerId)
    ) {
      return;
    }

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      text,
      topic,
      timestamp: formatTimeNow(),
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId ? { ...t, messages: [...t.messages, newMsg] } : t
      )
    );
  }

  function handleSubmitRating(
    targetUserId: string,
    stars: number,
    comment: string
  ) {
    if (!currentUser) return;
    if (targetUserId === currentUser.id) return;
    if (excludedUserIds.includes(targetUserId)) return;

    const alreadyRated = ratings.some(
      (r) => r.fromUserId === currentUser.id && r.toUserId === targetUserId
    );
    if (alreadyRated) return;

    const newRating: PeerRating = {
      id: `rat-${Date.now()}`,
      fromUserId: currentUser.id,
      fromUserName: 'Anonymous Member',
      toUserId: targetUserId,
      stars,
      comment,
      createdAt: 'Just now',
    };

    setRatings((prev) => [newRating, ...prev]);
    setToastMessage('Anonymous Peer Trust rating submitted.');
  }

  const activeThreadsCount = currentUser
    ? threads.filter((t) => {
        if (t.endedBy || t.hiddenBy?.includes(currentUser.id)) return false;
        if (!t.participantIds.includes(currentUser.id)) return false;
        const otherId = t.participantIds.find((id) => id !== currentUser.id);
        if (!otherId || excludedUserIds.includes(otherId)) return false;
        const other = profiles.find((p) => p.id === otherId);
        return Boolean(other && other.gender !== currentUser.gender);
      }).length
    : 0;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#21171D]">
      <TopBar
        allProfiles={profiles}
        currentUser={currentUser}
        onSelectProfile={handleSelectDemoProfile}
        onStartFreshOnboarding={handleStartFreshOnboarding}
      />

      {!currentUser ? (
        <main className="pb-12">
          <OnboardingGate
            key={onboardingInstanceKey}
            onComplete={handleCompleteOnboarding}
          />
        </main>
      ) : (
        <>
          <main className="pb-24">
            {activeTab === 'discover' && (
              <DiscoverView
                profiles={profiles}
                currentUser={currentUser}
                ratings={ratings}
                shortlistedIds={myShortlistedIds}
                excludedUserIds={excludedUserIds}
                onToggleShortlist={handleToggleShortlist}
                onSelectProfile={(p) => setSelectedProfileModal(p)}
                onStartChat={handleStartChat}
              />
            )}

            {activeTab === 'messages' && (
              <MessagesView
                currentUser={currentUser}
                profiles={profiles}
                threads={threads}
                ratings={ratings}
                excludedUserIds={excludedUserIds}
                activeThreadId={activeThreadId}
                onSelectThread={setActiveThreadId}
                onSendMessage={handleSendMessage}
                onOpenProfile={(p) => setSelectedProfileModal(p)}
                onRequestEndTaaruf={(thread, partner) =>
                  setSafetyModal({
                    mode: 'end-taaruf',
                    thread,
                    target: partner,
                    context: 'chat',
                  })
                }
                onDismissEndedThread={handleDismissEndedThread}
                onRequestReport={(partner) =>
                  setSafetyModal({
                    mode: 'report',
                    target: partner,
                    context: 'chat',
                  })
                }
                onRequestBlock={(partner) =>
                  setSafetyModal({
                    mode: 'block',
                    target: partner,
                    context: 'chat',
                  })
                }
              />
            )}

            {activeTab === 'sakinah' && <SakinahHubView />}

            {activeTab === 'profile' && (
              <MyProfileView
                currentUser={currentUser}
                ratings={ratings}
                blockedProfiles={blockedProfiles}
                onUnblockUser={handleUnblockUser}
                onUpdateProfile={handleUpdateCurrentProfile}
                onRestartOnboarding={handleStartFreshOnboarding}
                onNotify={setToastMessage}
              />
            )}
          </main>

          <BottomNav
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            unreadThreadsCount={activeThreadsCount}
          />

          {selectedProfileModal && (
            <ProfileDetailModal
              profile={
                profiles.find((p) => p.id === selectedProfileModal.id) ??
                selectedProfileModal
              }
              currentUser={currentUser}
              ratings={ratings}
              isShortlisted={myShortlistedIds.includes(selectedProfileModal.id)}
              onClose={() => setSelectedProfileModal(null)}
              onToggleShortlist={handleToggleShortlist}
              onStartChat={handleStartChat}
              onSubmitRating={handleSubmitRating}
              onRequestReport={(target) =>
                setSafetyModal({ mode: 'report', target, context: 'profile' })
              }
              onRequestBlock={(target) =>
                setSafetyModal({ mode: 'block', target, context: 'profile' })
              }
            />
          )}

          {safetyModal && (
            <SafetyActionModal
              key={`${safetyModal.mode}-${safetyModal.target.id}-${safetyModal.mode === 'end-taaruf' ? safetyModal.thread.id : 'none'}`}
              modal={safetyModal}
              currentUser={currentUser}
              onClose={() => setSafetyModal(null)}
              onConfirmReport={handleConfirmReport}
              onConfirmBlock={(target) => applyBlock(target, true)}
              onConfirmEndTaaruf={handleConfirmEndTaaruf}
            />
          )}
        </>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-[#C5A059]/60 bg-[#4A153B] px-4 py-3 text-xs font-medium text-white shadow-xl"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>{toastMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
