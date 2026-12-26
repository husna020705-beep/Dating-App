import {
  MaritalStatus,
  PolygynyIntention,
  Religion,
  SakinahArticle,
  SakinahCategory,
  SakinahFaqItem,
  StateMasKahwinRate,
  TopicTag,
  WaliRelationship,
} from '../types';

export const RELIGIONS: Religion[] = [
  'Muslim',
  'Christian',
  'Buddhist',
  'Hindu',
  'Other',
];

export const MARITAL_STATUSES: MaritalStatus[] = [
  'Single (Never Married)',
  'Married',
  'Divorced',
  'Widowed',
];

export const POLYGYNY_OPTIONS: PolygynyIntention[] = [
  '2nd Wife',
  '3rd Wife',
  '4th Wife',
  'Already have 4 wives',
];

export const WALI_RELATIONSHIPS: WaliRelationship[] = [
  'Father',
  'Brother',
  'Paternal Uncle',
  'Grandfather',
  'Wali Hakim',
];

export const TOPIC_TAGS: TopicTag[] = [
  'Salam & Introduction',
  'Deen & Family Values',
  'Life Goals & Career',
  'General Question',
];

export const INTEREST_CATEGORIES = [
  {
    key: 'activities' as const,
    label: 'Activities',
    options: [
      'Travel & Exploration',
      'Board Games & Puzzles',
      'Photography',
      'Writing & Journaling',
      'Language Learning',
      'Digital Video Editing',
    ],
  },
  {
    key: 'foodAndDrink' as const,
    label: 'Food & Drink',
    options: [
      'Home Cooking',
      'Baking',
      'Café Hopping & Coffee',
      'Local Street Food',
      'Healthy & Clean Eating',
      'Desserts & Pastries',
    ],
  },
  {
    key: 'sport' as const,
    label: 'Sport',
    options: [
      'Hiking & Nature Walks',
      'Home Fitness & Workouts',
      'Jogging & Running',
      'Badminton',
      'Swimming',
      'Cycling',
      'Archery',
    ],
  },
  {
    key: 'causes' as const,
    label: 'Causes',
    options: [
      'Community Volunteering',
      'Youth Mentorship',
      'Charity Work & Donation Drives',
      'Environmental Sustainability',
      'Islamic Educational Outreach',
      'Animal Welfare',
    ],
  },
];

export const SAKINAH_CATEGORIES: ('All' | SakinahCategory)[] = [
  'All',
  'Islamic Family Law',
  'Islamic Nikah & State Portals',
  'Fiqh & Adab',
  'Civil & General Readiness',
];

