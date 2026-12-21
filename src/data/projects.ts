export type ProjectCategory =
  | 'All'
  | 'Full Stack'
  | 'Web Development'
  | 'AI / Machine Learning'
  | 'In Progress';

export type ProjectStatus = 'Completed' | 'In Progress';

export interface ProjectTechLayer {
  layer: string;
  path?: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  description: string;
  highlights?: string[];
  technologies: string[];
  techStackLayers?: ProjectTechLayer[];
  categories: Exclude<ProjectCategory, 'All'>[];
  githubUrl: string | null;
  liveUrl: string | null;
  screenshotUrl: string | null;
  accentLabel: string;
}

export const projectFilters: ProjectCategory[] = [
  'All',
  'Full Stack',
  'Web Development',
  'AI / Machine Learning',
  'In Progress',
];

export const projects: ProjectItem[] = [
  {
    id: 'nutriguide',
    title: 'NutriGuide',
    status: 'Completed',
    description:
      'A nutrition-focused web application that helps users track calories, explore vegetarian and non-vegetarian recipes, and receive reminders through a simple and user-friendly interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'MySQL'],
    categories: ['Full Stack', 'Web Development'],
    githubUrl: 'https://github.com/saiyashvanthkadire/Nutriguide',
    liveUrl: null,
    screenshotUrl: '/images/projects/nutriguide.jpg',
    accentLabel: 'Health & Nutrition Web App',
  },
  {
    id: 'nexora-career-os',
    title: 'Nexora Career OS',
    status: 'Completed',
    description:
      'Nexora is an AI-powered career growth platform designed to help students and job seekers improve their resume, interview readiness, coding skills, productivity, and internship preparation in one workspace.',
    technologies: [
      'React + TypeScript',
      'Vite',
      'Express',
      'Firebase',
      'Google GenAI',
      'OpenRouter',
      'Tailwind CSS',
    ],
    categories: ['Full Stack', 'Web Development', 'AI / Machine Learning'],
    githubUrl: 'https://github.com/saiyashvanthkadire/nexora',
    liveUrl: 'https://nexora-carrer-os.netlify.app/',
    screenshotUrl: '/images/projects/nexora-career-os.jpg',
    accentLabel: 'AI Career Operating System',
  },
  {
    id: 'streak-spark',
    title: 'Streak Spark',
    status: 'Completed',
    description:
      'Streak Spark is a personal wellness and productivity web application built with Flask. It includes AI-powered features for analyzing images for health insights and providing food recommendations based on your mood, weather, and health goals.',
    technologies: [
      'Python',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
      'Google Firestore',
      'OpenAI API (GPT-4o)',
      'Firebase Auth',
    ],
    categories: ['Full Stack', 'Web Development', 'AI / Machine Learning'],
    githubUrl: 'https://github.com/saiyashvanthkadire/Sparks/tree/main/sparkss',
    liveUrl: 'https://sparks-eta.vercel.app/',
    screenshotUrl: '/images/projects/streak-spark.jpg',
    accentLabel: 'AI Wellness & Productivity App',
  },
  {
    id: 'velvet-horizon',
    title: 'Velvet Horizon',
    status: 'Completed',
    description:
      'Interactive website and learning hub for Velvet Horizon, featuring Julian Vance. Blends a rich fan experience—including tour schedules, merchandise shopping, and interactive discography—with an educational masterclass platform.',
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Firebase'],
    categories: ['Full Stack', 'Web Development'],
    githubUrl: 'https://github.com/saiyashvanthkadire/Velvet-Horizon',
    liveUrl: 'https://velvethorizon.netlify.app/',
    screenshotUrl: '/images/projects/velvet-horizon.jpg',
    accentLabel: 'Music Band & Masterclass Platform',
  },
  {
    id: 'book-lms',
    title: 'Book LMS',
    status: 'Completed',
    description:
      'A full-stack Library Management System built with React 18, Node.js, Express.js, and MongoDB Atlas, featuring secure JWT authentication, book catalog browsing, and deployed across Netlify and Render.',
    technologies: [
      'React 18',
      'Vite',
      'React Router v6',
      'Axios',
      'Lucide React',
      'Node.js',
      'Express.js',
      'Mongoose',
      'MongoDB Atlas',
      'JWT',
      'bcryptjs',
      'Netlify',
      'Render',
    ],
    categories: ['Full Stack', 'Web Development'],
    githubUrl: 'https://github.com/saiyashvanthkadire/book-library',
    liveUrl: 'https://booklmss.netlify.app/login',
    screenshotUrl: '/images/projects/book-lms.jpg',
    accentLabel: 'Library Management System',
  },
  {
    id: 'godsi-ai',
    title: 'GodsI AI',
    status: 'In Progress',
    description:
      'GodsI AI is a warm, local-first daily companion for college students — built around Amma, a caring mother-style AI presence that helps students wake up on time, reach class, track attendance, manage study routines, cut down distractions, and keep up with college deadlines.',
    highlights: [
      'Amma AI companion for wake-ups, routines & deadlines',
      'Local-first PWA with Haversine geofencing & attendance math',
      'Android host, Manifest V3 extension & Flutter prototype',
      'Express AI API & Cloud Functions v2 powered by @google/genai',
    ],
    technologies: [
      'React 18',
      'TypeScript 5.7',
      'Vite 6',
      'Dexie 4',
      'Express 4',
      'Firebase Functions v2',
      '@google/genai',
      'Kotlin 2.0.21',
      'Manifest V3',
      'Flutter',
      'Vitest 2',
    ],
    techStackLayers: [
      {
        layer: 'Web / PWA Frontend',
        path: 'apps/web',
        items: [
          'React 18',
          'TypeScript 5.7',
          'Vite 6',
          'vite-plugin-pwa (Workbox)',
          'React Router 6',
          'Zustand 5',
          'Dexie 4 (IndexedDB)',
          'i18next / react-i18next',
          'Leaflet 1.9',
          'Recharts 2',
          'Lucide Icons',
          'Firebase JS SDK 11',
        ],
      },
      {
        layer: 'Shared Logic Engine',
        path: 'packages/engine',
        items: [
          'TypeScript 5.7 (ESM)',
          'pure deterministic state machine',
          'Haversine geofencing',
          'attendance recovery math',
          'localized fallback copy',
        ],
      },
      {
        layer: 'Express AI API',
        path: 'apps/api',
        items: [
          'Node.js 20+',
          'Express 4',
          '@google/genai',
          'firebase-admin 13',
          'helmet',
          'cors',
          'express-rate-limit',
          'dotenv',
        ],
      },
      {
        layer: 'Serverless Backend',
        path: 'functions',
        items: [
          'Firebase Cloud Functions v2 (Node 20, asia-south1)',
          'firebase-admin 13',
          '@google/genai',
          'Firestore',
          'Cloud Messaging (FCM)',
          'Cloud Scheduler',
          'App Check',
        ],
      },
      {
        layer: 'Android Host',
        path: 'android',
        items: [
          'Kotlin 2.0.21',
          'Android Gradle Plugin 8.7.3',
          'Gradle 8.9',
          'Android SDK 35 (minSdk 23, targetSdk 35)',
          'Java 17 (core library desugaring)',
          'androidx.webkit (WebViewAssetLoader)',
          'androidx.work (WorkManager)',
          'UsageStatsManager',
          'SpeechRecognizer',
          'TextToSpeech',
        ],
      },
      {
        layer: 'Browser Extension',
        path: 'apps/extension',
        items: [
          'Chrome / Edge Manifest V3',
          'Service Worker',
          'Content Script',
          'chrome.storage.sync',
          'chrome.alarms',
          'custom build script (build.mjs)',
        ],
      },
      {
        layer: 'Flutter Prototype',
        path: 'lib',
        items: [
          'Flutter (Dart >=3.3.0 <4.0.0)',
          'Material 3 semantic tokens & responsive UI gallery',
        ],
      },
      {
        layer: 'Testing & Tooling',
        items: [
          'Vitest 2',
          'React Testing Library',
          '@testing-library/jest-dom',
          'jsdom',
          'TypeScript tsc',
          '@rollup/wasm-node',
          'flutter_lints',
        ],
      },
    ],
    categories: ['AI / Machine Learning', 'In Progress'],
    githubUrl: 'https://github.com/saiyashvanthkadire/gods-ai',
    liveUrl: 'https://gods-ai.vercel.app/',
    screenshotUrl: '/images/projects/godsi-ai.jpg',
    accentLabel: 'Local-First AI Student Companion • In Progress',
  },
];
