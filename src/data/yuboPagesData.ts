import { SIDEBAR_NAV_GROUPS, YUBO_ASSETS } from './yuboData';

export type HubId = 'legal' | 'safety-hub' | 'privacy-hub' | 'support';

export interface HubTab {
  id: string;
  label: string;
}

export interface HubConfig {
  id: HubId;
  title: string;
  tabs: HubTab[];
}

export const HUB_CONFIGS: Record<HubId, HubConfig> = {
  legal: {
    id: 'legal',
    title: 'Legal',
    tabs: [
      { id: 'terms', label: 'Terms' },
      { id: 'privacy-policy', label: 'Privacy Policy' },
      { id: 'cookies-policy', label: 'Cookies Policy' },
      { id: 'legal-notice', label: 'Legal Notice' },
      { id: 'law-enforcement', label: 'Law Enforcement' },
    ],
  },
  'safety-hub': {
    id: 'safety-hub',
    title: 'Safety Hub',
    tabs: [
      { id: 'our-approach', label: 'Our Approach' },
      { id: 'safety-guidance', label: 'Safety Guidance' },
      { id: 'safety-tools', label: 'Safety Tools' },
      { id: 'resources', label: 'Resources' },
      { id: 'transparency-report', label: 'Transparency Report' },
      { id: 'report', label: 'Report' },
    ],
  },
  'privacy-hub': {
    id: 'privacy-hub',
    title: 'Privacy Hub',
    tabs: [
      { id: 'privacy-policy', label: 'Privacy Policy' },
      { id: 'us-privacy-notice', label: 'Regional Privacy Notice' },
      { id: 'cookies-policy', label: 'Cookies Policy' },
      { id: 'privacy-tips', label: 'Privacy & Security Tips' },
      { id: 'data-rights', label: 'Your Rights Over Your Data' },
      { id: 'moderation-decisions', label: "Moderation's Decision-Making" },
    ],
  },
  support: {
    id: 'support',
    title: 'Support',
    tabs: [
      { id: 'help-center', label: 'Help Center' },
      { id: 'faq', label: 'FAQ' },
    ],
  },
};

