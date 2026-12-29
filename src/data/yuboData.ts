export const YUBO_ASSETS = {
  heroFriendsGroup: '/src/assets/images/yubo_hero_friends_group_1797844992551.jpg',
  heroOuterCircle: '/src/assets/images/hero_friends_circle_1797843143751.jpg',
  heroOuterLive: '/src/assets/images/phone_live_friends_1797843144700.jpg',
  heroOuterBeanie: '/src/assets/images/belong_beanie_portrait_1797843146840.jpg',
  friendsMealPortrait: '/src/assets/images/yubo_friends_meal_portrait_1797844992692.jpg',
  blogObsession: '/src/assets/images/yubo_blog_genz_obsession_1797844994626.jpg',
  avatarHoney: '/src/assets/images/phone_honey_stream_1797843143811.jpg',
  avatarLiveFriends: '/src/assets/images/phone_live_friends_1797843144700.jpg',
  avatarBeanie: '/src/assets/images/belong_beanie_portrait_1797843146840.jpg',
  avatarSmile: '/src/assets/images/blog_thank_you_next_1797843147172.jpg',
  avatarSquad: '/src/assets/images/blog_friends_circle_1797843148770.jpg',
} as const;

export const KRUZ_CAMPUSES = [
  'UNILAG',
  'UI',
  'OAU',
  'UNN',
  'ABU',
  'FUTA',
  'Covenant',
  'LASU',
  'UNIBEN',
  'Babcock',
] as const;

export interface FriendRequestItem {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  mutualTag: string;
}

export const FRIEND_REQUESTS: FriendRequestItem[] = [
  {
    id: 'unilag',
    name: 'k/unilag-pulse',
    handle: '14.2k members · UNILAG',
    avatar: YUBO_ASSETS.avatarSmile,
    mutualTag: 'Campus',
  },
  {
    id: 'tech-builders',
    name: 'k/builders',
    handle: '8.9k members · Tech & Design',
    avatar: YUBO_ASSETS.heroOuterLive,
    mutualTag: 'Technology',
  },
  {
    id: 'afrobeats',
    name: 'k/afrobeats-live',
    handle: '19.4k members · Daily Spaces',
    avatar: YUBO_ASSETS.avatarHoney,
    mutualTag: 'Music',
  },
  {
    id: 'oau-gist',
    name: 'k/oau-mask',
    handle: '11.1k members · Mask Mode',
    avatar: YUBO_ASSETS.avatarBeanie,
    mutualTag: 'Campus',
  },
  {
    id: 'post-market',
    name: 'k/post-market',
    handle: '6.4k members · Creators',
    avatar: YUBO_ASSETS.friendsMealPortrait,
    mutualTag: 'Creators',
  },
  {
    id: 'ui-creative',
    name: 'k/ui-reels',
    handle: '9.7k members · Film & Video',
    avatar: YUBO_ASSETS.blogObsession,
    mutualTag: 'Reels',
  },
  {
    id: 'covenant',
    name: 'k/covenant-hub',
    handle: '7.3k members · Covenant',
    avatar: YUBO_ASSETS.heroFriendsGroup,
    mutualTag: 'Campus',
  },
  {
    id: 'founders',
    name: 'k/night-owls',
    handle: '12.6k members · Late Audio',
    avatar: YUBO_ASSETS.avatarSquad,
    mutualTag: 'Spaces',
  },
];

export interface LiveProfile {
  id: string;
  name: string;
  age: number;
  location: string;
  tags: string[];
  photo: string;
  viewers: number;
  bio: string;
}

export const LIVE_PROFILES: LiveProfile[] = [
  {
    id: 'ada',
    name: 'Ada',
    age: 21,
    location: 'UNILAG · Lagos',
    tags: ['Music', 'Spaces', 'Reels'],
    photo: YUBO_ASSETS.avatarHoney,
    viewers: 142,
    bio: 'Hosting late-night music Spaces and sharing campus playlists from Lagos.',
  },
  {
    id: 'zainab',
    name: 'Zainab',
    age: 20,
    location: 'UI · Ibadan',
    tags: ['Squads', 'Design', 'Photography'],
    photo: YUBO_ASSETS.avatarBeanie,
    viewers: 96,
    bio: 'Product design student running the UI creative Squad and weekend photo walks.',
  },
  {
    id: 'chidi',
    name: 'Chidi & Crew',
    age: 22,
    location: 'OAU · Ile-Ife',
    tags: ['Spaces', 'Startups', 'Campus'],
    photo: YUBO_ASSETS.friendsMealPortrait,
    viewers: 218,
    bio: 'Weekly live audio room on student projects, media, and campus life at OAU.',
  },
  {
    id: 'tobi',
    name: 'Tobi',
    age: 21,
    location: 'Covenant · Ota',
    tags: ['Post Market', 'Reels', 'Tech'],
    photo: YUBO_ASSETS.heroOuterLive,
    viewers: 175,
    bio: 'Short-film creator sharing behind-the-scenes edits and campus stories.',
  },
];

export interface BlogSectionBlock {
  heading: string;
  paragraphs: string[];
  widget?: 'safeblur-demo' | 'age-verification-demo' | 'obsession-tags' | 'muted-words-demo';
}