export const SAKINAH_ARTICLES: SakinahArticle[] = [
  {
    id: 'sppim',
    title: 'SPPIM: Online Premarital Course & Nikah Application',
    subtitle:
      'Official JAKIM portal for registering for the Kursus Praperkahwinan Islam and marriage permissions across participating states.',
    category: 'Islamic Nikah & State Portals',
    authority: 'JAKIM Malaysia',
    content:
      "The Sistem Pengurusan Perkahwinan Islam Malaysia (SPPIM) is JAKIM's centralized online portal for Muslim couples preparing for marriage across participating states in Malaysia. Through SPPIM, applicants can register for the mandatory Kursus Praperkahwinan Islam (MBKPI), submit online marriage permission forms (Borang Permohonan Kebenaran Berkahwin), and track verification statuses. Applicants should prepare their MyKad copies, premarital course certificate, and HIV screening appointment details at least three months before their intended nikah date.",
    url: 'https://www.sppim.gov.my',
  },
  {
    id: 'jais',
    title: 'JAIS: Selangor Islamic Marriage & Family Portal',
    subtitle:
      'Official guidelines, kursus kahwin schedules, and wali documentation requirements for Selangor applicants.',
    category: 'Islamic Nikah & State Portals',
    authority: 'Jabatan Agama Islam Selangor',
    content:
      'Couples where either the bride or groom resides in Selangor must follow the Jabatan Agama Islam Selangor (JAIS) marriage procedures via the NCR Online system. Key steps include attending an approved premarital course, completing premarital HIV screening at a government health clinic (Klinik Kesihatan), obtaining witness verification (Borang 2C/2D), and securing Wali consent. JAIS also provides dedicated family counselling (Bahagian Undang-Undang Keluarga) to support couples before and after marriage.',
    url: 'https://www.jais.gov.my',
  },
  {
    id: 'jawi',
    title: 'JAWI: Federal Territories Marriage & Munakahat Guide',
    subtitle:
      'Step-by-step nikah registration, HIV screening requirements, and family consultation services in Kuala Lumpur, Putrajaya, and Labuan.',
    category: 'Islamic Nikah & State Portals',
    authority: 'Jabatan Agama Islam Wilayah Persekutuan',
    content:
      'For residents of Kuala Lumpur, Putrajaya, and Labuan, the Jabatan Agama Islam Wilayah Persekutuan (JAWI) oversees marriage registration, Wali verification, and premarital education. Applicants need to submit their online application, attach valid identification and course certificates, and attend a brief interview with the Marriage Registrar (Pendaftar Perkahwinan) prior to receiving approval. JAWI also offers structured family enrichment modules and confidential consultation services for engaged couples.',
    url: 'https://www.jawi.gov.my',
  },
  {
    id: 'lppkn',
    title: 'LPPKN: SmartStart Premarital & Family Enrichment',
    subtitle:
      'National Population and Family Development Board (LPPKN) resources for financial planning, communication, and premarital readiness for all faiths.',
    category: 'Civil & General Readiness',
    authority: 'LPPKN Malaysia',
    content:
      'Developed by the National Population and Family Development Board (LPPKN), SmartStart is an inclusive premarital education programme designed for couples of all backgrounds preparing for married life. The curriculum covers practical relationship foundations including emotional intelligence, healthy communication habits, joint financial budgeting, conflict resolution, and reproductive health awareness. Couples can access workshops, self-assessment tools, and professional family counselling nationwide.',
    url: 'https://www.lppkn.gov.my',
  },
  {
    id: 'jpn',
    title: 'JPN: Civil Marriage Registration (Non-Muslim)',
    subtitle:
      'Official National Registration Department (JPN) requirements and procedures for civil marriage registration under the Law Reform (Marriage and Divorce) Act 1976.',
    category: 'Civil & General Readiness',
    authority: 'Jabatan Pendaftaran Negara',
    content:
      'Non-Muslim couples registering a civil marriage in Malaysia apply through the Jabatan Pendaftaran Negara (JPN) under the Law Reform (Marriage and Divorce) Act 1976. Both parties must submit Form JPN.KC02 together with their MyKad or passports, birth certificates, and a declaration of marital status. Notice of the intended marriage is displayed publicly at the relevant JPN office for 21 days before the marriage ceremony and registration can be solemnized.',
    url: 'https://www.jpn.gov.my',
  },
  {
    id: 'muftiwp',
    title: "Mufti of Federal Territory: Munakahat & Ta'aruf Q&A",
    subtitle:
      "Authentic Shafi'i fiqh guidance on khitbah (engagement), ta'aruf boundaries, mahar, and spousal rights in Islam.",
    category: 'Fiqh & Adab',
    authority: 'Pejabat Mufti Wilayah Persekutuan',
    content:
      "Approaching marriage with clarity and adab begins during the ta'aruf (getting-to-know-you) and khitbah (engagement) stages. Islamic guidelines encourage purposeful conversations around religious commitment, life goals, family expectations, and financial responsibilities while maintaining modest boundaries and involving family or a trusted intermediary. The Mufti of Federal Territory's official portal provides reliable Shafi'i fiqh rulings and Q&A articles covering mahar, Wali responsibilities, and mutual spousal rights.",
    url: 'https://muftiwp.gov.my',
  },
  {
    id: 'ifl-minimum-age',
    title: 'Legal Eligibility & Minimum Age (Section 8)',
    subtitle:
      "Malaysia's statutory minimum marriage age under Act 303 and how it compares to Mawaddah's stricter 18+ requirement.",
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Under Section 8 of the Islamic Family Law (Federal Territories) Act 1984 (Act 303), no marriage may be solemnized if the man is under 18 years old or the woman is under 16 years old, unless a Syariah Judge grants written permission in special circumstances. Corresponding state enactments apply outside the Federal Territories. As an added safeguarding standard, Mawaddah enforces a strict minimum age of 18 years for both men and women to register and participate in ta’aruf.',
  },
  {
    id: 'ifl-wali-consent',
    title: 'Consent & Role of the Wali (Sections 5, 7 & 13)',
    subtitle:
      'Free consent of both parties, who qualifies as a wali nasab vs. wali hakim, and the requirement for Registrar oversight.',
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Under Section 13 of Act 303, a marriage cannot be recognized or registered unless both parties freely consent to it, along with the consent of the wali (or a Syariah Judge where applicable). Section 5 requires a marriage to be solemnized according to Hukum Syarak by the wali or his authorized representative in the presence of a Registrar, while Section 7 sets out who qualifies to act as a wali (wali nasab such as father, grandfather, brother, or paternal uncle, or a wali hakim appointed when no eligible wali nasab exists or consent is unreasonably withheld).',
  },
  {
    id: 'ifl-polygamy',
    title: 'Polygamy Rules & Court Permission (Section 23)',
    subtitle:
      'Why a married man must obtain prior written permission from the Syariah Court before contracting a polygamous marriage.',
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Section 23 of Act 303 prohibits any man from contracting a polygamous marriage during the subsistence of an existing marriage without prior written permission from the Syariah Court. The applicant must satisfy the Court that the proposed marriage is just or necessary (considering factors such as the existing wife’s sterility, physical infirmity, or other relevant grounds), that he has the financial means to support all dependants, that he can treat all wives equitably under Hukum Syarak, and that the marriage will not cause darar syarie to existing wives. Contracting a polygamous marriage without court approval is an offence under the Act.',
  },
  {
    id: 'ifl-khitbah',
    title: 'Betrothal / Khitbah Remedies (Section 15)',
    subtitle:
      'The distinction between informal ta’aruf and a formal engagement, and the legal consequences of breaking a khitbah without lawful cause.',
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Informal ta’aruf on Mawaddah is an exploratory stage with no binding contract. In contrast, once parties enter a formal betrothal (khitbah) according to Hukum Syarak, Section 15 of Act 303 governs remedies if either party breaks the engagement without lawful or reasonable cause. The party who defaults may be liable to return the betrothal gifts (or their value) and compensate the other party for actual expenses incurred in good faith in preparation for the marriage.',
  },
  {
    id: 'ifl-mas-kahwin',
    title: 'Mas Kahwin (Dowry) & Pemberian (Section 21)',
    subtitle:
      'The legal difference between mandatory mas kahwin recorded in the marriage register and customary pemberian/hantaran gifts.',
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Under Section 21 of Act 303, mas kahwin (mahr/dowry) is the obligatory gift from the husband to the wife upon nikah and must be paid or secured and recorded in the marriage register, along with any agreed pemberian (permissible customary gifts such as hantaran). Mas kahwin belongs solely to the wife as her right under Hukum Syarak, and discussing expectations honestly early in ta’aruf helps prevent misunderstandings between families.',
  },
  {
    id: 'ifl-nafkah',
    title: 'Spousal Rights & Nafkah (Sections 59–78)',
    subtitle:
      "A summary of the husband's statutory maintenance obligation (nafkah) and why clear financial readiness matters before marriage.",
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Part VI of Act 303 (Sections 59–78) sets out maintenance (nafkah) obligations in Islamic family law. Section 59 empowers the Syariah Court to order a husband to pay reasonable maintenance to his wife according to his means and needs, subject to conditions under Hukum Syarak (including provisions on nusyuz). Subsequent sections cover maintenance for children, enforcement of arrears, and interim maintenance orders—underscoring why open discussion of finances, nafkah, and household responsibilities is essential during ta’aruf.',
  },
  {
    id: 'ifl-iddah',
    title: 'Notice on Iddah & Divorce Status',
    subtitle:
      'Why divorced or widowed women must complete the waiting period (iddah) before remarrying and where official verification happens.',
    category: 'Islamic Family Law',
    authority: 'Act 303 · Federal Territories',
    content:
      'Under Hukum Syarak and Malaysian Islamic family law enactments, a divorced or widowed Muslim woman must complete her prescribed waiting period (iddah) before entering a new marriage contract. Before approving any remarriage, state Islamic religious departments and Marriage Registrars require official proof of divorce (Sijil Perakuan Cerai) or a spouse’s death certificate. Prospective couples should confirm that any prior marriage is legally dissolved and the iddah period has concluded before proceeding to khitbah or nikah.',
  },
];