export interface DocumentSection {
  id: string;
  tocLabel: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface DocumentStat {
  value: string;
  label: string;
  detail: string;
}

export interface HubDocumentPageData {
  id: string;
  defaultHub: HubId | 'standalone';
  bannerTitle?: string;
  title: string;
  lastUpdated?: string;
  layout: 'two-column-toc' | 'single-column';
  sections: DocumentSection[];
  stats?: DocumentStat[];
  hasReportForm?: boolean;
  hasDataRightsRequest?: boolean;
}

export const DOCUMENT_PAGES: Record<string, HubDocumentPageData> = {
  terms: {
    id: 'terms',
    defaultHub: 'legal',
    title: 'Terms of Service',
    lastUpdated: 'Last updated on 29 December 2026',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'introduction',
        tocLabel: 'Introduction',
        heading: 'Introduction',
        paragraphs: [
          'Welcome to Kruz. These Terms of Service govern your access to and use of the Kruz mobile applications for Android and iOS, our web application at app.kruzsocial.xyz, and all related services including Posts, Squads, Reels, Spaces, Messages, VibeMatch, and the Kruz Wallet and Post Market.',
          'By creating an account or using Kruz, you agree to these Terms, our Privacy Policy, our Legal Notice, and our Community Guidelines.',
        ],
      },
      {
        id: 'acceptance',
        tocLabel: '1. ACCEPTANCE OF TERMS',
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By downloading, installing, registering for, or using Kruz, you confirm that you have read and agreed to these Terms of Service.',
          'We may update these Terms as our products evolve or as required by law. When we make material changes, we will notify you inside the app before the updates take effect.',
        ],
      },
      {
        id: 'account',
        tocLabel: '2. YOUR ACCOUNT',
        heading: '2. Creating and Managing Your Account',
        paragraphs: [
          'Kruz lets you stay signed into up to 10 accounts on a single device. You are responsible for keeping your login credentials and Wallet PIN secure across every account you manage.',
        ],
        bullets: [
          'Provide accurate registration details and do not share your Wallet PIN or login verification codes.',
          'Do not impersonate other people, universities, student organizations, or Kruz employees.',
          'You may deactivate or permanently delete any account at any time in Settings.',
        ],
      },
      {
        id: 'services',
        tocLabel: '3. WALLET & POST MARKET',
        heading: '3. Kruz Wallet, Payments, and Post Market',
        paragraphs: [
          'Kruz provides a Naira Cash Wallet powered by Paystack for deposits, peer-to-peer transfers, creator tips, Squad subscriptions, and bank withdrawals, alongside non-cash Kruz Points (KZ) used for community rewards and Post Market activity.',
          'Cash transactions are processed through regulated payment partners and include downloadable receipts. Non-cash Kruz Points (KZ) do not carry a guaranteed cash value outside published creator payout programs.',
        ],
      },
      {
        id: 'conduct',
        tocLabel: '4. CONTENT & OWNERSHIP',
        heading: '4. User Content and Intellectual Property',
        paragraphs: [
          'You retain ownership of the posts, videos, audio, and messages you share on Kruz. By posting content, you grant Kruz a limited license to host, display, and distribute it as needed to operate the service.',
          'All Kruz software, applications, trademarks, logos, visual designs, and proprietary systems are the exclusive intellectual property of Kruz (Copyright © 2026 Kruz. All Rights Reserved). Copying, scraping, reverse engineering, or redistributing Kruz software without written permission is prohibited.',
        ],
      },
      {
        id: 'termination',
        tocLabel: '5. ENFORCEMENT & LAW',
        heading: '5. Enforcement, Appeals, and Governing Law',
        paragraphs: [
          'Violations of these Terms or our Community Guidelines may result in content removal, temporary feature restrictions, payout holds during fraud investigations, or account suspension. Affected users may request a review through Kruz Support.',
          'These Terms are governed by applicable laws, including the Nigerian Copyright Act, applicable data protection legislation, and international intellectual property treaties.',
        ],
      },
    ],
  },
  'privacy-policy': {
    id: 'privacy-policy',
    defaultHub: 'privacy-hub',
    title: 'Privacy Policy',
    lastUpdated: 'Last updated on 29 December 2026',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'introduction',
        tocLabel: 'Introduction',
        heading: 'Introduction',
        paragraphs: [
          'Your privacy matters to us. This Privacy Policy explains what information Kruz collects when you use our mobile and web apps, how we use and protect that information, and the controls available to you.',
        ],
      },
      {
        id: 'data-collected',
        tocLabel: '1. INFORMATION WE COLLECT',
        heading: '1. Information We Collect',
        paragraphs: [
          'We collect only the information necessary to operate your account, deliver messages and live audio, and process payments securely:',
        ],
        bullets: [
          'Account and Profile Details: Your username, display name, profile photo, bio, and optional campus selection.',
          'Notifications and Device Tokens: Technical identifiers needed to deliver push notifications accurately to the right account on your device.',
          'Payment and Payout Records: Transaction history, receipts, and bank account verification details processed through Paystack for Naira deposits and withdrawals.',
          'Safety Reports: Information you provide when reporting abuse, spam, or suspicious wallet activity.',
        ],
      },
      {
        id: 'how-we-use',
        tocLabel: '2. HOW WE USE DATA',
        heading: '2. How We Use and Protect Your Information',
        paragraphs: [
          'We use your information to run feeds, Squads, live Spaces, messaging, and payment services, as well as to prevent spam, fraud, and unauthorized account access. Private messages and financial records are protected with strict access controls and encryption in transit.',
          'Kruz does not sell your personal data, private messages, or wallet history to third-party data brokers.',
        ],
      },
      {
        id: 'retention',
        tocLabel: '3. SECURITY & RETENTION',
        heading: '3. Account Security and Data Retention',
        paragraphs: [
          'You can hide your balance on screen with Hide Balance mode, protect withdrawals with a Wallet PIN, and delete your account at any time. Certain payment records may be retained where required by financial and tax regulations.',
        ],
      },
      {
        id: 'your-rights',
        tocLabel: '4. YOUR RIGHTS',
        heading: '4. Your Privacy Rights',
        paragraphs: [
          'You can access, update, export, or delete your personal data through Settings inside Kruz or by contacting our privacy team at fortunedomination@gmail.com.',
        ],
      },
    ],
  },
  'cookies-policy': {
    id: 'cookies-policy',
    defaultHub: 'privacy-hub',
    title: 'Cookies Policy',
    lastUpdated: 'Last updated on 29 December 2026',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'introduction',
        tocLabel: 'Overview',
        heading: 'How Kruz Uses Cookies and Local Storage',
        paragraphs: [
          'When you visit Kruz on the web, we use essential cookies and browser storage to keep you signed in securely, remember your display theme, and save your chosen language.',
        ],
      },
      {
        id: 'categories',
        tocLabel: 'Types of Storage',
        heading: 'Categories We Use',
        paragraphs: [
          'We limit browser storage to practical, functional purposes:',
        ],
        bullets: [
          'Authentication and Security: Keeps your session active and protects your account against unauthorized access.',
          'Preferences: Saves your theme choice (Dark, Dim, or Light) and selected display language.',
          'Performance: Helps pages and media load smoothly across visits.',
        ],
      },
      {
        id: 'managing',
        tocLabel: 'Managing Cookies',
        heading: 'Managing Your Browser Settings',
        paragraphs: [
          'You can clear or block cookies at any time through your browser settings. Please note that disabling essential storage will sign you out of active web sessions.',
        ],
      },
    ],
  },
  'legal-notice': {
    id: 'legal-notice',
    defaultHub: 'legal',
    title: 'Legal Notice',
    lastUpdated: 'Copyright © 2026 Kruz. All Rights Reserved.',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'ownership',
        tocLabel: '1. PROPRIETARY OWNERSHIP',
        heading: '1. Proprietary Ownership',
        paragraphs: [
          'All source code, compiled binaries, Android and iOS applications, web applications, backend services, database schemas, interface designs, artwork, logos, brand assets, and documentation (collectively, the "Software") are the exclusive intellectual property and confidential property of Kruz.',
          'This Software is proprietary and not open source. No license, express or implied, is granted to copy, modify, or redistribute any part of the Software without prior written authorization from the copyright holder.',
        ],
      },
      {
        id: 'prohibited',
        tocLabel: '2. PROHIBITED USES',
        heading: '2. Strictly Prohibited Actions',
        paragraphs: [
          'Without written permission from Kruz, no person, company, or automated system may:',
        ],
        bullets: [
          'Copy, clone, mirror, or reproduce any part of the Software, source code, or brand assets.',
          'Redistribute, resell, sublicense, or republish any portion of the platform.',
          'Create derivative works based on the Software or its visual identity.',
          'Reverse engineer, decompile, disassemble, or scrape proprietary code, models, or data.',
          'Remove or alter copyright, trademark, or ownership notices.',
          'Use any portion of the Software to train machine learning models or build competing services.',
        ],
      },
      {
        id: 'enforcement',
        tocLabel: '3. ENFORCEMENT',
        heading: '3. Copyright and Legal Enforcement',
        paragraphs: [
          'Unauthorized reproduction, misappropriation, or infringement of Kruz intellectual property violates applicable copyright and cybercrime laws, including the Nigerian Copyright Act, the DMCA, and international intellectual property treaties.',
          'Kruz actively enforces its rights through formal takedown notices, civil remedies, and legal action where necessary.',
        ],
      },
      {
        id: 'contact',
        tocLabel: '4. CONTACT',
        heading: '4. Licensing and Legal Contact',
        paragraphs: [
          'For licensing inquiries, permissions, or infringement reports, contact fortunedomination@gmail.com.',
        ],
      },
    ],
  },
  'law-enforcement': {
    id: 'law-enforcement',
    defaultHub: 'legal',
    title: 'Law Enforcement Guidelines',
    lastUpdated: 'Last updated on 29 December 2026',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'overview',
        tocLabel: 'Overview',
        heading: 'Overview',
        paragraphs: [
          'Kruz works with authorized law enforcement agencies in accordance with applicable Nigerian and international law while upholding user privacy and due process.',
        ],
      },
      {
        id: 'legal-process',
        tocLabel: '1. LEGAL PROCESS',
        heading: '1. Requirements for Information Requests',
        paragraphs: [
          'Routine requests for account information or transaction records require valid legal process issued by a court or statutory authority with jurisdiction.',
        ],
        bullets: [
          'Send requests from an official government or agency email address to fortunedomination@gmail.com.',
          'Include specific usernames, account identifiers, or receipt references along with a clear date range.',
          'State the legal basis and the exact records requested.',
        ],
      },
      {
        id: 'emergency',
        tocLabel: '2. EMERGENCY REQUESTS',
        heading: '2. Emergency Disclosure Requests',
        paragraphs: [
          'In urgent situations involving an imminent threat to life or serious physical harm, verified law enforcement officers may submit an emergency request for prioritized review.',
        ],
      },
      {
        id: 'preservation',
        tocLabel: '3. PRESERVATION',
        heading: '3. Preservation Requests',
        paragraphs: [
          'Upon receiving a valid written preservation request, Kruz will preserve relevant account records for 90 days while formal legal process is obtained.',
        ],
      },
    ],
  },
  'our-approach': {
    id: 'our-approach',
    defaultHub: 'safety-hub',
    title: 'Our Approach',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'introduction',
        tocLabel: 'Introduction',
        heading: 'Building a Safer Social Platform',
        paragraphs: [
          'People share more honestly when they know their inbox, conversations, and wallet are protected. Safety at Kruz is built into every feature, from private messaging controls to live audio moderation and secure payments.',
        ],
      },
      {
        id: 'safety-strategy',
        tocLabel: 'Core Principles',
        heading: 'Our Four Safety Principles',
        paragraphs: [
          'Every product decision we make is guided by four practical commitments:',
        ],
        bullets: [
          'Inbox Control: Message Requests and DM privacy settings keep unfamiliar messages separate from your main chats.',
          'Responsible Anonymity: Mask Mode lets students post candidly inside Squads while keeping abusive behavior fully reportable and accountable.',
          'Wallet Security: PIN-protected withdrawals, Hide Balance privacy, and verifiable transaction receipts protect every payout.',
          'Responsive Moderation: Community moderators and our Trust & Safety team review reports and enforce clear rules consistently.',
        ],
      },
      {
        id: 'human-rights',
        tocLabel: 'Community Standards',
        heading: 'Supporting Healthy Campus Communities',
        paragraphs: [
          'Across universities and interest groups, we protect open discussion and creativity while drawing firm lines against harassment, fraud, and impersonation.',
        ],
      },
      {
        id: 'protection-measures',
        tocLabel: 'Practical Protections',
        heading: 'Built-In Protections Across Devices',
        paragraphs: [
          'Lock-screen notification privacy keeps message content discreet across accounts, and Space hosts can mute or remove disruptive speakers immediately.',
        ],
      },
    ],
  },
  'safety-guidance': {
    id: 'safety-guidance',
    defaultHub: 'safety-hub',
    title: 'Safety Guidance',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'introduction',
        tocLabel: 'Everyday Safety',
        heading: 'Practical Safety Habits on Kruz',
        paragraphs: [
          'A few simple settings help keep your profile, messages, and wallet secure every day.',
        ],
      },
      {
        id: 'wallet-safety',
        tocLabel: 'Wallet Security',
        heading: 'Keeping Your Wallet Protected',
        paragraphs: [
          'Set a unique Wallet PIN before sending transfers or withdrawing funds, and use Hide Balance whenever you check your wallet around other people.',
        ],
        bullets: [
          'Never share your Wallet PIN or login codes. Kruz support will never ask for them.',
          'Confirm a creator’s profile and verification badge before sending tips or joining paid Squads.',
          'Save your official Kruz Wallet receipt for any important payment or withdrawal.',
        ],
      },
      {
        id: 'hosting-spaces',
        tocLabel: 'Hosting Spaces',
        heading: 'Running Smooth Live Audio Spaces',
        paragraphs: [
          'When hosting larger rooms, invite trusted co-hosts to help manage speaker requests and mute or remove anyone who disrupts the conversation.',
        ],
      },
      {
        id: 'boundaries',
        tocLabel: 'Blocking & Reporting',
        heading: 'Manage Boundaries Anytime',
        paragraphs: [
          'Use Message Requests to filter unfamiliar senders, mute noisy threads, and block or report any account that makes you uncomfortable.',
        ],
      },
    ],
  },
  'safety-tools': {
    id: 'safety-tools',
    defaultHub: 'safety-hub',
    title: 'Safety Tools',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'dm-privacy',
        tocLabel: 'Message Requests',
        heading: 'DM Privacy and Message Requests',
        paragraphs: [
          'Decide who can message you directly. Messages from people you do not follow go straight to Message Requests, where you can preview, accept, delete, or block without notifying the sender.',
        ],
      },
      {
        id: 'wallet-controls',
        tocLabel: 'Wallet PIN & Privacy',
        heading: 'Wallet PIN and Hide Balance Mode',
        paragraphs: [
          'Hide your cash balance and Kruz Points with one tap when in public, and require your personal Wallet PIN for outgoing transfers and bank withdrawals.',
        ],
      },
      {
        id: 'space-controls',
        tocLabel: 'Live Space Controls',
        heading: 'Host and Co-Host Moderation Tools',
        paragraphs: [
          'Hosts can approve speakers, mute microphones, remove disruptive listeners, and choose whether a recorded Space Replay is published after the session ends.',
        ],
      },
      {
        id: 'badges-tombstones',
        tocLabel: 'Verification & Clarity',
        heading: 'Verified Badges and Clear Removal Notices',
        paragraphs: [
          'Verified creator, organization, and campus badges help you recognize authentic accounts quickly, while clear removal notices keep comment threads transparent when violating posts are taken down.',
        ],
      },
    ],
  },
  resources: {
    id: 'resources',
    defaultHub: 'safety-hub',
    title: 'Resources',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'wellbeing',
        tocLabel: 'Digital Wellbeing',
        heading: 'Healthy Habits Online',
        paragraphs: [
          'Manage notification schedules, mute keywords you prefer not to see, and switch to dark mode at night so Kruz fits comfortably into your daily routine.',
        ],
      },
      {
        id: 'helplines',
        tocLabel: 'Support Helplines',
        heading: 'Confidential Support Helplines',
        paragraphs: [
          'If you or someone you know needs immediate emotional or crisis support, free confidential help is available:',
        ],
        bullets: [
          'Nigeria: Mentally Aware Nigeria Initiative (MANI) — 0809 111 6264 · SURPIN Helpline — 0908 021 7555.',
          'United Kingdom: Samaritans — Call 116 123 or text SHOUT to 85258.',
          'United States & Canada: Call or text 988 (Suicide & Crisis Lifeline).',
          'International: Locate free local support services at findahelpline.com.',
        ],
      },
      {
        id: 'creator-safety',
        tocLabel: 'For Squad Leaders',
        heading: 'Guide for Squad Moderators',
        paragraphs: [
          'If you run a campus or interest Squad, pin clear community rules, add reliable co-moderators, and respond promptly to flagged posts to keep discussions welcoming.',
        ],
      },
    ],
  },
  'transparency-report': {
    id: 'transparency-report',
    defaultHub: 'safety-hub',
    title: 'Transparency Report',
    lastUpdated: 'Reporting Period: 2026 Overview',
    layout: 'two-column-toc',
    stats: [
      {
        value: '24/7',
        label: 'Safety Review Coverage',
        detail: 'Continuous monitoring and human escalation for urgent abuse and fraud reports.',
      },
      {
        value: '10',
        label: 'Isolated Account Slots',
        detail: 'Separate session storage and private notification handling per saved account.',
      },
      {
        value: '100%',
        label: 'Receipt Transparency',
        detail: 'Downloadable transaction records for every Naira deposit, tip, and bank payout.',
      },
    ],
    sections: [
      {
        id: 'overview',
        tocLabel: 'Summary',
        heading: 'Our Commitment to Transparency',
        paragraphs: [
          'We share clear updates on how Kruz enforces Community Guidelines, protects user privacy, and maintains reliable creator payouts.',
        ],
      },
      {
        id: 'enforcement',
        tocLabel: 'Safety Operations',
        heading: 'How We Protect the Platform',
        paragraphs: [
          'Kruz combines automated spam and fraud filters with campus Squad moderators and dedicated Trust & Safety reviewers.',
        ],
        bullets: [
          'Strict separation between private messages, Message Requests, and public posts.',
          'Automated checks to block phishing links, fake giveaways, and suspicious payout activity.',
          'Human review for account appeals, impersonation reports, and payout verifications.',
        ],
      },
      {
        id: 'appeals',
        tocLabel: 'Appeals Process',
        heading: 'Appeals and Accountability',
        paragraphs: [
          'Whenever we take action on an account or post, we explain the reason clearly and provide a straightforward way to request a second review.',
        ],
      },
    ],
  },
  report: {
    id: 'report',
    defaultHub: 'safety-hub',
    title: 'Report an Issue',
    layout: 'two-column-toc',
    hasReportForm: true,
    sections: [
      {
        id: 'confidential',
        tocLabel: 'Confidentiality',
        heading: 'Confidential Reporting',
        paragraphs: [
          'If you see harassment, impersonation, abusive audio in a live Space, or a suspected wallet scam, let us know. Reports are strictly confidential and your name is never shared with the reported account.',
        ],
      },
      {
        id: 'in-app',
        tocLabel: 'Reporting in the App',
        heading: 'Fastest Option: Report Inside Kruz',
        paragraphs: [
          'Tap the menu icon on any post, Mask Mode thread, Reel, Space, or message in the app so our team automatically receives the relevant context.',
        ],
      },
      {
        id: 'web-report',
        tocLabel: 'Web Report Form',
        heading: 'Submit a Report Online',
        paragraphs: [
          'Use the form below to reach Kruz Trust & Safety directly from the web.',
        ],
      },
    ],
  },
  'us-privacy-notice': {
    id: 'us-privacy-notice',
    defaultHub: 'privacy-hub',
    title: 'Regional Privacy Notice',
    lastUpdated: 'Last updated on 29 December 2026',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'scope',
        tocLabel: 'Applicable Laws',
        heading: 'NDPA, GDPR, and Regional Privacy Rights',
        paragraphs: [
          'This notice supplements our Privacy Policy for users covered by the Nigeria Data Protection Act (NDPA), the EU and UK GDPR, and applicable US state privacy laws.',
        ],
      },
      {
        id: 'rights',
        tocLabel: 'Your Rights',
        heading: 'Summary of Your Data Rights',
        paragraphs: [
          'Wherever you use Kruz, we provide clear tools to manage your personal information:',
        ],
        bullets: [
          'Access and Export: Request a downloadable copy of your profile details, posts, and wallet receipts.',
          'Deletion: Permanently close your account and erase associated personal data.',
          'Correction: Update inaccurate account or profile information.',
          'No Sale of Personal Data: Kruz does not sell personal information to third parties.',
        ],
      },
      {
        id: 'exercise',
        tocLabel: 'How to Submit',
        heading: 'Exercising Your Rights',
        paragraphs: [
          'Update your preferences anytime in Settings inside Kruz or submit a formal request through the Your Rights Over Your Data page.',
        ],
      },
    ],
  },
  'privacy-tips': {
    id: 'privacy-tips',
    defaultHub: 'privacy-hub',
    title: 'Privacy & Security Tips',
    layout: 'two-column-toc',
    sections: [
      {
        id: 'account-security',
        tocLabel: 'Account Security',
        heading: 'Protect Your Account and Wallet',
        paragraphs: [
          'A few quick habits go a long way toward keeping your profile and funds safe:',
        ],
        bullets: [
          'Choose a Wallet PIN that is different from your phone passcode.',
          'Turn on Hide Balance before opening your wallet in crowded places.',
          'Review your signed-in devices periodically and sign out of old phones.',
          'Ignore unofficial links promising free Kruz Points or asking for your verification code.',
        ],
      },
      {
        id: 'dm-controls',
        tocLabel: 'Message Privacy',
        heading: 'Control Who Can Message You',
        paragraphs: [
          'Visit Settings → Privacy to keep messages from non-followers in Message Requests and hide sensitive message previews on your lock screen.',
        ],
      },
    ],
  },
  'data-rights': {
    id: 'data-rights',
    defaultHub: 'privacy-hub',
    title: 'Your Rights Over Your Data',
    layout: 'two-column-toc',
    hasDataRightsRequest: true,
    sections: [
      {
        id: 'control',
        tocLabel: 'Overview',
        heading: 'You Control Your Data',
        paragraphs: [
          'Kruz makes it simple to review, export, correct, or delete the personal information associated with your account.',
        ],
      },
      {
        id: 'rights-list',
        tocLabel: 'Available Requests',
        heading: 'What You Can Request',
        paragraphs: [
          'You can submit a request at no cost to:',
        ],
        bullets: [
          'Download a copy of your account profile, posts, and wallet receipts.',
          'Correct inaccurate profile or verification details.',
          'Delete your account and personal information permanently.',
          'Adjust optional personalization and notification settings.',
        ],
      },
      {
        id: 'request-portal',
        tocLabel: 'Submit Request',
        heading: 'Submit a Privacy Request',
        paragraphs: [
          'Select your request below and enter the email address linked to your Kruz account to begin verification.',
        ],
      },
    ],
  },
  'moderation-decisions': {
    id: 'moderation-decisions',
    defaultHub: 'privacy-hub',
    title: "Moderation's Decision-Making",
    layout: 'two-column-toc',
    sections: [
      {
        id: 'how-it-works',
        tocLabel: 'How It Works',
        heading: 'How Kruz Reviews Reported Content',
        paragraphs: [
          'Moderation on Kruz combines community Squad moderators, automated safety filters, and human Trust & Safety specialists.',
        ],
      },
      {
        id: 'automated-signals',
        tocLabel: 'Automated Filters',
        heading: 'Stopping Spam and Fraud Early',
        paragraphs: [
          'Automated checks help block bulk spam, impersonation attempts, and suspicious payment patterns before they affect everyday members.',
        ],
      },
      {
        id: 'human-review',
        tocLabel: 'Human Appeals',
        heading: 'Human Review and Appeals',
        paragraphs: [
          'Serious account actions and payout holds are reviewed by people. If you think a decision was made in error, you can appeal through Kruz Support.',
        ],
      },
    ],
  },
  'community-guidelines': {
    id: 'community-guidelines',
    defaultHub: 'standalone',
    bannerTitle: 'Community Guidelines',
    title: 'Community Guidelines',
    lastUpdated: 'Last updated on 29 December 2026',
    layout: 'single-column',
    sections: [
      {
        id: 'overview',
        tocLabel: 'Overview',
        heading: 'Overview',
        paragraphs: [
          'Kruz is built for real conversation across campuses, interest groups, live audio rooms, and creator communities. Keeping the platform welcoming depends on clear standards that apply equally to everyone.',
          'These guidelines cover every part of Kruz, including public posts, Squads, Mask Mode, Reels, live Spaces, direct messages, and the Post Market.',
        ],
      },
      {
        id: 'authenticity',
        tocLabel: 'Authenticity',
        heading: '1. Be Authentic and Respect Squad Rules',
        paragraphs: [
          'Mask Mode allows candid conversation inside participating Squads without displaying your username. It is never a shield for bullying, defamation, or sharing private personal details.',
        ],
        bullets: [
          'Do not impersonate students, creators, organizations, or Kruz staff.',
          'Do not run spam campaigns, coordinated manipulation, or deceptive giveaways.',
          'Follow the topic guidelines set by Squad moderators.',
        ],
      },
      {
        id: 'respect',
        tocLabel: 'Respect',
        heading: '2. No Harassment, Hate Speech, or Doxxing',
        paragraphs: [
          'Disagree openly with ideas, never by targeting people. Threats, slurs, sharing private photos without consent, or publishing someone’s private contact or financial information will result in immediate action.',
        ],
      },
      {
        id: 'economy',
        tocLabel: 'Wallet & Market',
        heading: '3. Honest Conduct in the Post Market and Wallet',
        paragraphs: [
          'The Post Market and Kruz Wallet exist to support genuine creators. Scams, phishing for Wallet PINs, fraudulent chargebacks, and deceptive fundraising are strictly prohibited.',
        ],
      },
      {
        id: 'live-safety',
        tocLabel: 'Live & Video Safety',
        heading: '4. Keep Reels, Spaces, and VibeMatch Safe',
        paragraphs: [
          'Do not share graphic violence, self-harm encouragement, non-consensual recordings, or illegal content in Reels, live audio Spaces, or VibeMatch sessions.',
        ],
      },
      {
        id: 'enforcement',
        tocLabel: 'Enforcement',
        heading: '5. How We Enforce These Guidelines',
        paragraphs: [
          'Depending on severity, violations may lead to content removal, temporary restrictions on Mask Mode or Spaces, or permanent account removal. Anyone affected may request a human review through Support.',
        ],
      },
    ],
  },
};