export interface BlogArticle {
  id: string;
  category: 'Economy' | 'Safety' | 'Product' | 'Engineering';
  categoryPillClass: string;
  title: string;
  shortCardTitle: string;
  readTime: string;
  author: string;
  date: string;
  visualType: 'photo' | 'age-verification' | 'safeblur' | 'moderation';
  image?: string;
  excerpt: string;
  leadParagraphs: string[];
  sections: BlogSectionBlock[];
  relatedIds: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'inside-the-kruz-post-market',
    category: 'Economy',
    categoryPillClass: 'bg-[#FF9F0A] text-[#0C0C0E]',
    title: 'How the Kruz Post Market Helps Creators Earn From Day One',
    shortCardTitle: 'How the Kruz Post Market Helps Creators Earn From Day One',
    readTime: '4 min read',
    author: 'Kruz Product Team',
    date: 'Recent',
    visualType: 'photo',
    image: YUBO_ASSETS.blogObsession,
    excerpt:
      'A closer look at how Kruz combines a Naira wallet, Kruz Points, and transparent post pricing so creators do not have to wait for ad revenue.',
    leadParagraphs: [
      'Most social platforms ask creators to build an audience for years before seeing a meaningful payout. Even then, ad revenue is unpredictable and heavily weighted toward a small fraction of accounts.',
      'We built the Kruz Post Market and Dual Wallet to give creators a simpler path. Supporters can back standout posts directly, unlock paid Squads, or send instant tips in Naira through Paystack without leaving the app.',
    ],
    sections: [
      {
        heading: 'Clear pricing and transparent records',
        paragraphs: [
          'Every transaction on Kruz is designed to be straightforward to understand and verify. Cash balances stay separate from non-cash Kruz Points (KZ), and every tip, subscription, or withdrawal generates a downloadable receipt.',
          'Behind the scenes, our pricing engine runs the same exact integer calculations across Android, iOS, and Web so balances and fees always stay consistent across devices.',
        ],
        widget: 'obsession-tags',
      },
      {
        heading: 'Privacy controls built into your wallet',
        paragraphs: [
          'Checking your balance in public should feel comfortable. Your Kruz Wallet includes one-tap Hide Balance mode, PIN protection for withdrawals, and fast local bank payouts.',
        ],
      },
    ],
    relatedIds: ['kruz-spaces-vibematch-dynamic-island', 'mask-mode-and-dm-privacy'],
  },
  {
    id: 'kruz-spaces-vibematch-dynamic-island',
    category: 'Product',
    categoryPillClass: 'bg-[#22C55E] text-[#0C0C0E]',
    title: 'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays',
    shortCardTitle: 'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays',
    readTime: '3 min read',
    author: 'Kruz Product Team',
    date: 'December 2026',
    visualType: 'age-verification',
    excerpt:
      'Host live audio conversations with your Squad, invite co-hosts on stage, keep listening in the background, and share recordings afterward.',
    leadParagraphs: [
      'Some of the best conversations on campus happen late at night or right after an event. Kruz Spaces lets anyone start a live audio room in seconds or schedule a session ahead of time for their Squad.',
      'Hosts have straightforward controls to invite co-hosts, manage speaker requests, and mute disruptions. When a room wraps up, recorded Space Replays let members catch up on what they missed.',
    ],
    sections: [
      {
        heading: 'Listen smoothly while multitasking',
        paragraphs: [
          'You should not have to keep one screen open just to stay in a conversation. Kruz Spaces continues playing cleanly in the background on both iOS and Android, with lock-screen controls and Dynamic Island support on compatible iPhones.',
          'When you want to meet someone new from another campus, VibeMatch connects you with people who share your interests for quick voice or video conversations.',
        ],
        widget: 'age-verification-demo',
      },
      {
        heading: 'Manage multiple accounts with ease',
        paragraphs: [
          'Many students and creators run a personal profile alongside a club, media page, or business account. Kruz lets you stay signed into up to 10 accounts on one device and automatically switches to the right profile when you tap a notification.',
        ],
      },
    ],
    relatedIds: ['mask-mode-and-dm-privacy', 'engineering-kruz-for-2gb-ram'],
  },
  {
    id: 'mask-mode-and-dm-privacy',
    category: 'Safety',
    categoryPillClass: 'bg-[#818CF8] text-[#0C0C0E]',
    title: 'Mask Mode and Message Requests: How We Keep Campus Squads Safe',
    shortCardTitle: 'Mask Mode and Message Requests: Keeping Campus Squads Safe',
    readTime: '3 min read',
    author: 'Kruz Trust & Safety',
    date: 'November 2026',
    visualType: 'safeblur',
    excerpt:
      'Open conversation only works when people feel protected. Here is how our privacy controls, Message Requests, and moderation tools work together.',
    leadParagraphs: [
      'Campus Squads are meant for honest conversation, whether you are asking for advice, sharing campus news, or posting anonymously through Mask Mode. At the same time, privacy should never come at the expense of personal safety.',
      'That is why every Kruz account includes built-in Message Requests and customizable DM settings. Messages from people you do not follow are filtered out of your primary inbox until you choose to accept them.',
    ],
    sections: [
      {
        heading: 'You decide who can reach you',
        paragraphs: [
          'In your privacy settings, you can allow direct messages from everyone, restrict them to mutual connections, or route unfamiliar senders to Message Requests. From there, you can preview, accept, mute, or report with a single tap.',
        ],
        widget: 'safeblur-demo',
      },
      {
        heading: 'Clear accountability behind Mask Mode',
        paragraphs: [
          'Mask Mode hides your display name from other members inside participating Squads, not from our safety systems. If someone violates our Community Guidelines while masked, moderators can still investigate and take action on the underlying account.',
        ],
      },
    ],
    relatedIds: ['engineering-kruz-for-2gb-ram', 'inside-the-kruz-post-market'],
  },
  {
    id: 'engineering-kruz-for-2gb-ram',
    category: 'Engineering',
    categoryPillClass: 'bg-[#FF5A36] text-[#0C0C0E]',
    title: 'Why We Built Kruz Natively for Every Phone',
    shortCardTitle: 'Why We Built Kruz Natively for Every Phone',
    readTime: '4 min read',
    author: 'Kruz Engineering',
    date: 'October 2026',
    visualType: 'moderation',
    excerpt:
      'A look at how our mobile and systems team keeps scrolling, video playback, and live audio responsive on entry-level Android and iOS devices.',
    leadParagraphs: [
      'Too many modern social apps feel fast only on brand-new flagship phones. On devices with 2 GB of RAM or variable mobile connections, heavy cross-platform wrappers stutter, drain battery, and crash mid-call.',
      'From the start, we chose to build Kruz natively in Kotlin for Android and SwiftUI for iOS, paired with a shared Rust core for consistent ranking and pricing logic across platforms.',
    ],
    sections: [
      {
        heading: 'Designed for low memory and real-world networks',
        paragraphs: [
          'Strict image memory budgets, adaptive media sizing, and careful app-size optimization keep Kruz light on storage and memory. Combined with customizable feed filters and muted keywords, the experience stays calm, fast, and dependable every day.',
        ],
        widget: 'muted-words-demo',
      },
    ],
    relatedIds: ['inside-the-kruz-post-market', 'kruz-spaces-vibematch-dynamic-island'],
  },
];

