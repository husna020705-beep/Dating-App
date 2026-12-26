import { ChatThread, PeerRating, UserProfile } from '../types';

export const DEMO_PROFILES: UserProfile[] = [
  {
    id: 'demo-aisyah',
    nickname: 'Aisyah Humaira',
    age: 26,
    gender: 'Female',
    religion: 'Muslim',
    maritalStatus: 'Single (Never Married)',
    location: 'Bangi, Selangor',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_aisyah_1797347278758.jpg',
    photoRevealed: false,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Dec 2026',
    education: 'B.Sc. Software Engineering, IIUM',
    occupation: 'Senior Frontend Engineer',
    marriageIntentions:
      'Seeking a sincere, practicing partner with clear family involvement for nikah within 9–12 months.',
    wali: {
      relationship: 'Father',
      phone: '+60 12-348 7710',
      email: 'hj.razali.family@example.my',
    },
    interests: {
      activities: ['Writing & Journaling', 'Language Learning', 'Photography'],
      foodAndDrink: ['Home Cooking', 'Café Hopping & Coffee'],
      sport: ['Hiking & Nature Walks', 'Archery'],
      causes: ['Islamic Educational Outreach', 'Youth Mentorship'],
    },
    isDemo: true,
  },
  {
    id: 'demo-hakim',
    nickname: 'Hakim Iskandar',
    age: 29,
    gender: 'Male',
    religion: 'Muslim',
    maritalStatus: 'Single (Never Married)',
    location: 'Georgetown, Penang',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_hakim_1797347279350.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Dec 2026',
    education: 'M.Arch Architecture, USM',
    occupation: 'Heritage Conservation Architect',
    marriageIntentions:
      'Looking to build a calm, faith-centered home built on mutual kindness, steady communication, and family warmth.',
    wali: {
      relationship: 'Father',
      phone: '+60 19-412 3308',
    },
    interests: {
      activities: ['Photography', 'Travel & Exploration', 'Board Games & Puzzles'],
      foodAndDrink: ['Local Street Food', 'Café Hopping & Coffee'],
      sport: ['Cycling', 'Badminton'],
      causes: ['Environmental Sustainability', 'Community Volunteering'],
    },
    isDemo: true,
  },
  {
    id: 'demo-meiling',
    nickname: 'Mei Ling Tan',
    age: 27,
    gender: 'Female',
    religion: 'Buddhist',
    maritalStatus: 'Single (Never Married)',
    location: 'Subang Jaya, Selangor',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_meiling_1797347279861.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Nov 2026',
    education: 'M.Pharm Clinical Pharmacy, UM',
    occupation: 'Pediatric Hospital Pharmacist',
    marriageIntentions:
      'Hoping to meet a respectful, family-oriented companion ready for a committed long-term partnership.',
    wali: {},
    interests: {
      activities: ['Board Games & Puzzles', 'Travel & Exploration'],
      foodAndDrink: ['Baking', 'Healthy & Clean Eating', 'Desserts & Pastries'],
      sport: ['Swimming', 'Jogging & Running'],
      causes: ['Animal Welfare', 'Charity Work & Donation Drives'],
    },
    isDemo: true,
  },
  {
    id: 'demo-arjun',
    nickname: 'Arjun Nair',
    age: 31,
    gender: 'Male',
    religion: 'Hindu',
    maritalStatus: 'Divorced',
    location: 'Mont Kiara, Kuala Lumpur',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_arjun_1797347278728.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Dec 2026',
    education: 'M.Sc. Quantitative Finance, LSE',
    occupation: 'Financial Risk Analyst',
    marriageIntentions:
      'Grateful for growth and clarity; seeking a grounded, emotionally mature partner for marriage within the year.',
    wali: {},
    interests: {
      activities: ['Language Learning', 'Writing & Journaling'],
      foodAndDrink: ['Home Cooking', 'Healthy & Clean Eating'],
      sport: ['Jogging & Running', 'Badminton', 'Home Fitness & Workouts'],
      causes: ['Youth Mentorship', 'Community Volunteering'],
    },
    isDemo: true,
  },
  {
    id: 'demo-farhan',
    nickname: 'Dr. Farhan Razak',
    age: 32,
    gender: 'Male',
    religion: 'Muslim',
    maritalStatus: 'Married',
    polygynyIntention: '2nd Wife',
    location: 'Putrajaya',
    showLocation: false,
    photoUrl: '/src/assets/images/profile_farhan_1797347280689.jpg',
    photoRevealed: false,
    photoVerificationStatus: 'unverified',
    education: 'MBBS & M.S. Orthopedics, UKM',
    occupation: 'Orthopedic Registrar',
    marriageIntentions:
      'Transparently seeking a pious, compassionate 2nd wife with full family awareness and equitable commitment.',
    wali: {
      relationship: 'Brother',
      phone: '+60 13-882 1190',
    },
    interests: {
      activities: ['Travel & Exploration', 'Writing & Journaling'],
      foodAndDrink: ['Café Hopping & Coffee', 'Healthy & Clean Eating'],
      sport: ['Archery', 'Hiking & Nature Walks', 'Swimming'],
      causes: ['Charity Work & Donation Drives', 'Islamic Educational Outreach'],
    },
    isDemo: true,
  },
  {
    id: 'demo-elena',
    nickname: 'Elena Wong',
    age: 28,
    gender: 'Female',
    religion: 'Christian',
    maritalStatus: 'Single (Never Married)',
    location: 'Kuching, Sarawak',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_elena_1797348797766.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Dec 2026',
    education: 'M.Sc. Marine Ecology, UNIMAS',
    occupation: 'Marine Conservation Biologist',
    marriageIntentions:
      'Seeking a kind, steady partner who values faith, nature, and building a welcoming home in Malaysia.',
    wali: {},
    interests: {
      activities: ['Travel & Exploration', 'Photography'],
      foodAndDrink: ['Local Street Food', 'Café Hopping & Coffee'],
      sport: ['Swimming', 'Hiking & Nature Walks'],
      causes: ['Environmental Sustainability', 'Animal Welfare'],
    },
    isDemo: true,
  },
  {
    id: 'demo-syafiqah',
    nickname: 'Nurul Syafiqah',
    age: 24,
    gender: 'Female',
    religion: 'Muslim',
    maritalStatus: 'Single (Never Married)',
    location: 'Johor Bahru, Johor',
    showLocation: false,
    photoUrl: '/src/assets/images/profile_syafiqah_1797348797847.jpg',
    photoRevealed: false,
    photoVerificationStatus: 'unverified',
    education: 'B.Ed. Early Childhood Education, UPSI',
    occupation: 'Montessori Preschool Educator',
    marriageIntentions:
      'Hoping for a gentle, responsible husband who honors family ties and wishes to build a sakinah household.',
    wali: {
      relationship: 'Father',
      phone: '+60 17-620 4412',
    },
    interests: {
      activities: ['Writing & Journaling', 'Language Learning'],
      foodAndDrink: ['Baking', 'Home Cooking', 'Desserts & Pastries'],
      sport: ['Badminton', 'Jogging & Running'],
      causes: ['Islamic Educational Outreach', 'Youth Mentorship'],
    },
    isDemo: true,
  },
  {
    id: 'demo-kavitha',
    nickname: 'Kavitha Devi',
    age: 30,
    gender: 'Female',
    religion: 'Hindu',
    maritalStatus: 'Divorced',
    location: 'Ipoh, Perak',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_kavitha_1797348797169.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'unverified',
    education: 'B.Sc. (Hons) Physiotherapy, UKM',
    occupation: 'Pediatric Physiotherapist',
    marriageIntentions:
      'Looking for an empathetic, family-respecting partner ready for an honest, supportive marriage.',
    wali: {},
    interests: {
      activities: ['Board Games & Puzzles', 'Travel & Exploration'],
      foodAndDrink: ['Home Cooking', 'Healthy & Clean Eating'],
      sport: ['Swimming', 'Hiking & Nature Walks'],
      causes: ['Community Volunteering', 'Charity Work & Donation Drives'],
    },
    isDemo: true,
  },
  {
    id: 'demo-daniel',
    nickname: 'Daniel Lim',
    age: 30,
    gender: 'Male',
    religion: 'Christian',
    maritalStatus: 'Single (Never Married)',
    location: 'Kota Kinabalu, Sabah',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_daniel_1797348799022.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Dec 2026',
    education: 'B.Eng. Electrical & Energy Systems, UMS',
    occupation: 'Renewable Energy Engineer',
    marriageIntentions:
      'Ready to settle down within a year with someone sincere, warm-hearted, and committed to lifelong partnership.',
    wali: {},
    interests: {
      activities: ['Photography', 'Travel & Exploration'],
      foodAndDrink: ['Local Street Food', 'Café Hopping & Coffee'],
      sport: ['Hiking & Nature Walks', 'Cycling', 'Badminton'],
      causes: ['Environmental Sustainability', 'Youth Mentorship'],
    },
    isDemo: true,
  },
  {
    id: 'demo-luqman',
    nickname: 'Ustaz Luqman Hakim',
    age: 27,
    gender: 'Male',
    religion: 'Muslim',
    maritalStatus: 'Widowed',
    location: 'Kota Bharu, Kelantan',
    showLocation: true,
    photoUrl: '/src/assets/images/profile_luqman_1797348798159.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'verified',
    photoVerifiedAt: 'Verified Dec 2026',
    education: 'M.A. Quranic Studies, USIM',
    occupation: 'Arabic & Tahfiz Lecturer',
    marriageIntentions:
      'Seeking a compassionate, deen-oriented wife to share a peaceful life rooted in mercy, patience, and family care.',
    wali: {
      relationship: 'Paternal Uncle',
      phone: '+60 11-2940 8821',
    },
    interests: {
      activities: ['Language Learning', 'Writing & Journaling'],
      foodAndDrink: ['Home Cooking', 'Healthy & Clean Eating'],
      sport: ['Archery', 'Jogging & Running'],
      causes: ['Islamic Educational Outreach', 'Charity Work & Donation Drives'],
    },
    isDemo: true,
  },
  {
    id: 'demo-jason',
    nickname: 'Jason Yap',
    age: 25,
    gender: 'Male',
    religion: 'Other',
    maritalStatus: 'Single (Never Married)',
    location: 'Melaka City, Melaka',
    showLocation: false,
    photoUrl: '/src/assets/images/profile_jason_1797348799610.jpg',
    photoRevealed: true,
    photoVerificationStatus: 'unverified',
    education: 'Diploma in Culinary & Pastry Arts, Taylor’s',
    occupation: 'Artisanal Baker & Café Owner',
    marriageIntentions:
      'Hoping to meet a grounded, kind partner who enjoys slow weekends, shared meals, and honest conversation.',
    wali: {},
    interests: {
      activities: ['Board Games & Puzzles', 'Digital Video Editing'],
      foodAndDrink: ['Baking', 'Desserts & Pastries', 'Café Hopping & Coffee'],
      sport: ['Cycling', 'Home Fitness & Workouts'],
      causes: ['Animal Welfare', 'Community Volunteering'],
    },
    isDemo: true,
  },
];