export interface NewsroomArticle {
  id: string;
  date: string;
  category: 'Economy' | 'Product' | 'Safety' | 'Engineering';
  title: string;
  summary: string;
  image: string;
  relatedBlogId?: string;
}

export const NEWSROOM_ARTICLES: NewsroomArticle[] = [
  {
    id: 'post-market-lean4',
    date: 'December 2026',
    category: 'Economy',
    title: 'Kruz Launches Post Market and Direct Naira Wallet Payouts for Creators',
    summary:
      'Creators can now receive tips, Squad subscriptions, and direct post backing with instant Paystack bank withdrawals and downloadable receipts.',
    image: YUBO_ASSETS.heroFriendsGroup,
    relatedBlogId: 'inside-the-kruz-post-market',
  },
  {
    id: 'spaces-dynamic-island',
    date: 'November 2026',
    category: 'Product',
    title: 'Kruz Spaces Introduces Recorded Replays and Background Listening on iOS and Android',
    summary:
      'Host live audio rooms with co-host controls, listen smoothly while multitasking, and share recorded sessions with your Squad afterward.',
    image: YUBO_ASSETS.friendsMealPortrait,
    relatedBlogId: 'kruz-spaces-vibematch-dynamic-island',
  },
  {
    id: 'dm-privacy-hardening',
    date: 'October 2026',
    category: 'Safety',
    title: 'Expanded Message Requests and Privacy Controls Roll Out Across All Campuses',
    summary:
      'New DM filtering and lock-screen notification privacy help students stay in control across every saved account.',
    image: YUBO_ASSETS.blogObsession,
    relatedBlogId: 'mask-mode-and-dm-privacy',
  },
  {
    id: 'low-ram-architecture',
    date: 'September 2026',
    category: 'Engineering',
    title: 'How Kruz Delivers Smooth Native Performance on Everyday Smartphones',
    summary:
      'A look inside our native Android and iOS engineering effort to keep feeds, Reels, and audio fast on 2 GB RAM devices.',
    image: YUBO_ASSETS.avatarSquad,
    relatedBlogId: 'engineering-kruz-for-2gb-ram',
  },
];

