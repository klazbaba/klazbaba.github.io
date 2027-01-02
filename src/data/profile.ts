// First professional role: LidStack, March 2018. Counted at build time.
const careerStart = new Date(2018, 2, 1);
const now = new Date();
export const yearsShipping =
  now.getFullYear() - careerStart.getFullYear() - (now.getMonth() < careerStart.getMonth() ? 1 : 0);

export const profile = {
  name: 'Abdul-Azeez Giwa',
  role: 'Senior Software Engineer',
  focus: 'Product engineering',
  location: 'Ilorin, Nigeria',
  email: 'giwaklaz@gmail.com',
  github: 'https://github.com/klazbaba',
  intro: [
    'I am a software engineer based in Ilorin, Nigeria.',
    `I have spent ${yearsShipping}+ years shipping production software, for companies in various industries around the world.`,
    'I started out building mobile apps. Today I work end to end, across every platform a product runs on, and I usually own a feature everywhere it appears rather than on one surface.',
    'I also own the release and hotfix process, and the tooling that keeps team conventions consistent.',
    'Outside work, I build side projects, like a quiz platform for a Yoruba Quran tafseer series.',
  ],
};

export const stats = [
  { value: `${yearsShipping}+`, label: 'years shipping production software' },
  { value: '7', label: 'apps live on the App Store and Play Store' },
  { value: '67.3%', label: 'fewer Android crashes at Swept' },
  { value: '5', label: 'countries worked across' },
];

export const currentRole = {
  company: 'RemotePass',
  title: 'Senior Software Engineer',
  period: '2023 to present',
  blurb: 'Global Employer-of-Record platform handling contracts, payroll and card issuance across 150+ countries.',
  highlights: [
    'Build and maintain money-movement features across web and mobile: expense cards, contracts, withdrawals, bills and transactions, down to the backend services behind them.',
    'Built onboarding and compliance flows, including KYB business verification and contract-free worker onboarding.',
    'Drive release and hotfix engineering, and wrote the team\u2019s release runbooks.',
    'Wrote much of the agent-readable documentation that keeps the team\u2019s conventions consistent, for engineers and AI agents alike.',
    'Added runtime security checks to the mobile app: install-source verification, and root, jailbreak and emulator detection.',
  ],
};

export const earlierRoles = [
  { company: 'CyberMe Studio', place: 'Riyadh', period: '2022 to 2023', note: 'Led the mobile team on MoneyLoop and took it to release on iOS and Android.' },
  { company: 'Swept', place: 'Halifax', period: '2021 to 2022', note: 'Cut Android crashes by 67.3%, from 2,895 to 845 a week.' },
  { company: 'SeamlessHR', place: 'Lagos', period: '2020 to 2021', note: 'Led the mobile team and merged separate native iOS and Android apps into one React Native codebase shipped to iOS, Android and web.' },
  { company: 'Klik.chat', place: 'Mardan', period: '2019 to 2020', note: 'Built a cross-platform chat app with maps, audio and video calls, and made it 50%+ faster.' },
  { company: 'NervSparks', place: 'Lagos', period: '2019', note: 'Built the Alpha Morgan savings app and cut its Android size by over 70%.' },
  { company: 'Sprinble', place: 'Lagos', period: '2018', note: 'Built VIVA, an Android app for managing hypertension.' },
  { company: 'LidStack Technologies', place: 'Akure', period: '2018', note: 'Built YipCart, a cross-platform app for small businesses.' },
];

export const projects = [
  {
    name: 'Tafseer Quiz Platform',
    url: 'https://beyondquranrecitation.net',
    note: 'Timed juz quizzes and certificates for learners following a Yoruba Quran tafseer series on YouTube.',
    stack: ['React', 'Express', 'Prisma', 'PostgreSQL'],
  },
  {
    name: 'webOS Server Wake',
    note: 'An LG TV app with a background service that keeps a free-tier server awake while another app holds the foreground.',
    stack: ['webOS', 'JavaScript'],
  },
  {
    name: 'react-native-form-component',
    url: 'https://www.npmjs.com/package/react-native-form-component',
    note: 'Open-source form and validation library for React Native. Published in 2020 and still used, at roughly 500 downloads a month.',
    stack: ['React Native', 'TypeScript'],
  },
];

export const apps = [
  { name: 'RemotePass', url: 'https://apps.apple.com/us/app/remotepass/id6443436284' },
  { name: 'Money Loop', url: 'https://apps.apple.com/us/app/money-loop/id1613145954' },
  { name: 'Swept Mobile', url: 'https://apps.apple.com/ng/app/swept-mobile/id1049960164' },
  { name: 'SeamlessHR', url: 'https://apps.apple.com/ng/app/seamless-hrms/id1549679995' },
  { name: 'Alpha Morgan', url: 'https://play.google.com/store/apps/details?id=com.alpha_morgan' },
  { name: 'Ask the Gynaecologist', url: 'https://play.google.com/store/apps/details?id=com.askthegynaecologist' },
  { name: 'BizAid', url: 'https://play.google.com/store/apps/details?id=com.dbn.bizaid' },
];
