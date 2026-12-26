export type Religion = 'Muslim' | 'Christian' | 'Buddhist' | 'Hindu' | 'Other';

export type Gender = 'Male' | 'Female';

export type MaritalStatus =
  | 'Single (Never Married)'
  | 'Married'
  | 'Divorced'
  | 'Widowed';

export type PolygynyIntention =
  | '2nd Wife'
  | '3rd Wife'
  | '4th Wife'
  | 'Already have 4 wives';

export type WaliRelationship =
  | 'Father'
  | 'Brother'
  | 'Paternal Uncle'
  | 'Grandfather'
  | 'Wali Hakim';

export type TopicTag =
  | 'Salam & Introduction'
  | 'Deen & Family Values'
  | 'Life Goals & Career'
  | 'General Question';

export type SakinahCategory =
  | 'Islamic Family Law'
  | 'Islamic Nikah & State Portals'
  | 'Fiqh & Adab'
  | 'Civil & General Readiness';

export type AppTab = 'discover' | 'messages' | 'sakinah' | 'profile';

export interface WaliDetails {
  relationship?: WaliRelationship | '';
  phone?: string;
  email?: string;
}

export interface UserInterests {
  activities: string[];
  foodAndDrink: string[];
  sport: string[];
  causes: string[];
}

export type PhotoVerificationStatus =
  | 'unverified'
  | 'verified'
  | 'needs-reverification';

export interface UserProfile {
  id: string;
  nickname: string;
  age: number;
  gender: Gender;
  religion: Religion;
  maritalStatus: MaritalStatus;
  polygynyIntention?: Exclude<PolygynyIntention, 'Already have 4 wives'>;
  location: string;
  showLocation: boolean;
  photoUrl: string;
  photoRevealed: boolean;
  photoVerificationStatus?: PhotoVerificationStatus;
  photoVerifiedAt?: string;
  education: string;
  occupation: string;
  marriageIntentions: string;
  wali: WaliDetails;
  interests: UserInterests;
  masKahwin?: number | null;
  isDemo?: boolean;
}

export interface StateMasKahwinRate {
  state: string;
  single: number | null;
  divorcedOrWidowed: number | null;
  note?: string;
}

export interface PeerRating {
  id: string;
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  stars: number;
  comment: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  topic: TopicTag;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  participantIds: [string, string];
  messages: ChatMessage[];
  endedBy?: string;
  endedAt?: string;
  hiddenBy?: string[];
}

export interface SafetyReport {
  id: string;
  reporterId: string;
  reportedUserId: string;
  reason: string;
  details: string;
  context: 'profile' | 'chat';
  createdAt: string;
}

export interface SakinahArticle {
  id: string;
  title: string;
  subtitle: string;
  category: SakinahCategory;
  content: string;
  url?: string;
  authority: string;
}

export interface SakinahFaqItem {
  id: string;
  question: string;
  answer: string;
  sectionRef: string;
}