export const SAKINAH_FAQS: SakinahFaqItem[] = [
  {
    id: 'faq-khitbah',
    sectionRef: 'Section 15, IFLA 1984',
    question:
      'Can someone break off a formal engagement (khitbah) without any consequences?',
    answer:
      'Informal ta’aruf on Mawaddah carries no legal binding. However, once a formal betrothal (khitbah) is entered according to Hukum Syarak, breaking it without lawful or reasonable cause may make the defaulting party liable to return betrothal gifts (or their value) and compensate actual wedding preparation expenses incurred in good faith.',
  },
  {
    id: 'faq-unregistered',
    sectionRef: 'Sections 39 & 40, IFLA 1984',
    question:
      'What happens if a couple marries without official permission or registration?',
    answer:
      'Solemnizing a marriage without proper authority (Section 39), without valid permission to marry, or without at least two credible witnesses (Section 40) is an offence punishable by a fine of up to RM1,000, imprisonment up to six months, or both. It also creates serious administrative hurdles when trying to register the marriage or protect spousal and children’s legal rights later.',
  },
  {
    id: 'faq-polygamy',
    sectionRef: 'Section 23, IFLA 1984',
    question:
      'Can a married man enter a polygamous marriage without Syariah Court approval?',
    answer:
      'No. No man may contract a polygamous marriage during an existing marriage without prior written permission from the Syariah Court. The Court considers whether the proposed marriage is just or necessary, the applicant’s financial capability to support all dependants, equitable treatment of wives, and whether it would cause darar syarie to existing wives.',
  },
  {
    id: 'faq-talaq',
    sectionRef: 'Section 47, IFLA 1984',
    question: 'How does a standard divorce (talaq) work in the Syariah Court?',
    answer:
      'Under Section 47, a spouse wishing to divorce submits an application to the Syariah Court. If reconciliation efforts fail and the Court is satisfied that the marriage has irretrievably broken down, the Court advises the husband to pronounce one talaq before the Court, which is then officially recorded.',
  },
  {
    id: 'faq-khulu',
    sectionRef: 'Section 49, IFLA 1984',
    question: "What is khulu' (cerai tebus talaq)?",
    answer:
      "Khulu' is divorce by redemption, where a wife seeks dissolution of the marriage by offering agreed compensation to her husband—such as returning her mas kahwin or agreed property—when both parties consent to the terms. Once approved, the Syariah Court records the divorce.",
  },
  {
    id: 'faq-taliq',
    sectionRef: 'Section 50, IFLA 1984',
    question: "What is a ta'liq divorce?",
    answer:
      "Ta'liq refers to the conditional stipulations agreed upon and printed on the marriage certificate. If a wife proves to the Syariah Court that her husband breached a valid ta'liq condition—such as abandoning her or failing to provide maintenance for a stated period—the Court may investigate, confirm the breach, and record a ta'liq divorce.",
  },
  {
    id: 'faq-fasakh',
    sectionRef: 'Section 52, IFLA 1984',
    question: 'When can a wife apply for fasakh (court dissolution of marriage)?',
    answer:
      'A wife may petition the Syariah Court for fasakh on recognized grounds under Hukum Syarak and the Act—for example, if the husband has disappeared, failed to provide maintenance, been imprisoned, suffers from impotence or severe mental illness, or treats her with physical or emotional cruelty.',
  },
  {
    id: 'faq-nafkah',
    sectionRef: 'Section 59, IFLA 1984',
    question:
      'What are a wife’s nafkah (maintenance) rights, and what does nusyuz mean?',
    answer:
      'Section 59 empowers the Syariah Court to order a husband to pay reasonable maintenance (nafkah) to his wife according to his means and needs. However, a wife loses entitlement to maintenance if she is nusyuz—meaning she unreasonably refuses to obey the lawful wishes of her husband (such as leaving the matrimonial home without valid reason). If she repents and returns, her right to nafkah is restored.',
  },
];

