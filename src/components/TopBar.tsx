import { useEffect, useRef, useState } from 'react';
import { ChevronDown, RotateCcw, Users } from 'lucide-react';
import { UserProfile } from '../types';
import { getInitials } from '../utils/profileHelpers';

interface TopBarProps {
  allProfiles: UserProfile[];
  currentUser: UserProfile | null;
  onSelectProfile: (profileId: string) => void;
  onStartFreshOnboarding: () => void;
}

export function TopBar({
  allProfiles,
  currentUser,
  onSelectProfile,
  onStartFreshOnboarding,
}: TopBarProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD6] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2.5 shrink-0">
          <img
            src="/assets/aistudio/Mawaddah_dating_app_logo_7731b015.png"
            alt="Mawaddah logo"
            className="h-10 w-10 rounded-xl border border-[#E6DFD6] object-cover shrink-0"
          />
          <span className="font-display text-2xl font-bold tracking-tight text-[#4A153B] whitespace-nowrap shrink-0">
            Mawaddah
          </span>
        </div>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex min-h-[40px] items-center gap-2 rounded-lg border border-[#C5A059]/60 bg-white px-3 py-1.5 text-xs font-semibold text-[#4A153B] transition-colors hover:border-[#4A153B] hover:bg-[#F3EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A153B] whitespace-nowrap shrink-0"
            aria-expanded={open}
            aria-haspopup="menu"
          >
            <Users className="h-3.5 w-3.5 text-[#C5A059]" />
            <span className="hidden sm:inline">Quick Demo Profile Switcher</span>
            <span className="sm:hidden">Demo Switcher</span>
            {currentUser && (
              <span className="max-w-[90px] truncate text-[#5E5058] font-normal">
                · {currentUser.nickname.split(' ')[0]}
              </span>
            )}
            <ChevronDown
              className={`h-3.5 w-3.5 text-[#5E5058] transition-transform duration-150 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>

          {open && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-[#E6DFD6] bg-white shadow-xl"
            >
              <div className="border-b border-[#E6DFD6] bg-[#F3EFE9]/60 px-4 py-2.5">
                <p className="text-xs font-semibold text-[#4A153B]">
                  Live Demo Profiles
                </p>
                <p className="text-[11px] text-[#5E5058]">
                  Switch accounts or test the onboarding gate
                </p>
              </div>

              <div className="max-h-72 overflow-y-auto py-1">
                {allProfiles.map((profile) => {
                  const isActive = currentUser?.id === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelectProfile(profile.id);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#FAF8F5] ${
                        isActive ? 'bg-[#4A153B]/5' : ''
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4A153B] text-xs font-semibold text-white">
                        {getInitials(profile.nickname)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-[#21171D]">
                            {profile.nickname}
                          </span>
                          {isActive && (
                            <span className="text-[11px] font-semibold text-[#4A153B]">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-[#5E5058]">
                          {profile.religion} · {profile.gender} · {profile.age}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#E6DFD6] bg-[#FAF8F5] p-2">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onStartFreshOnboarding();
                    setOpen(false);
                  }}
                  className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#4A153B]/25 bg-white px-3 py-2 text-xs font-semibold text-[#4A153B] transition-colors hover:bg-[#4A153B] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Test Onboarding &amp; Eligibility Gate</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
