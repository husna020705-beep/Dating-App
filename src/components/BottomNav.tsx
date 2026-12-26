import { BookOpen, Compass, MessageCircle, User } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  unreadThreadsCount?: number;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof Compass }[] = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'sakinah', label: 'Sakinah Hub', icon: BookOpen },
  { id: 'profile', label: 'My Profile', icon: User },
];

export function BottomNav({
  activeTab,
  onChangeTab,
  unreadThreadsCount = 0,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E6DFD6] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto grid h-16 max-w-3xl grid-cols-4 items-center px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A153B] ${
                isActive
                  ? 'text-[#4A153B]'
                  : 'text-[#5E5058] hover:text-[#21171D]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="relative flex items-center justify-center">
                <Icon
                  className={`h-5 w-5 transition-transform duration-150 ${
                    isActive ? 'stroke-[2.25] scale-105' : 'stroke-[1.75]'
                  }`}
                />
                {item.id === 'messages' && unreadThreadsCount > 0 && (
                  <span className="absolute -right-2.5 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#4A153B] px-1 text-[10px] font-bold text-white tabular-nums">
                    {unreadThreadsCount}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap shrink-0 ${
                  isActive ? 'font-bold text-[#4A153B]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-10 rounded-b-full bg-[#C5A059]"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