export const MALAYSIAN_LOCATIONS: string[] = [
  'Kuala Lumpur',
  'Petaling Jaya, Selangor',
  'Bangi, Selangor',
  'Shah Alam, Selangor',
  'Subang Jaya, Selangor',
  'Putrajaya',
  'Georgetown, Penang',
  'Johor Bahru, Johor',
  'Ipoh, Perak',
  'Seremban, Negeri Sembilan',
  'Melaka City, Melaka',
  'Kota Bharu, Kelantan',
  'Kuala Terengganu, Terengganu',
  'Kuantan, Pahang',
  'Alor Setar, Kedah',
  'Kuching, Sarawak',
  'Kota Kinabalu, Sabah',
];

export const MALAYSIAN_STATES: string[] = [
  'Johor',
  'Kedah',
  'Kelantan',
  'Kuala Lumpur',
  'Labuan',
  'Melaka',
  'Negeri Sembilan',
  'Pahang',
  'Penang',
  'Perak',
  'Perlis',
  'Putrajaya',
  'Sabah',
  'Sarawak',
  'Selangor',
  'Terengganu',
];

export const HIDDEN_LOCATION_MAS_KAHWIN_TEXT =
  'Prepare your heart and your wallet Brother';

export const STATE_MAS_KAHWIN_RATES: StateMasKahwinRate[] = [
  {
    state: 'Kuala Lumpur',
    single: 300,
    divorcedOrWidowed: 300,
    note: 'Updated effective 1 Oct 2023 (JAWI/MAIWP)',
  },
  {
    state: 'Putrajaya',
    single: 300,
    divorcedOrWidowed: 300,
    note: 'Updated effective 1 Oct 2023 (JAWI/MAIWP)',
  },
  {
    state: 'Labuan',
    single: 300,
    divorcedOrWidowed: 300,
    note: 'Updated effective 1 Oct 2023 (JAWI/MAIWP)',
  },
  { state: 'Selangor', single: 300, divorcedOrWidowed: 300 },
  { state: 'Negeri Sembilan', single: 200, divorcedOrWidowed: 100 },
  { state: 'Sarawak', single: 120, divorcedOrWidowed: 120 },
  { state: 'Perak', single: 101, divorcedOrWidowed: 101 },
  {
    state: 'Pahang',
    single: 100,
    divorcedOrWidowed: 100,
    note: 'Updated effective 28 Mar 2024 (JAIP)',
  },
  { state: 'Melaka', single: 100, divorcedOrWidowed: 100 },
  { state: 'Sabah', single: 100, divorcedOrWidowed: 80 },
  { state: 'Penang', single: 24, divorcedOrWidowed: 24 },
  { state: 'Johor', single: 22.5, divorcedOrWidowed: 22.5 },
  {
    state: 'Kedah',
    single: null,
    divorcedOrWidowed: null,
    note: 'No fixed minimum · by mutual agreement',
  },
  {
    state: 'Perlis',
    single: null,
    divorcedOrWidowed: null,
    note: 'No fixed minimum · by mutual agreement',
  },
  {
    state: 'Kelantan',
    single: null,
    divorcedOrWidowed: null,
    note: 'No fixed minimum · by mutual agreement',
  },
  {
    state: 'Terengganu',
    single: null,
    divorcedOrWidowed: null,
    note: 'No fixed minimum · by mutual agreement',
  },
];