export type CareerTeam =
  | 'All'
  | 'Mobile (Kotlin & Swift)'
  | 'Rust & Backend'
  | 'Product & Motion'
  | 'Trust & Safety';

export interface CareerOpening {
  id: string;
  title: string;
  team: Exclude<CareerTeam, 'All'>;
  location: string;
  type: string;
  summary: string;
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'staff-android-compose',
    title: 'Staff Android Engineer',
    team: 'Mobile (Kotlin & Swift)',
    location: 'Lagos / Remote',
    type: 'Full-time',
    summary: 'Lead native Jetpack Compose architecture, low-memory media performance, and reliable multi-account push handling.',
  },
  {
    id: 'senior-ios-swiftui',
    title: 'Senior iOS Engineer',
    team: 'Mobile (Kotlin & Swift)',
    location: 'Lagos / Remote',
    type: 'Full-time',
    summary: 'Own SwiftUI interfaces, live audio playback, Dynamic Island controls, and seamless parity across iPhone and iPad.',
  },
  {
    id: 'rust-lean-core',
    title: 'Core Systems Engineer (Rust)',
    team: 'Rust & Backend',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Maintain our shared Rust ranking and pricing core across mobile and web, focusing on correctness and performance.',
  },
  {
    id: 'backend-payments',
    title: 'Senior Backend Engineer, Payments',
    team: 'Rust & Backend',
    location: 'Lagos / Hybrid',
    type: 'Full-time',
    summary: 'Scale real-time messaging infrastructure, transaction ledgers, and Paystack Naira payout reliability.',
  },
  {
    id: 'motion-brand-designer',
    title: 'Senior Product Designer',
    team: 'Product & Motion',
    location: 'Lagos / Remote',
    type: 'Full-time',
    summary: 'Design intuitive mobile and web experiences across feeds, Spaces, Squads, and creator wallet flows.',
  },
  {
    id: 'trust-safety-lead',
    title: 'Trust & Safety Operations Lead',
    team: 'Trust & Safety',
    location: 'Lagos / Remote',
    type: 'Full-time',
    summary: 'Oversee campus community safety programs, moderation policy enforcement, and user appeal workflows.',
  },
];

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  articles: { title: string; answer: string }[];
}