export const INITIAL_PEER_RATINGS: PeerRating[] = [
  {
    id: 'rat-1',
    fromUserId: 'demo-hakim',
    fromUserName: 'Hakim Iskandar',
    toUserId: 'demo-aisyah',
    stars: 5,
    comment:
      'Very polite and thoughtful during our ta’aruf chat. Involved her father early and communicated clearly.',
    createdAt: '2 days ago',
  },
  {
    id: 'rat-2',
    fromUserId: 'demo-meiling',
    fromUserName: 'Mei Ling Tan',
    toUserId: 'demo-aisyah',
    stars: 5,
    comment: 'Warm, respectful, and sincere in her profile expectations.',
    createdAt: '5 days ago',
  },
  {
    id: 'rat-3',
    fromUserId: 'demo-farhan',
    fromUserName: 'Dr. Farhan Razak',
    toUserId: 'demo-aisyah',
    stars: 4,
    comment: 'Clear boundaries and honest about timelines.',
    createdAt: '1 week ago',
  },
  {
    id: 'rat-4',
    fromUserId: 'demo-aisyah',
    fromUserName: 'Aisyah Humaira',
    toUserId: 'demo-hakim',
    stars: 5,
    comment:
      'Respectful adab from the very first salam. Kept conversation purposeful and family-centered.',
    createdAt: '3 days ago',
  },
  {
    id: 'rat-5',
    fromUserId: 'demo-arjun',
    fromUserName: 'Arjun Nair',
    toUserId: 'demo-hakim',
    stars: 5,
    comment: 'Genuine and grounded professional.',
    createdAt: '6 days ago',
  },
  {
    id: 'rat-6',
    fromUserId: 'demo-arjun',
    fromUserName: 'Arjun Nair',
    toUserId: 'demo-meiling',
    stars: 5,
    comment: 'Kind, attentive, and serious about long-term family values.',
    createdAt: '4 days ago',
  },
  {
    id: 'rat-7',
    fromUserId: 'demo-hakim',
    fromUserName: 'Anonymous Member',
    toUserId: 'demo-farhan',
    stars: 5,
    comment: 'Transparent, respectful, and courteous in all interactions.',
    createdAt: '1 week ago',
  },
  {
    id: 'rat-8',
    fromUserId: 'demo-daniel',
    fromUserName: 'Anonymous Member',
    toUserId: 'demo-elena',
    stars: 5,
    comment: 'Thoughtful, warm, and very clear about long-term family goals.',
    createdAt: '3 days ago',
  },
  {
    id: 'rat-9',
    fromUserId: 'demo-luqman',
    fromUserName: 'Anonymous Member',
    toUserId: 'demo-syafiqah',
    stars: 5,
    comment: 'Exemplary adab and involved her father early in our conversation.',
    createdAt: '2 days ago',
  },
  {
    id: 'rat-10',
    fromUserId: 'demo-syafiqah',
    fromUserName: 'Anonymous Member',
    toUserId: 'demo-luqman',
    stars: 5,
    comment: 'Calm, respectful, and sincere in every message.',
    createdAt: '2 days ago',
  },
  {
    id: 'rat-11',
    fromUserId: 'demo-elena',
    fromUserName: 'Anonymous Member',
    toUserId: 'demo-daniel',
    stars: 5,
    comment: 'Genuine listener with strong integrity and kindness.',
    createdAt: '4 days ago',
  },
  {
    id: 'rat-12',
    fromUserId: 'demo-kavitha',
    fromUserName: 'Anonymous Member',
    toUserId: 'demo-arjun',
    stars: 4,
    comment: 'Polite, grounded, and communicative about expectations.',
    createdAt: '5 days ago',
  },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'thread-aisyah-hakim',
    participantIds: ['demo-aisyah', 'demo-hakim'],
    messages: [
      {
        id: 'msg-1',
        senderId: 'demo-hakim',
        text: "Assalamualaikum Aisyah. Thank you for accepting this ta'aruf introduction. I appreciate how clearly you shared your timeline and family involvement.",
        topic: 'Salam & Introduction',
        timestamp: '10:15 AM',
      },
      {
        id: 'msg-2',
        senderId: 'demo-aisyah',
        text: "Waalaikumussalam Hakim. Thank you for reaching out with adab. My father is aware I am on Mawaddah, so I'd love to start by understanding your views on faith and family life.",
        topic: 'Deen & Family Values',
        timestamp: '10:28 AM',
      },
      {
        id: 'msg-3',
        senderId: 'demo-hakim',
        text: 'That brings me great comfort. For me, praying together when possible, staying close to both sets of parents, and keeping an open, gentle home are top priorities.',
        topic: 'Deen & Family Values',
        timestamp: '10:42 AM',
      },
    ],
  },
  {
    id: 'thread-meiling-arjun',
    participantIds: ['demo-meiling', 'demo-arjun'],
    messages: [
      {
        id: 'msg-4',
        senderId: 'demo-arjun',
        text: 'Hi Mei Ling, lovely to connect with you here. I noticed we both enjoy healthy cooking and community mentorship.',
        topic: 'Salam & Introduction',
        timestamp: 'Yesterday',
      },
      {
        id: 'msg-5',
        senderId: 'demo-meiling',
        text: 'Hi Arjun! Yes, balancing hospital shifts with weekend meal prep and volunteering keeps life grounded. How do you envision work-life balance after marriage?',
        topic: 'Life Goals & Career',
        timestamp: '09:10 AM',
      },
    ],
  },
  {
    id: 'thread-aisyah-farhan',
    participantIds: ['demo-aisyah', 'demo-farhan'],
    messages: [
      {
        id: 'msg-6',
        senderId: 'demo-farhan',
        text: "Assalamualaikum Aisyah. Thank you for reviewing my profile openly. As noted transparently, I am seeking a 2nd wife with full family awareness.",
        topic: 'Salam & Introduction',
        timestamp: 'Yesterday',
      },
      {
        id: 'msg-7',
        senderId: 'demo-aisyah',
        text: "Waalaikumussalam Dr. Farhan. I appreciate your honesty and clarity upfront—it helps everyone approach ta'aruf with respect.",
        topic: 'General Question',
        timestamp: '08:45 AM',
      },
    ],
  },
  {
    id: 'thread-hakim-meiling',
    participantIds: ['demo-hakim', 'demo-meiling'],
    messages: [
      {
        id: 'msg-8',
        senderId: 'demo-hakim',
        text: 'Salam Mei Ling! Always encouraging to meet healthcare professionals dedicated to family warmth and community care.',
        topic: 'General Question',
        timestamp: '2 days ago',
      },
    ],
  },
  {
    id: 'thread-aisyah-arjun',
    participantIds: ['demo-aisyah', 'demo-arjun'],
    messages: [
      {
        id: 'msg-9',
        senderId: 'demo-arjun',
        text: 'Hi Aisyah, wishing you clarity and peace in your search. Appreciate your thoughtful community outreach work!',
        topic: 'General Question',
        timestamp: '2 days ago',
      },
    ],
  },
  {
    id: 'thread-meiling-farhan',
    participantIds: ['demo-meiling', 'demo-farhan'],
    messages: [
      {
        id: 'msg-10',
        senderId: 'demo-meiling',
        text: 'Hi Dr. Farhan, thank you for your healthcare work in Putrajaya. Wishing you well on your search!',
        topic: 'Life Goals & Career',
        timestamp: '3 days ago',
      },
    ],
  },
  {
    id: 'thread-elena-daniel',
    participantIds: ['demo-elena', 'demo-daniel'],
    messages: [
      {
        id: 'msg-11',
        senderId: 'demo-daniel',
        text: 'Hi Elena! Greetings from Kota Kinabalu. Saw that you work in marine conservation in Kuching—that must be deeply meaningful work.',
        topic: 'Salam & Introduction',
        timestamp: '11:20 AM',
      },
      {
        id: 'msg-12',
        senderId: 'demo-elena',
        text: 'Hi Daniel! Lovely to connect with a fellow East Malaysian. Yes, coastal conservation keeps me busy, though I always prioritize family Sundays.',
        topic: 'Life Goals & Career',
        timestamp: '11:45 AM',
      },
    ],
  },
  {
    id: 'thread-syafiqah-luqman',
    participantIds: ['demo-syafiqah', 'demo-luqman'],
    messages: [
      {
        id: 'msg-13',
        senderId: 'demo-luqman',
        text: "Assalamualaikum Syafiqah. I admire your dedication to early childhood education. My uncle is aware I am on Mawaddah for serious ta'aruf.",
        topic: 'Salam & Introduction',
        timestamp: 'Yesterday',
      },
      {
        id: 'msg-14',
        senderId: 'demo-syafiqah',
        text: "Waalaikumussalam Ustaz Luqman. Thank you for the respectful salam—my father also appreciates clear family involvement from the beginning.",
        topic: 'Deen & Family Values',
        timestamp: '09:05 AM',
      },
    ],
  },
  {
    id: 'thread-kavitha-jason',
    participantIds: ['demo-kavitha', 'demo-jason'],
    messages: [
      {
        id: 'msg-15',
        senderId: 'demo-jason',
        text: 'Hi Kavitha! Ipoh and Melaka both have wonderful heritage cafés. How do you like to unwind after clinic hours?',
        topic: 'General Question',
        timestamp: 'Yesterday',
      },
    ],
  },
];

