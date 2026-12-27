import { Project, SkillCategory, ExperienceItem, EducationItem } from '../types/portfolio';

export const RESUME_PDF_PATH = '/assets/resume/Gautam_Vaja_Resume.pdf';
export const RESUME_DOWNLOAD_NAME = 'Gautam_Vaja_Resume.pdf';

export const PERSONAL_INFO = {
  name: 'Gautam Vaja',
  firstName: 'Gautam',
  brandName: 'GAUTAM',
  titles: [
    'Flutter Developer',
    'Android & Cross-Platform Mobile Apps',
    'Mobile Application Engineer',
  ],
  headline: 'Building Responsive, High-Performance Mobile Experiences from Concept to Deployment.',
  summary:
    'Flutter Developer and BCA graduate with 4 months of internship experience at Derived Web Technologies, building cross-platform mobile features with Flutter, Dart, REST APIs, Firebase and SQLite. Contributed to a live GPS tracking app (PilonMagic) with English/French support and built 4 personal apps covering AI (Gemini API), real-time Firebase data and offline-first design. Solid foundation in OOP, data structures and clean code; currently pursuing MCA and seeking a Flutter Developer role.',
  location: 'Ahmedabad, Gujarat',
  phone: '+91 8320000411',
  status: 'Open to full-time roles & high-impact projects',
  email: 'gautamvaja403@gmail.com',
  github: 'https://github.com/Gautam-Vaja',
  githubUser: 'Gautam-Vaja',
  portfolioRepo: 'https://github.com/Gautam-Vaja/PortfolioApp',
  linkedin: 'https://linkedin.com/in/gautam-vaja',
  linkedinUser: 'gautam-vaja',
  experienceLevel: 'Internship Experience | Derived Web Technologies',
  educationSummary: 'MCA (GTU) | BCA (8.33 CGPA, BKNMU)',
  philosophy: 'Clean architecture, modular UI components, robust offline-first persistence, and seamless API performance.',
};

export interface HeroMetric {
  value: string;
  suffix?: string;
  label: string;
  accentColor: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '6',
    suffix: '+',
    label: 'Cross-platform Flutter & mobile apps built end-to-end',
    accentColor: '#ea4e2c',
  },
  {
    value: '1',
    label: 'Live production GPS tracking app shipped (PilonMagic)',
    accentColor: '#0284c7',
  },
  {
    value: '8.33',
    label: 'BCA CGPA (First Class with Distinction, BKNMU)',
    accentColor: '#7c3aed',
  },
  {
    value: '4',
    suffix: ' mo',
    label: 'Flutter internship at Derived Web Technologies',
    accentColor: '#059669',
  },
  {
    value: '2',
    label: 'Languages localized in production (English & French)',
    accentColor: '#d97706',
  },
];

export interface HighlightItem {
  eyebrow: string;
  title: string;
  subtitle: string;
  washClass: string;
  iconBg: string;
  iconColor: string;
}