export const HELP_CENTER_CATEGORIES: HelpCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started & Multiple Accounts',
    description: 'Set up your profile, pick your campus, and switch between saved accounts.',
    articles: [
      {
        title: 'How do I switch between multiple accounts on one phone?',
        answer:
          'You can stay signed into up to 10 accounts in Settings → Accounts. When a notification arrives for one of your saved accounts, tapping it switches you directly to that profile and opens the message or post.',
      },
      {
        title: 'Which campuses are available on Kruz?',
        answer:
          'Kruz supports dedicated campus feeds and Squads for UNILAG, UI, OAU, UNN, ABU, FUTA, Covenant, LASU, UNIBEN, Babcock, and a growing list of student communities.',
      },
    ],
  },
  {
    id: 'spaces-reels',
    title: 'Squads, Reels, Spaces & VibeMatch',
    description: 'Hosting live audio rooms, sharing Reels, and posting with Mask Mode.',
    articles: [
      {
        title: 'How do Kruz Spaces and Replays work?',
        answer:
          'Start a live audio room immediately or schedule one for your Squad. Hosts can invite co-hosts, approve speakers, and save recorded replays so members can listen later.',
      },
      {
        title: 'How does Mask Mode work in Squads?',
        answer:
          'Inside participating campus Squads, toggle Mask Mode before posting to share without showing your public username. All Community Guidelines still apply.',
      },
    ],
  },
  {
    id: 'wallet-market',
    title: 'Kruz Wallet & Post Market',
    description: 'Deposits, creator tips, bank withdrawals, and wallet privacy settings.',
    articles: [
      {
        title: 'What is the difference between the Naira Wallet and Kruz Points?',
        answer:
          'Your Naira Cash Wallet handles real deposits, peer-to-peer transfers, creator tips, Squad subscriptions, and bank withdrawals via Paystack with downloadable receipts. Kruz Points (KZ) are non-cash community points.',
      },
      {
        title: 'How do I hide my balance or set a Wallet PIN?',
        answer:
          'Tap the Eye icon in Wallet to hide your balance on screen anytime, and visit Settings → Security to set a personal PIN for transfers and withdrawals.',
      },
    ],
  },
  {
    id: 'privacy-safety',
    title: 'Privacy, Messaging & Reporting',
    description: 'Message Requests, blocking, and confidential safety reports.',
    articles: [
      {
        title: 'How do I filter messages from people I do not follow?',
        answer:
          'Open Settings → Privacy → DM Privacy to route messages from unfamiliar accounts into Message Requests before they reach your main inbox.',
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  category: 'General' | 'Economy' | 'Safety' | 'Engineering';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-kruz',
    category: 'General',
    question: 'What is Kruz?',
    answer:
      'Kruz is a social app for Android, iOS, and the web that brings together posts, campus Squads, short video Reels, live audio Spaces, private messaging, and direct creator support.',
  },
  {
    id: 'is-kruz-free',
    category: 'General',
    question: 'Is Kruz free to use?',
    answer:
      'Yes. Joining Kruz, posting, joining Squads, watching Reels, hosting live audio Spaces, and messaging friends are all free across Android, iOS, and app.kruzsocial.xyz.',
  },
  {
    id: 'post-market-faq',
    category: 'Economy',
    question: 'How do the Post Market and Kruz Wallet work?',
    answer:
      'Your Kruz Wallet lets you deposit Naira, tip creators, join paid Squads, and withdraw to your bank account through Paystack with downloadable receipts. Non-cash Kruz Points (KZ) power community rewards and Post Market activity.',
  },
  {
    id: 'dm-privacy-faq',
    category: 'Safety',
    question: 'How do Message Requests and Mask Mode protect users?',
    answer:
      'Message Requests keep unfamiliar senders out of your primary inbox until you approve them. Mask Mode lets you post anonymously inside participating Squads while remaining reportable and moderated under our Community Guidelines.',
  },
  {
    id: 'low-ram-faq',
    category: 'Engineering',
    question: 'Does Kruz work smoothly on older or budget smartphones?',
    answer:
      'Yes. Because Kruz is built natively for Android and iOS with strict memory optimization, it stays fast and dependable even on phones with 2 GB of RAM.',
  },
  {
    id: 'ten-accounts-faq',
    category: 'General',
    question: 'Can I stay logged into multiple accounts at once?',
    answer:
      'Yes. You can save up to 10 accounts on one device and switch between them effortlessly, including directly from incoming notifications.',
  },
  {
    id: 'medals-faq',
    category: 'Engineering',
    question: 'What are Kruz Achievement Medals?',
    answer:
      'Achievement Medals are collectible 3D profile badges earned through community milestones, campus activity, and creator streaks across Android, iOS, and Web.',
  },
];

export type PageRenderKind =
  | 'document'
  | 'about-us'
  | 'newsroom'
  | 'careers'
  | 'contact-us'
  | 'support-hub';

export interface ResolvedPageMeta {
  pageId: string;
  kind: PageRenderKind;
  hubId: HubId | null;
}

export function resolvePageRouteMeta(pageId: string, preferredHub?: HubId): ResolvedPageMeta {
  if (pageId === 'about-us') return { pageId, kind: 'about-us', hubId: null };
  if (pageId === 'newsroom') return { pageId, kind: 'newsroom', hubId: null };
  if (pageId === 'careers') return { pageId, kind: 'careers', hubId: null };
  if (pageId === 'contact-us') return { pageId, kind: 'contact-us', hubId: null };
  if (pageId === 'help-center' || pageId === 'faq') {
    return { pageId, kind: 'support-hub', hubId: 'support' };
  }

  const doc = DOCUMENT_PAGES[pageId];
  if (doc) {
    if (doc.defaultHub === 'standalone') {
      return { pageId, kind: 'document', hubId: null };
    }
    if (
      preferredHub &&
      HUB_CONFIGS[preferredHub]?.tabs.some((tab) => tab.id === pageId)
    ) {
      return { pageId, kind: 'document', hubId: preferredHub };
    }
    return { pageId, kind: 'document', hubId: doc.defaultHub };
  }

  return { pageId: 'about-us', kind: 'about-us', hubId: null };
}

export function filterCareersByTeam(
  openings: CareerOpening[],
  team: CareerTeam
): CareerOpening[] {
  if (team === 'All') return openings;
  return openings.filter((role) => role.team === team);
}

export function filterFaqItems(items: FaqItem[], query: string): FaqItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  );
}