export interface NavGroupItem {
  label: string;
  action: 'info' | 'blog' | 'download';
  targetId?: string;
}

export interface NavGroup {
  id: string;
  title: string;
  items: NavGroupItem[];
}

export const SIDEBAR_NAV_GROUPS: NavGroup[] = [
  {
    id: 'about',
    title: 'About',
    items: [
      { label: 'About us', action: 'info', targetId: 'about-us' },
      { label: 'Newsroom', action: 'info', targetId: 'newsroom' },
      { label: 'Careers', action: 'info', targetId: 'careers' },
      { label: 'Contact us', action: 'info', targetId: 'contact-us' },
    ],
  },
  {
    id: 'community',
    title: 'Community',
    items: [
      { label: 'Community Guidelines', action: 'info', targetId: 'community-guidelines' },
      { label: 'Blog', action: 'blog' },
    ],
  },
  {
    id: 'safety-hub',
    title: 'Safety Hub',
    items: [
      { label: 'Our Approach', action: 'info', targetId: 'our-approach' },
      { label: 'Safety Guidance', action: 'info', targetId: 'safety-guidance' },
      { label: 'Safety Tools', action: 'info', targetId: 'safety-tools' },
      { label: 'Resources', action: 'info', targetId: 'resources' },
      { label: 'Transparency Report', action: 'info', targetId: 'transparency-report' },
      { label: 'Report', action: 'info', targetId: 'report' },
    ],
  },
  {
    id: 'privacy-hub',
    title: 'Privacy Hub',
    items: [
      { label: 'Privacy Policy', action: 'info', targetId: 'privacy-policy' },
      { label: 'Regional Privacy Notice', action: 'info', targetId: 'us-privacy-notice' },
      { label: 'Cookies Policy', action: 'info', targetId: 'cookies-policy' },
      { label: 'Privacy & Security Tips', action: 'info', targetId: 'privacy-tips' },
      { label: 'Your Rights Over Your Data', action: 'info', targetId: 'data-rights' },
      { label: "Moderation's Decision-Making", action: 'info', targetId: 'moderation-decisions' },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      { label: 'Help Center', action: 'info', targetId: 'help-center' },
      { label: 'FAQ', action: 'info', targetId: 'faq' },
    ],
  },
  {
    id: 'legal',
    title: 'Legal',
    items: [
      { label: 'Terms', action: 'info', targetId: 'terms' },
      { label: 'Legal Notice', action: 'info', targetId: 'legal-notice' },
      { label: 'Law Enforcement', action: 'info', targetId: 'law-enforcement' },
    ],
  },
];

export type SupportedLanguage =
  | 'English'
  | 'Français'
  | 'Español'
  | 'Deutsch'
  | 'Português'
  | 'Italiano';

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  'English',
  'Français',
  'Español',
  'Deutsch',
  'Português',
  'Italiano',
];
