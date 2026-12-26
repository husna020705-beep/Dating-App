import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Ban,
  Flag,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  MoreVertical,
  Send,
  ShieldCheck,
  Star,
  User,
  X,
} from 'lucide-react';
import { TAARUF_PROMPTS, TOPIC_TAGS } from '../data/constants';
import { ChatThread, PeerRating, TopicTag, UserProfile } from '../types';
import { getInitials, getPeerRatingSummary } from '../utils/profileHelpers';

interface MessagesViewProps {
  currentUser: UserProfile;
  profiles: UserProfile[];
  threads: ChatThread[];
  ratings: PeerRating[];
  excludedUserIds: string[];
  activeThreadId: string | null;
  onSelectThread: (threadId: string) => void;
  onSendMessage: (threadId: string, text: string, topic: TopicTag) => void;
  onOpenProfile: (profile: UserProfile) => void;
  onRequestEndTaaruf: (thread: ChatThread, partner: UserProfile) => void;
  onDismissEndedThread: (threadId: string) => void;
  onRequestReport: (partner: UserProfile) => void;
  onRequestBlock: (partner: UserProfile) => void;
}

export function MessagesView({
  currentUser,
  profiles,
  threads,
  ratings,
  excludedUserIds,
  activeThreadId,
  onSelectThread,
  onSendMessage,
  onOpenProfile,
  onRequestEndTaaruf,
  onDismissEndedThread,
  onRequestReport,
  onRequestBlock,
}: MessagesViewProps) {
  const [draftText, setDraftText] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<TopicTag>(
    'Salam & Introduction'
  );
  const [showPrompts, setShowPrompts] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileShowThread, setMobileShowThread] = useState(
    Boolean(activeThreadId)
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [lastUserId, setLastUserId] = useState(currentUser.id);
  if (lastUserId !== currentUser.id) {
    setLastUserId(currentUser.id);
    setDraftText('');
    setShowPrompts(false);
    setMenuOpen(false);
    setMobileShowThread(false);
  }

  const excludedSet = new Set(excludedUserIds);

  const userThreads = threads
    .filter((thread) => {
      if (thread.hiddenBy?.includes(currentUser.id)) return false;
      const includesMe = thread.participantIds.includes(currentUser.id);
      const otherId = thread.participantIds.find((id) => id !== currentUser.id);
      if (!includesMe || !otherId || otherId === currentUser.id) return false;
      if (excludedSet.has(otherId)) return false;
      const otherProfile = profiles.find((p) => p.id === otherId);
      return Boolean(otherProfile && otherProfile.gender !== currentUser.gender);
    })
    .sort((a, b) => Number(Boolean(a.endedBy)) - Number(Boolean(b.endedBy)));

  const activeCount = userThreads.filter((t) => !t.endedBy).length;

  const activeThread =
    userThreads.find((t) => t.id === activeThreadId) ?? userThreads[0] ?? null;

  const partner = activeThread
    ? profiles.find(
        (p) =>
          p.id ===
          activeThread.participantIds.find((id) => id !== currentUser.id)
      ) ?? null
    : null;

  const isEnded = Boolean(activeThread?.endedBy);
  const isMuslimPair = Boolean(
    partner &&
      currentUser.religion === 'Muslim' &&
      partner.religion === 'Muslim'
  );
  const suggestedQuestions =
    TAARUF_PROMPTS[selectedTopic][isMuslimPair ? 'muslim' : 'general'];

  useEffect(() => {
    if (activeThreadId) {
      setMobileShowThread(true);
    }
  }, [activeThreadId]);

  useEffect(() => {
    setMenuOpen(false);
    setShowPrompts(false);
  }, [activeThread?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length, activeThread?.id, activeThread?.endedBy]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      return () => document.removeEventListener('mousedown', handleOutsideClick);
    }
  }, [menuOpen]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!activeThread || !partner || activeThread.endedBy) return;
    if (partner.id === currentUser.id) return;
    const trimmed = draftText.trim();
    if (!trimmed) return;
    onSendMessage(activeThread.id, trimmed, selectedTopic);
    setDraftText('');
    setShowPrompts(false);
  }

  function handlePickPrompt(prompt: string) {
    setDraftText(prompt);
    setShowPrompts(false);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-4">
        <h1 className="font-display text-3xl font-bold text-[#4A153B]">
          Ta&apos;aruf Messages
        </h1>
        <p className="text-xs text-[#5E5058]">
          Structured, purposeful conversations guided by clarity and respect.
        </p>
      </div>

      <div className="grid h-[calc(100vh-14.5rem)] min-h-[500px] overflow-hidden rounded-3xl border border-[#E6DFD6] bg-white shadow-sm md:grid-cols-12">
        {/* Left Sidebar: Conversation Threads */}
        <aside
          className={`flex min-h-0 flex-col border-r border-[#E6DFD6] bg-[#FAF8F5]/60 md:col-span-4 ${
            mobileShowThread ? 'hidden md:flex' : 'flex'
          }`}
        >
          <div className="border-b border-[#E6DFD6] px-4 py-3">
            <p className="text-xs font-semibold text-[#4A153B] tabular-nums">
              Active Conversations ({activeCount})
            </p>
          </div>

          {userThreads.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <MessageCircle className="h-8 w-8 text-[#C5A059]" />
              <p className="mt-3 text-sm font-semibold text-[#21171D]">
                No conversations yet
              </p>
              <p className="mt-1 text-xs text-[#5E5058]">
                Visit Discover to initiate a respectful ta&apos;aruf introduction.
              </p>
            </div>
          ) : (
            <div className="flex-1 divide-y divide-[#E6DFD6] overflow-y-auto">
              {userThreads.map((thread) => {
                const otherId = thread.participantIds.find(
                  (id) => id !== currentUser.id
                );
                const otherProfile = profiles.find((p) => p.id === otherId);
                if (!otherProfile) return null;

                const lastMsg =
                  thread.messages[thread.messages.length - 1] ?? null;
                const isSelected = activeThread?.id === thread.id;

                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => {
                      onSelectThread(thread.id);
                      setMobileShowThread(true);
                    }}
                    className={`flex min-h-[72px] w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-white'
                        : 'hover:bg-white/70'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        isSelected
                          ? 'bg-[#4A153B] text-white'
                          : 'bg-[#F3EFE9] text-[#4A153B] border border-[#E6DFD6]'
                      }`}
                    >
                      {getInitials(otherProfile.nickname)}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-[#21171D]">
                          {otherProfile.nickname}
                        </span>
                        {lastMsg && (
                          <span className="shrink-0 text-[11px] text-[#5E5058] tabular-nums">
                            {lastMsg.timestamp}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#5E5058]">
                        {thread.endedBy
                          ? "Ta'aruf ended"
                          : lastMsg
                            ? lastMsg.text
                            : `Begin ta'aruf with ${otherProfile.nickname}`}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Pane: Active Chat Thread */}
        <div
          className={`flex min-h-0 flex-col bg-white md:col-span-8 ${
            mobileShowThread ? 'flex' : 'hidden md:flex'
          }`}
        >
          {activeThread && partner ? (
            <>
              {/* Clickable Chat Header */}
              <div className="flex items-center gap-3 border-b border-[#E6DFD6] bg-white px-4 py-3 sm:px-5">
                <button
                  type="button"
                  onClick={() => setMobileShowThread(false)}
                  aria-label="Back to conversations"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#5E5058] hover:bg-[#FAF8F5] md:hidden"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenProfile(partner)}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-1 text-left transition-colors hover:bg-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-[#4A153B]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4A153B] text-xs font-semibold text-white">
                    {getInitials(partner.nickname)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold text-[#21171D]">
                        {partner.nickname}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4A153B] tabular-nums">
                        <Star className="h-3 w-3 fill-[#C5A059] text-[#C5A059]" />
                        {getPeerRatingSummary(partner.id, ratings).label}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[#5E5058]">
                      {partner.occupation} · {partner.education}
                    </p>
                  </div>
                  <span className="hidden sm:inline-block shrink-0 text-xs font-semibold text-[#4A153B]">
                    View Profile
                  </span>
                </button>

                {/* Conversation Safety Menu */}
                <div className="relative shrink-0" ref={menuRef}>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label="Conversation options"
                    aria-expanded={menuOpen}
                    aria-haspopup="menu"
                    className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#5E5058] transition-colors hover:bg-[#FAF8F5] hover:text-[#21171D] focus-visible:outline-2 focus-visible:outline-[#4A153B]"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </button>

                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-2xl border border-[#E6DFD6] bg-white py-1 shadow-xl"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenProfile(partner);
                        }}
                        className="flex min-h-[42px] w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-semibold text-[#21171D] transition-colors hover:bg-[#FAF8F5]"
                      >
                        <User className="h-3.5 w-3.5 text-[#5E5058]" />
                        <span>View Profile</span>
                      </button>

                      {!isEnded && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMenuOpen(false);
                            onRequestEndTaaruf(activeThread, partner);
                          }}
                          className="flex min-h-[42px] w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-semibold text-[#4A153B] transition-colors hover:bg-[#FAF8F5]"
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          <span>End Ta&apos;aruf</span>
                        </button>
                      )}

                      <div className="my-1 h-px bg-[#E6DFD6]" />

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false);
                          onRequestReport(partner);
                        }}
                        className="flex min-h-[42px] w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-semibold text-[#21171D] transition-colors hover:bg-[#FAF8F5]"
                      >
                        <Flag className="h-3.5 w-3.5 text-[#5E5058]" />
                        <span>Report Member</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false);
                          onRequestBlock(partner);
                        }}
                        className="flex min-h-[42px] w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-semibold text-[#7F1D1D] transition-colors hover:bg-red-50"
                      >
                        <Ban className="h-3.5 w-3.5" />
                        <span>Block Member</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Messages Feed */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                {/* Ta'aruf Reminder Banner */}
                <div className="flex items-start gap-3 rounded-2xl border border-[#C5A059]/50 bg-[#FAF8F5] px-4 py-3 text-xs text-[#5E5058]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                  <p className="leading-relaxed">
                    <strong className="font-semibold text-[#4A153B]">
                      Ta&apos;aruf Adab Reminder:
                    </strong>{' '}
                    Keep conversations sincere, modest, and focused on marriage compatibility. Involve family or a Wali early when ready.
                  </p>
                </div>

                {activeThread.messages.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[#5E5058]">
                    Send a thoughtful opening message using the topic selector below.
                  </div>
                ) : (
                  activeThread.messages.map((msg) => {
                    const isMine = msg.senderId === currentUser.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isMine ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                            isMine
                              ? 'rounded-br-sm bg-[#4A153B] text-white'
                              : 'rounded-bl-sm border border-[#E6DFD6] bg-[#F3EFE9] text-[#21171D]'
                          }`}
                        >
                          <div
                            className={`mb-1.5 flex items-center gap-2 text-[11px] ${
                              isMine ? 'text-[#FAF8F5]/80' : 'text-[#5E5058]'
                            }`}
                          >
                            <span className="font-semibold">{msg.topic}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{msg.timestamp}</span>
                          </div>
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        </div>
                      </div>
                    );
                  })
                )}
                {isEnded && (
                  <div className="mx-auto max-w-md rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] px-5 py-4 text-center space-y-2.5">
                    <p className="text-xs font-semibold text-[#4A153B]">
                      {activeThread.endedBy === currentUser.id
                        ? "You ended this ta'aruf gracefully."
                        : `${partner.nickname} ended this ta'aruf gracefully.`}
                    </p>
                    <p className="text-[11px] text-[#5E5058]">
                      This conversation is closed
                      {activeThread.endedAt ? ` · ${activeThread.endedAt}` : ''}.
                      Neither member has been blocked.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onDismissEndedThread(activeThread.id);
                        setMobileShowThread(false);
                      }}
                      className="min-h-[38px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-1.5 text-xs font-semibold text-[#21171D] transition-colors hover:border-[#4A153B] hover:text-[#4A153B]"
                    >
                      Remove from inbox
                    </button>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Bottom Composer or Closed Notice */}
              {isEnded ? (
                <div className="border-t border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3.5 text-center text-xs text-[#5E5058]">
                  Replies are disabled because this ta&apos;aruf conversation has
                  ended.
                </div>
              ) : (
                <form
                  onSubmit={handleSend}
                  className="border-t border-[#E6DFD6] bg-[#FAF8F5] p-3 sm:p-4 space-y-2.5"
                >
                  {/* Curated Question Prompts Tray */}
                  {showPrompts && (
                    <div className="rounded-2xl border border-[#E6DFD6] bg-white p-3.5 shadow-sm space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[#4A153B]">
                          Suggested questions · {selectedTopic}
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowPrompts(false)}
                          aria-label="Close suggested questions"
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-[#5E5058] hover:bg-[#FAF8F5] hover:text-[#21171D]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid max-h-44 gap-1.5 overflow-y-auto pr-0.5">
                        {suggestedQuestions.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => handlePickPrompt(prompt)}
                            className="w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-3 py-2 text-left text-xs leading-relaxed text-[#21171D] transition-colors hover:border-[#C5A059] hover:bg-white hover:text-[#4A153B]"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Topic Selector & Suggest a Question Button */}
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Conversation topic"
                      value={selectedTopic}
                      onChange={(e) =>
                        setSelectedTopic(e.target.value as TopicTag)
                      }
                      className="min-h-[40px] rounded-xl border border-[#E6DFD6] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A153B] focus:border-[#4A153B] focus:outline-none"
                    >
                      {TOPIC_TAGS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setShowPrompts((prev) => !prev)}
                      aria-expanded={showPrompts}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        showPrompts
                          ? 'border-[#4A153B] bg-[#4A153B] text-white'
                          : 'border-[#C5A059]/70 bg-white text-[#4A153B] hover:border-[#4A153B] hover:bg-[#F3EFE9]'
                      }`}
                    >
                      <MessageSquareQuote className="h-3.5 w-3.5" />
                      <span>Suggest a Question</span>
                    </button>
                  </div>

                  {/* Message Input & Send */}
                  <div className="flex items-center gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      placeholder="Write a respectful message..."
                      className="min-h-[44px] flex-1 rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-sm text-[#21171D] placeholder:text-[#5E5058]/60 focus:border-[#4A153B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!draftText.trim()}
                      className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#4A153B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#340D29] disabled:cursor-not-allowed disabled:opacity-50 shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send</span>
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <MessageCircle className="h-10 w-10 text-[#C5A059]" />
              <p className="font-display mt-3 text-2xl font-bold text-[#4A153B]">
                Select a Conversation
              </p>
              <p className="mt-1 max-w-sm text-sm text-[#5E5058]">
                Choose a thread on the left or start a new ta&apos;aruf conversation from the Discover feed.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