export const HIGHLIGHTS_DATA: HighlightItem[] = [
  {
    eyebrow: 'Academic Excellence',
    title: '8.33 / 10 BCA CGPA',
    subtitle: 'Graduated First Class with Distinction (BKNMU, 2023–2026) & pursuing MCA at GTU.',
    washClass: 'wash-coral',
    iconBg: 'rgba(234, 78, 44, 0.14)',
    iconColor: '#ea4e2c',
  },
  {
    eyebrow: 'Production Delivery',
    title: 'PilonMagic GPS App',
    subtitle: 'Shipped REST APIs, QR/VIN lookup, PDF ownership exports & EN/FR i18n at Derived Web.',
    washClass: 'wash-amber',
    iconBg: 'rgba(217, 119, 6, 0.14)',
    iconColor: '#d97706',
  },
  {
    eyebrow: 'Generative AI + Offline',
    title: 'Gemini AI + SQLite Chat',
    subtitle: 'Built streaming Gemini conversational workflows backed by zero-latency SQLite caching.',
    washClass: 'wash-violet',
    iconBg: 'rgba(124, 58, 237, 0.14)',
    iconColor: '#7c3aed',
  },
  {
    eyebrow: 'Cross-Platform QA',
    title: 'Android & iOS Simulator',
    subtitle: 'Tested Flutter layouts and Cupertino UI parity via Xcode iOS Simulator & Android Studio.',
    washClass: 'wash-blue',
    iconBg: 'rgba(2, 132, 199, 0.14)',
    iconColor: '#0284c7',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'pilonmagic',
    title: 'PilonMagic (GPS Tracking App)',
    subtitle: 'GPS & Asset Management System',
    category: 'mobile',
    badge: 'Live Production Project',
    accentColor: '#FF7A1A',
    description:
      'Live GPS asset tracking mobile application featuring QR/VIN lookup, GetX state management, REST API integration, ownership PDF exports, and English/French localization.',
    longDescription:
      'Engineered during internship at Derived Web Technologies. Built asset search, QR/VIN lookup, and profile management by integrating REST APIs with Flutter, Dart, and GetX state management. Implemented ownership report PDF exports and English/French localization for production deployment, resolving complex Android bugs through GitLab version control.',
    technologies: ['Flutter', 'Dart', 'GetX', 'REST APIs', 'PDF Export', 'i18n Localization', 'GitLab'],
    features: [
      'Real-time GPS coordinate tracking and dynamic asset mapping',
      'High-speed QR code and VIN lookup for immediate asset inspection',
      'Clean state management using GetX architecture',
      'Automated ownership report generation and PDF export',
      'Full bilingual localization (English / French)',
      'GitLab collaborative version control and sprint deliverables',
    ],
    githubUrl: '',
    demoUrl: '#demo-pilonmagic',
    visualType: 'pilonmagic',
    frameType: 'phone',
  },
  {
    id: 'ai-assistant',
    title: 'Chat App (AI Assistant)',
    subtitle: 'Gemini-Powered Conversational App',
    category: 'ai-backend',
    badge: 'Flutter + Gemini AI',
    accentColor: '#9B8CFF',
    description:
      'Intelligent cross-platform AI chat assistant integrated with Google Gemini API for real-time generative responses with SQLite offline persistence and GoRouter.',
    longDescription:
      'Engineered an intelligent cross-platform AI chat assistant integrated with Google Gemini API for real-time generative responses. Built an offline-first persistence engine with SQLite, dynamic dark/light theme switching, and smooth navigation via GoRouter. Optimized for low-latency streaming and formatted Markdown dialogue output.',
    technologies: ['Flutter', 'Dart', 'Google Gemini API', 'SQLite', 'GoRouter', 'State Management'],
    features: [
      'Real-time generative conversational streaming via Google Gemini API',
      'Offline-first message history caching with local SQLite database',
      'Declarative routing and deep navigation powered by GoRouter',
      'Dynamic dark and light theme switching with responsive chat bubbles',
      'Clean asynchronous streaming architecture with instant local recall',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/Chat_App',
    demoUrl: '#demo-ai-assistant',
    visualType: 'ai-assistant',
    frameType: 'phone',
    screenshots: [
      {
        label: 'Home',
        src: '/assets/screenshots/chat_app/HomeScreen.png',
        caption: 'Gemini mascot welcome & quick-start prompt bar',
      },
      {
        label: 'AI Chat',
        src: '/assets/screenshots/chat_app/ChatScreen.png',
        caption: 'Streaming Gemini dialogue persisted locally in SQLite',
      },
      {
        label: 'History',
        src: '/assets/screenshots/chat_app/HistoryScreen.png',
        caption: 'Searchable SQLite chat session archive',
      },
      {
        label: 'Settings',
        src: '/assets/screenshots/chat_app/ProfileScreen.png',
        caption: 'Chat metrics, theme toggle & Gemini Flash config',
      },
    ],
  },
  {
    id: 'docuvault',
    title: 'DocuVault (Document Management App)',
    subtitle: 'Document Scanner & Offline Vault',
    category: 'mobile',
    badge: 'Flutter + SQLite Vault',
    accentColor: '#4F46E5',
    description:
      'Document capture, editing, and storage app featuring camera scanning, gallery upload, crop/rotate/grayscale enhancement, favorites, and SQLite vault indexing.',
    longDescription:
      'Built a cross-platform Flutter document management and scanner app backed by SQLite and Provider state management. Supports camera capture, gallery upload, filter enhancement, search across stored files, starred favorites, vault storage telemetry, and privacy preferences.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Provider', 'GoRouter', 'Document Scanner'],
    features: [
      'Camera document capture, crop, rotate & grayscale enhancement pipeline',
      'Local SQLite relational database with live vault size metrics',
      'Instant filtering by file type (All, Images, Favorites) & keyword search',
      'Biometric lock preference & configurable 300 DPI scan quality settings',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/Document_Management_App',
    demoUrl: '#demo-docuvault',
    visualType: 'docuvault',
    frameType: 'phone',
    screenshots: [
      {
        label: 'Home',
        src: '/assets/screenshots/docuvault/HomeScreen.png',
        caption: 'Scan Document, Upload File & Recent Documents dashboard',
      },
      {
        label: 'Documents',
        src: '/assets/screenshots/docuvault/DocumentScreen.png',
        caption: 'Filterable SQLite document library & vault storage bar',
      },
      {
        label: 'Favorites',
        src: '/assets/screenshots/docuvault/FavoriteScreen.png',
        caption: 'Starred documents with instant search filter',
      },
      {
        label: 'Settings',
        src: '/assets/screenshots/docuvault/SettingScreen.png',
        caption: 'Biometric lock, encryption & scan DPI controls',
      },
    ],
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    subtitle: 'Real-Time Meteorological Monitor',
    category: 'mobile',
    badge: 'Flutter + Open-Meteo',
    accentColor: '#38BDF8',
    description:
      'Real-time weather monitoring app with GPS positioning, interactive map coordinates, detailed atmospheric metrics, and 7-day extended forecasts.',
    longDescription:
      'Developed a real-time weather monitoring application utilizing GPS positioning and interactive map coordinates. Parsed detailed REST API payloads to display temperature, air quality, humidity, wind velocity, UV index, and 7-day extended forecasts with dynamic visual condition states.',
    technologies: ['Flutter', 'Dart', 'OpenWeather API', 'Geolocation', 'REST API', 'JSON Serialization'],
    features: [
      'Accurate real-time meteorological metrics & AQI tracking via REST APIs',
      'Interactive map location selector with OpenStreetMap & geolocation',
      '7-day extended forecast with condition art & precipitation chances',
      'Comprehensive atmospheric cards: UV index, humidity, wind speed & pressure',
      'Adaptive dark/light theme & unit preferences',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/Weather_App',
    demoUrl: '#demo-weather',
    visualType: 'weather',
    frameType: 'phone',
    screenshots: [
      {
        label: 'Today',
        src: '/assets/screenshots/weather_app/HomeScreen.png',
        caption: 'Glassmorphic current temperature & atmospheric metric grid',
      },
      {
        label: '7-Day',
        src: '/assets/screenshots/weather_app/CalendarScreen.png',
        caption: 'Extended 7-day condition & high/low forecast view',
      },
      {
        label: 'Settings',
        src: '/assets/screenshots/weather_app/ProfileScreen.png',
        caption: 'Dynamic backgrounds, theme & meteorological units',
      },
    ],
  },
  {
    id: 'mini-social',
    title: 'Mini Social Media Application',
    subtitle: 'Full-Featured Community Platform',
    category: 'mobile',
    badge: 'Flutter + Firebase',
    accentColor: '#F472B6',
    description:
      'Full-featured mobile social platform with Firebase Authentication, real-time Firestore feed syncing, Cloud Storage media uploads, likes, and comments.',
    longDescription:
      'Constructed a full-featured social platform featuring authentication, real-time feed synchronization, user profile management, image uploads, dynamic follower systems, likes, and comment threads built with Flutter and Firebase Cloud architecture.',
    technologies: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Cloud Storage', 'Image Uploads'],
    features: [
      'Secure user registration, login, and profile editing via Firebase Auth',
      'Real-time community feed subscriptions with Cloud Firestore',
      'High-resolution image uploads hosted on Firebase Cloud Storage',
      'Interactive follower ecosystem, live post likes, and nested comment threads',
      'Cross-platform responsive design with Material 3 adaptive themes',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/Mini_Social_Media_Application',
    demoUrl: '#demo-social',
    visualType: 'mini-social',
    frameType: 'phone',
    screenshots: [
      {
        label: 'Feed',
        src: '/assets/screenshots/mini_social/HomeScreen.png',
        caption: 'Social post feed with likes, tags & bookmarking',
      },
      {
        label: 'Explore',
        src: '/assets/screenshots/mini_social/SearchScreen.png',
        caption: 'Account search & community media discovery grid',
      },
      {
        label: 'Messages',
        src: '/assets/screenshots/mini_social/ChatScreen.png',
        caption: 'Direct chat inbox with active presence status',
      },
      {
        label: 'Log In',
        src: '/assets/screenshots/mini_social/LoginScreen.png',
        caption: 'Firebase Authentication email/password sign-in flow',
      },
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker App',
    subtitle: 'Personal Finance & Budget Analytics',
    category: 'mobile',
    badge: 'Flutter + SQLite Charts',
    accentColor: '#059669',
    description:
      'Personal finance tracker allowing users to log, categorize, and filter transactions with fl_chart analytics graphs and savings goal trackers.',
    longDescription:
      'Created a personal finance tracker allowing users to log, categorize, and filter transactions. Integrated financial analytics widgets and fl_chart graphs alongside savings milestone trackers and local SQLite persistence.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'fl_chart', 'Data Filtering', 'GoRouter'],
    features: [
      'Fast expense and income entry with custom category icons',
      'Interactive 3-month comparison bar & spending trend charts via fl_chart',
      'Savings goals tracker with deadline countdown & funded progress bars',
      'Searchable transaction history filtered by All, Income, or Outcome',
      'Local offline SQLite persistence ensuring zero data loss',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/Expenses_Tracker_App',
    demoUrl: '#demo-expense',
    visualType: 'expense',
    frameType: 'phone',
    screenshots: [
      {
        label: 'Overview',
        src: '/assets/screenshots/expenses_tracker/HomeScreen.png',
        caption: 'Balance summary card & recent transaction feed',
      },
      {
        label: 'Analytics',
        src: '/assets/screenshots/expenses_tracker/AnalyticsScreen.png',
        caption: '3-month income vs expense charts built with fl_chart',
      },
      {
        label: 'Goals',
        src: '/assets/screenshots/expenses_tracker/GoalsScreen.png',
        caption: 'Savings target cards & progress sliders',
      },
      {
        label: 'History',
        src: '/assets/screenshots/expenses_tracker/TransactionHistoryScreen.png',
        caption: 'Filterable transaction audit ledger',
      },
    ],
  },
  {
    id: 'smart-queue',
    title: 'Smart Queue Management System',
    subtitle: 'Real-Time Token Booking & Admin Console',
    category: 'mobile',
    badge: 'Flutter + Socket.io',
    accentColor: '#2563EB',
    description:
      'Cross-platform digital token booking and live queue monitoring app with QR code check-in, Socket.io real-time updates, and Admin analytics dashboard.',
    longDescription:
      'Built an end-to-end digital queue and token management platform in Flutter & GetX paired with a Node.js Socket.io backend. Supports hospital/bank/government directory lookup, live QR check-in tokens, push notifications, and an interactive fl_chart Admin analytics console.',
    technologies: ['Flutter', 'Dart', 'GetX', 'Dio', 'Socket.io', 'QR Scanner', 'fl_chart'],
    features: [
      'Real-time queue position ring & estimated wait countdown alerts',
      'Reception check-in QR code generation & scanner verification',
      'Category filtering across hospitals, banks, clinics & offices',
      'Role-based Admin dashboard with hourly booking curve analytics',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/smart_queue_management_system',
    demoUrl: '#demo-smart-queue',
    visualType: 'smart-queue',
    frameType: 'phone',
    screenshots: [
      {
        label: 'Nearby',
        src: '/assets/screenshots/smart_queue/UserHomeScreen.png',
        caption: 'Active token banner & nearby service wait times',
      },
      {
        label: 'QR Token',
        src: '/assets/screenshots/smart_queue/MyTokenScreen.png',
        caption: 'Live queue token progress ring & reception QR code',
      },
      {
        label: 'Admin',
        src: '/assets/screenshots/smart_queue/AdminDashboardScreen.png',
        caption: 'Admin metrics grid & hourly booking trend chart',
      },
    ],
  },
  {
    id: 'litequerytool',
    title: 'LiteQueryTool',
    subtitle: 'Java Swing & JDBC SQL Desktop Client',
    category: 'desktop',
    badge: 'Java + JDBC',
    accentColor: '#0284C7',
    description:
      'Lightweight Java Swing and JDBC desktop utility for authenticated database access, multi-row SQL query execution, and structured JTable inspection.',
    longDescription:
      'Developed a lightweight Java Swing and JDBC desktop database client providing user login, password recovery, sequential multi-line SQL query inputs, and instant JTable result inspection for relational databases.',
    technologies: ['Java', 'Swing', 'JDBC', 'MySQL', 'SQL', 'OOP'],
    features: [
      'Authenticated Login, Sign-In & Forgot Password workflows',
      'Dynamic multi-line SQL input runner executing against JDBC',
      'Live ResultSet metadata parsing into scrollable JTable grids',
      'Clean split Input / Output Swing desktop interface',
    ],
    githubUrl: 'https://github.com/Gautam-Vaja/LiteQueryTool',
    demoUrl: '#demo-litequery',
    visualType: 'litequerytool',
    frameType: 'desktop',
    screenshots: [
      {
        label: 'SQL Studio',
        src: '/assets/screenshots/litequerytool/HomeScreen.png',
        caption: 'Split SQL query input panel & JDBC JTable output viewer',
      },
      {
        label: 'Login',
        src: '/assets/screenshots/litequerytool/LoginScreen.png',
        caption: 'Swing database authentication frame',
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    skills: [
      { name: 'Flutter', level: 'Core', highlight: true, description: 'Cross-platform mobile apps with responsive layouts & custom widgets' },
      { name: 'Dart', level: 'Core', highlight: true, description: 'Strong typing, async streams, and clean OOP architecture' },
      { name: 'GetX', level: 'Core', highlight: true, description: 'Reactive state management, dependency injection, and route handling' },
      { name: 'Riverpod', level: 'Core', highlight: true, description: 'Compile-safe reactive state management and dependency providers' },
      { name: 'Custom Widgets', level: 'Core', description: 'Reusable modular Flutter UI components across diverse screen sizes' },
      { name: 'Material Design', level: 'Core', description: 'Production-ready component design and mobile theme systems' },
      { name: 'Responsive Layouts', level: 'Core', description: 'Pixel-perfect mobile adaptation across phone and tablet aspect ratios' },
    ],
  },
  {
    id: 'ios',
    title: 'iOS Development',
    skills: [
      { name: 'Swift', level: 'Fundamentals', highlight: true, description: 'Core syntax, optionals, closures, and iOS runtime basics' },
      { name: 'Xcode', level: 'Proficient', highlight: true, description: 'iOS Simulator builds, provisioning profiles, and debugging' },
      { name: 'iOS Simulator', level: 'Core', description: 'Running, profiling, and testing Flutter applications on iOS devices' },
      { name: 'SwiftUI', level: 'Familiar', description: 'Modern declarative user interface programming for Apple platforms' },
      { name: 'UIKit', level: 'Familiar', description: 'Imperative iOS UI foundation and Cupertino widget bridge adapters' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Dart', level: 'Core', highlight: true, description: 'Primary language for Flutter applications and reactive streams' },
      { name: 'Java', level: 'Core', highlight: true, description: 'Object-oriented programming, data structures, and Android foundation' },
      { name: 'Python', level: 'Proficient', description: 'Scripting, backend logic, data processing, and AI integrations' },
      { name: 'C / C++', level: 'Proficient', description: 'Low-level memory principles, pointer semantics, and algorithmic logic' },
      { name: 'JavaScript', level: 'Proficient', description: 'Web logic, asynchronous operations, and JSON payload handling' },
      { name: 'Swift', level: 'Fundamentals', description: 'Apple platform development and native bridging' },
    ],
  },
  {
    id: 'apis',
    title: 'APIs & Networking',
    skills: [
      { name: 'REST APIs', level: 'Core', highlight: true, description: 'Client integration, endpoints, HTTP methods, and token authentication' },
      { name: 'Dio', level: 'Core', highlight: true, description: 'Advanced HTTP networking, interceptors, request retry, and error logging' },
      { name: 'HTTP Client', level: 'Core', description: 'Native Dart asynchronous network transport and stream routing' },
      { name: 'JSON Serialization', level: 'Core', description: 'Type-safe model mapping, code generation, and payload parsing' },
      { name: 'Postman', level: 'Core', description: 'API contract testing, endpoint debugging, and mock response validation' },
    ],
  },
  {
    id: 'backend',
    title: 'Databases & Backend',
    skills: [
      { name: 'SQLite / sqflite', level: 'Core', highlight: true, description: 'Local offline-first relational persistence, schema design, and query optimization' },
      { name: 'Firebase Firestore', level: 'Core', highlight: true, description: 'Real-time document store, live stream subscriptions, and security rules' },
      { name: 'Firebase Auth', level: 'Core', description: 'User authentication, email/password workflows, and session state' },
      { name: 'Firebase Storage', level: 'Core', description: 'Cloud asset and media hosting for profile pictures and post uploads' },
      { name: 'MySQL', level: 'Proficient', description: 'Relational database queries, foreign keys, indexing, and joins' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    skills: [
      { name: 'Git & GitHub', level: 'Core', highlight: true, description: 'Feature-branch workflows, collaborative PR reviews, and versioning' },
      { name: 'GitLab', level: 'Core', highlight: true, description: 'Enterprise repository workflows, sprint tasks, and bug tracking' },
      { name: 'Android Studio', level: 'Core', description: 'Android emulator management, profiling, and APK generation' },
      { name: 'Xcode', level: 'Proficient', description: 'iOS target configuration, simulator deployment, and build archive testing' },
      { name: 'VS Code', level: 'Core', description: 'Primary IDE with custom Dart, Flutter, and Tailwind tool extensions' },
      { name: 'Flutter DevTools', level: 'Core', description: 'Performance profiling, widget tree inspection, and memory leak diagnosis' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS Concepts',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', level: 'Core', highlight: true, description: 'Encapsulation, inheritance, polymorphism, and abstraction principles' },
      { name: 'Data Structures & Algorithms', level: 'Core', highlight: true, description: 'Lists, trees, hash maps, sorting, and computational complexity' },
      { name: 'DBMS', level: 'Core', description: 'Relational database architecture, normalization, ACID properties, and transactions' },
      { name: 'Operating Systems', level: 'Core', description: 'Processes, concurrency, threads, file systems, and memory hierarchy' },
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: 'Derived Web Technologies Pvt. Ltd.',
    role: 'Flutter Developer Intern',
    duration: 'Jun 2026 – Oct 2026 (4-Month Internship)',
    location: 'Ahmedabad, Gujarat',
    type: 'Internship',
    description:
      'Engineered cross-platform mobile features with Flutter, Dart, RESTful APIs, Firebase Firestore, and SQLite alongside pull-request workflows and Flutter DevTools profiling.',
    technologies: ['Flutter', 'Dart', 'GetX', 'REST APIs', 'Dio', 'HTTP', 'SQLite', 'Firebase Firestore', 'Git', 'GitHub', 'GitLab', 'Flutter DevTools'],
    achievements: [
      'Built reusable, responsive Flutter UI components that adapt to different screen sizes and resolutions.',
      'Integrated REST APIs using Dio and HTTP with JSON serialization, handling loading and error states for smoother screens.',
      'Added offline support with local caching and persistence using SQLite and Firebase Firestore.',
      'Worked in feature branches with Git/GitHub, took part in pull request reviews, fixed bugs and profiled performance with Flutter DevTools.',
    ],
    projectTitle: 'Live Project – PilonMagic (GPS Tracking App)',
    projectPeriod: 'Sep 2026 – Oct 2026',
    projectAchievements: [
      'Built asset search, QR/VIN lookup and profile features for a live GPS tracking app with Flutter, Dart, GetX and REST APIs.',
      'Implemented ownership report PDF export and bilingual (English/French) localization for the live app.',
      'Delivered Android bug fixes and updates, collaborating with the team through GitLab.',
    ],
  },
];

export const RESUME_DATA = {
  fullName: 'GAUTAM VAJA',
  headline: 'Flutter Developer | Android & Cross-Platform Mobile Apps',
  phone: '+91 8320000411',
  email: 'gautamvaja403@gmail.com',
  linkedinLabel: 'linkedin.com/in/gautam-vaja',
  linkedinUrl: 'https://linkedin.com/in/gautam-vaja',
  githubLabel: 'github.com/Gautam-Vaja',
  githubUrl: 'https://github.com/Gautam-Vaja',
  summary:
    'Flutter Developer and BCA graduate with 4 months of internship experience at Derived Web Technologies, building cross-platform mobile features with Flutter, Dart, REST APIs, Firebase and SQLite. Contributed to a live GPS tracking app (PilonMagic) with English/French support and built 4 personal apps covering AI (Gemini API), real-time Firebase data and offline-first design. Solid foundation in OOP, data structures and clean code; currently pursuing MCA and seeking a Flutter Developer role.',
  skillsRows: [
    {
      label: 'Mobile Development',
      value: 'Flutter, Dart, State Management (GetX, Riverpod), Responsive UI, Custom Widgets, Material Design',
    },
    {
      label: 'iOS Exposure',
      value: 'Swift (fundamentals), Xcode, iOS Simulator testing of Flutter apps',
    },
    {
      label: 'Programming Languages',
      value: 'Dart, Java, Python, C, C++, JavaScript',
    },
    {
      label: 'APIs & Networking',
      value: 'REST APIs, Dio, HTTP Client, JSON Serialization, Postman API Testing',
    },
    {
      label: 'Databases & Backend',
      value: 'SQLite, sqflite, Firebase (Firestore, Authentication, Cloud Storage), MySQL',
    },
    {
      label: 'Developer Tools',
      value: 'Git, GitHub, GitLab, Android Studio, Xcode, VS Code, Flutter DevTools',
    },
    {
      label: 'Core CS Concepts',
      value: 'Object-Oriented Programming (OOP), Data Structures & Algorithms, DBMS, Operating Systems',
    },
  ],
  keyProjects: [
    {
      name: 'Chat App (AI Assistant)',
      stack: 'Flutter, Google Gemini API, SQLite, GoRouter',
      githubUrl: 'https://github.com/Gautam-Vaja/Chat_App',
      bullets: [
        'Built a cross-platform AI chat assistant with real-time generative responses using the Google Gemini API.',
        'Added offline-first chat history with SQLite, dark/light theme switching and GoRouter navigation.',
      ],
    },
    {
      name: 'Weather App',
      stack: 'Flutter, Dart, OpenWeather API, Geolocation',
      githubUrl: 'https://github.com/Gautam-Vaja/Weather_App',
      bullets: [
        'Built a real-time weather app using GPS location and map coordinates, parsing REST API data into a clean UI.',
        'Shows temperature, air quality, humidity, wind, UV index and a 7-day forecast.',
      ],
    },
    {
      name: 'Mini Social Media Application',
      stack: 'Flutter, Firebase Auth, Firestore, Cloud Storage',
      githubUrl: 'https://github.com/Gautam-Vaja/Mini_Social_Media_Application',
      bullets: [
        'Built a social platform with authentication, real-time feed sync, profiles, image uploads and follow system.',
        'Implemented likes and comment threads backed by Firestore and Cloud Storage.',
      ],
    },
    {
      name: 'Expense Tracker App',
      stack: 'Flutter, Dart, Local Storage, UI Charts',
      githubUrl: 'https://github.com/Gautam-Vaja/Expenses_Tracker_App',
      bullets: [
        'Built a finance tracker to log, categorize and filter transactions with local storage.',
        'Added chart-based analytics so users can visualize spending habits and budgets.',
      ],
    },
  ],
  education: [
    {
      title: 'MCA (Pursuing)',
      detail: 'Narandas Jethalal Sonecha Management & Technical Institute, GTU',
      period: '2026 – Present',
    },
    {
      title: 'BCA',
      detail: 'Shri K.M. & Smt. K.K. Savjani BBA/BCA College, BKNMU (CGPA: 8.33/10)',
      period: '2023 – 2026',
    },
  ],
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Narandas Jethalal Sonecha Management & Technical Institute, GTU',
    period: '2026 – Present',
    status: 'Currently Pursuing',
    description: 'Advanced graduate coursework in software engineering, cloud computing, advanced algorithms, and enterprise systems.',
    keyAreas: ['Advanced Data Structures', 'Cloud Architectures', 'Enterprise Software Design', 'Mobile Engineering'],
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Shri K.M. & Smt. K.K. Savjani BBA/BCA College, BKNMU',
    period: '2023 – 2026',
    status: 'Graduated',
    grade: 'CGPA: 8.33 / 10',
    description: 'Core computer science degree with academic excellence in software paradigms, database management, and mobile engineering.',
    keyAreas: ['Object-Oriented Programming (Java/C++)', 'Data Structures & Algorithms', 'DBMS & SQL', 'Mobile & Web Development'],
  },
  {
    degree: 'Higher Secondary Certificate (12th, GSEB)',
    institution: 'Sunrise School, Veraval',
    period: '2023',
    status: 'Completed',
    grade: '75%',
    description: 'Higher secondary education with concentration in Science and Mathematics.',
  },
  {
    degree: 'Secondary School Certificate (10th, GSEB)',
    institution: 'Sunrise School, Veraval',
    period: '2021',
    status: 'Completed',
    grade: '82%',
    description: 'Secondary school education with high academic achievement across mathematics and sciences.',
  },
];