export const REPORT_REASONS: string[] = [
  'Disrespectful or immodest behavior',
  'Suspected fake profile or misrepresentation',
  'Harassment or unwanted pressure',
  'Non-marital or misleading intentions',
  'Spam or solicitation',
  'Other safety concern',
];

export const TAARUF_PROMPTS: Record<
  TopicTag,
  { muslim: string[]; general: string[] }
> = {
  'Salam & Introduction': {
    muslim: [
      "Assalamualaikum! Thank you for connecting. What motivated you to look for marriage at this stage of life?",
      "Assalamualaikum. How would your family or close friends describe your personality in everyday life?",
      "Assalamualaikum! What is your preferred pace for ta'aruf, and when would you like to involve our families or Wali?",
      "Assalamualaikum. I noticed we share some similar interests—what do you usually enjoy doing on a quiet weekend?",
    ],
    general: [
      'Hello! Thank you for connecting. What motivated you to seek marriage at this stage of life?',
      'Hi! How would your family or close friends describe your personality in everyday life?',
      'Hello! What pace are you most comfortable with as we get to know each other and eventually meet families?',
      'Hi there! I noticed we share similar interests—what does an ideal relaxing weekend look like for you?',
    ],
  },
  'Deen & Family Values': {
    muslim: [
      'How do you envision nurturing a peaceful, faith-centered home together after nikah?',
      'How close are you with your family, and how do you hope to balance visiting both sides—especially during Raya?',
      'What are your thoughts on raising children, and what Islamic values matter most for you to pass on?',
      'When disagreements happen in a marriage, how do you prefer to resolve them with patience and adab?',
    ],
    general: [
      'What core values or spiritual habits matter most to you in building a warm, supportive home?',
      'How close are you with your family, and how do you envision balancing time with both families during festive seasons?',
      'What are your hopes regarding children and the key values you would want to pass on?',
      'When disagreements come up, what helps you communicate calmly and resolve things respectfully?',
    ],
  },
  'Life Goals & Career': {
    muslim: [
      'Where do you hope to settle down in Malaysia over the next 3–5 years, and are you open to relocating?',
      'How do you view managing household finances, nafkah, savings, and shared responsibilities as a couple?',
      'How do you envision balancing career ambitions with family life and time together?',
      'What is your preferred living arrangement after marriage—living independently or near parents?',
    ],
    general: [
      'Where do you picture settling down over the next 3–5 years, and are you open to relocating for work or family?',
      'How do you prefer to approach joint financial planning, budgeting, and dividing household responsibilities?',
      'How do you envision balancing career goals with family time and personal rest?',
      'Would you prefer living independently after marriage or staying close to parents?',
    ],
  },
  'General Question': {
    muslim: [
      'Are there any non-negotiables or deal-breakers you believe are important to share openly right away?',
      'What is a habit or personal goal you have been working on improving this year?',
      'What are your expectations around your ideal timeline from ta’aruf to khitbah and nikah?',
      'How do you usually unwind and recharge after a stressful week at work?',
    ],
    general: [
      'Are there any important deal-breakers or expectations you think are helpful to share openly early on?',
      'What is a personal goal or habit you have been working on growing this year?',
      'What timeline feels realistic and comfortable for you from getting to know someone to engagement and marriage?',
      'How do you usually unwind and recharge after a demanding week at work?',
    ],
  },
};