export function filterHelpCategories(
  categories: HelpCategory[],
  query: string
): HelpCategory[] {
  const q = query.trim().toLowerCase();
  if (!q) return categories;
  return categories
    .map((cat) => ({
      ...cat,
      articles: cat.articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.answer.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q)
      ),
    }))
    .filter((cat) => cat.articles.length > 0);
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): { valid: boolean; error?: string } {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Please enter your name.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (input.message.trim().length < 10) {
    return { valid: false, error: 'Please share a bit more detail (at least 10 characters).' };
  }
  return { valid: true };
}

export function validateSafetyReportForm(input: {
  targetUsername: string;
  category: string;
  details: string;
}): { valid: boolean; error?: string } {
  if (input.targetUsername.trim().length < 2) {
    return { valid: false, error: 'Please provide the username, Squad, or Space name to report.' };
  }
  if (!input.category.trim()) {
    return { valid: false, error: 'Please select a report category.' };
  }
  if (input.details.trim().length < 10) {
    return { valid: false, error: 'Please describe what happened (at least 10 characters).' };
  }
  return { valid: true };
}

export function getAllSidebarTargetIds(): string[] {
  return SIDEBAR_NAV_GROUPS.flatMap((group) =>
    group.items
      .filter((item) => item.action === 'info' && item.targetId)
      .map((item) => item.targetId as string)
  );
}