export function createStarterChatsForUser(
  userId: string,
  userReligion: string,
  userGender: 'Male' | 'Female'
): ChatThread[] {
  const firstPartnerId =
    userGender === 'Female'
      ? userReligion === 'Muslim'
        ? 'demo-hakim'
        : 'demo-arjun'
      : userReligion === 'Muslim'
        ? 'demo-aisyah'
        : 'demo-meiling';

  const secondPartnerId =
    userGender === 'Female'
      ? firstPartnerId === 'demo-hakim'
        ? 'demo-arjun'
        : 'demo-hakim'
      : firstPartnerId === 'demo-aisyah'
        ? 'demo-meiling'
        : 'demo-aisyah';

  const firstMsg =
    userReligion === 'Muslim'
      ? "Assalamualaikum! Welcome to Mawaddah. Feel free to share your thoughts on family values and your preferred ta'aruf pace when you're ready."
      : 'Hello and welcome to Mawaddah! I noticed we share a serious outlook toward marriage. Would love to learn more about your life goals.';

  const secondMsg =
    userReligion === 'Muslim'
      ? "Assalamualaikum! May Allah bless your search with clarity and sakinah. Looking forward to a respectful ta'aruf conversation."
      : 'Hi there! Looking forward to a thoughtful conversation about career balance, family traditions, and future plans.';

  return [
    {
      id: `thread-${userId}-${firstPartnerId}`,
      participantIds: [userId, firstPartnerId],
      messages: [
        {
          id: `msg-init-1-${Date.now()}`,
          senderId: firstPartnerId,
          text: firstMsg,
          topic: 'Salam & Introduction',
          timestamp: '09:30 AM',
        },
      ],
    },
    {
      id: `thread-${userId}-${secondPartnerId}`,
      participantIds: [userId, secondPartnerId],
      messages: [
        {
          id: `msg-init-2-${Date.now()}`,
          senderId: secondPartnerId,
          text: secondMsg,
          topic: 'Life Goals & Career',
          timestamp: '11:05 AM',
        },
      ],
    },
  ];
}
