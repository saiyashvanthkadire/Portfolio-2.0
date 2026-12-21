export interface DocumentAsset {
  title: string;
  url: string;
  type: 'pdf' | 'image';
  issued?: string;
}

export interface CertificationItem {
  id: string;
  provider: string;
  detail?: string;
  documents?: DocumentAsset[];
}

export interface OfferLetterItem {
  id: string;
  organization: string;
  detail?: string;
  documents?: DocumentAsset[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  type: 'Internship' | 'Technical Training';
  location?: string;
  summary: string;
  documents?: DocumentAsset[];
}

export interface HackathonItem {
  id: string;
  event: string;
  organizer?: string;
  institution: string;
  projectPresented?: string;
  badgeLabel?: string;
  description: string;
  outcome: string;
  documents?: DocumentAsset[];
}

export const certifications: CertificationItem[] = [
  {
    id: 'nptel',
    provider: 'NPTEL',
    documents: [
      {
        title: 'Programming in Java (Elite • 86%)',
        url: '/certificates/nptel-programming-in-java.pdf',
        type: 'pdf',
        issued: 'Jul–Oct 2026',
      },
    ],
  },
  {
    id: 'google-cloud',
    provider: 'Google Cloud',
    documents: [
      {
        title: 'Google Cloud Computing Foundations Certificate',
        url: '/certificates/google-cloud-computing-foundations.jpg',
        type: 'image',
        issued: 'March 31, 2026',
      },
      {
        title: 'Google Cloud Cybersecurity Certificate',
        url: '/certificates/google-cloud-cybersecurity.png',
        type: 'image',
        issued: 'September 09, 2026',
      },
    ],
  },
  {
    id: 'futureskills-prime',
    provider: 'FutureSkills Prime',
    documents: [
      {
        title: 'Acquiring Data',
        url: '/certificates/futureskills-acquiring-data.pdf',
        type: 'pdf',
        issued: '09 Sep 2026',
      },
      {
        title: 'Data Processing and Visualisation',
        url: '/certificates/futureskills-data-processing-visualisation.pdf',
        type: 'pdf',
        issued: '07 Sep 2026',
      },
      {
        title: 'Exploratory Data Analysis',
        url: '/certificates/futureskills-exploratory-data-analysis.pdf',
        type: 'pdf',
        issued: '07 Sep 2026',
      },
    ],
  },
  {
    id: 'mongodb',
    provider: 'MongoDB',
    documents: [
      {
        title: 'CRUD Operations in MongoDB',
        url: '/certificates/mongodb-crud-operations.pdf',
        type: 'pdf',
        issued: 'Sep 17, 2026',
      },
      {
        title: 'MongoDB Schema Design Patterns and Anti-patterns',
        url: '/certificates/mongodb-schema-design-patterns.pdf',
        type: 'pdf',
        issued: 'Sep 16, 2026',
      },
      {
        title: 'From Relational Model (SQL) to MongoDBs Document Model',
        url: '/certificates/mongodb-relational-to-document-model.pdf',
        type: 'pdf',
        issued: 'Sep 12, 2026',
      },
      {
        title: 'MongoDB Indexing Design Fundamentals',
        url: '/certificates/mongodb-indexing-design-fundamentals.pdf',
        type: 'pdf',
        issued: 'Sep 17, 2026',
      },
      {
        title: 'Building AI-Powered Search with MongoDB Vector Search',
        url: '/certificates/mongodb-vector-search-fundamentals.pdf',
        type: 'pdf',
        issued: 'Sep 17, 2026',
      },
      {
        title: 'Building RAG Apps Using MongoDB',
        url: '/certificates/mongodb-rag-apps.pdf',
        type: 'pdf',
        issued: 'Sep 17, 2026',
      },
    ],
  },
  {
    id: 'eduskills',
    provider: 'EduSkills',
    documents: [
      {
        title: 'AI In Process Intelligence Virtual Internship (Grade O)',
        url: '/certificates/eduskills-ai-process-intelligence-certificate.pdf',
        type: 'pdf',
        issued: 'June – August 2026',
      },
    ],
  },
  {
    id: 'outskills',
    provider: 'Outskills',
    documents: [
      {
        title: 'Generative AI Mastermind',
        url: '/certificates/outskill-generative-ai-mastermind.pdf',
        type: 'pdf',
      },
    ],
  },
  {
    id: 'ibm',
    provider: 'IBM',
    documents: [
      {
        title: 'Generative AI in Action',
        url: '/certificates/ibm-generative-ai-in-action.pdf',
        type: 'pdf',
        issued: 'Feb 16, 2026',
      },
      {
        title: 'Web Development Fundamentals',
        url: '/certificates/ibm-web-development-fundamentals.pdf',
        type: 'pdf',
        issued: 'Feb 16, 2026',
      },
      {
        title: 'Getting Started with Artificial Intelligence',
        url: '/certificates/ibm-getting-started-with-ai.pdf',
        type: 'pdf',
        issued: 'Feb 09, 2026',
      },
    ],
  },
  {
    id: 'codechef',
    provider: 'CodeChef',
    documents: [
      {
        title: 'Practice Java',
        url: '/certificates/codechef-practice-java.pdf',
        type: 'pdf',
        issued: '22nd July 2026',
      },
      {
        title: 'Practice Python',
        url: '/certificates/codechef-practice-python.pdf',
        type: 'pdf',
        issued: '22nd July 2026',
      },
      {
        title: 'Learn Java',
        url: '/certificates/codechef-learn-java.pdf',
        type: 'pdf',
        issued: '27th July 2026',
      },
      {
        title: 'SQL Practice Queries',
        url: '/certificates/codechef-sql-practice-queries.pdf',
        type: 'pdf',
        issued: '20th July 2026',
      },
      {
        title: 'Java Problem Solving',
        url: '/certificates/codechef-java-problem-solving.pdf',
        type: 'pdf',
        issued: '27th July 2026',
      },
    ],
  },
  {
    id: 'gradstreet',
    provider: 'Gradstreet',
    documents: [
      {
        title: 'Java Essentials: Logic Building & Programming Fundamentals',
        url: '/certificates/gradstreet-java-essentials.pdf',
        type: 'pdf',
      },
      {
        title: 'Python Programming Foundations & Problem-Solving',
        url: '/certificates/gradstreet-python-foundations.pdf',
        type: 'pdf',
      },
    ],
  },
  {
    id: 'scaler',
    provider: 'Scaler',
    documents: [
      {
        title: 'Designing Scalable RAG Pipelines Masterclass',
        url: '/certificates/scaler-rag-pipelines.jpg',
        type: 'image',
        issued: '11th August 2026',
      },
    ],
  },
  {
    id: 'anthropic',
    provider: 'Anthropic',
    documents: [
      {
        title: 'Claude 101 – Certificate of Completion',
        url: '/certificates/anthropic-claude-101.jpg',
        type: 'image',
      },
    ],
  },
  {
    id: 'hackerrank-python',
    provider: 'HackerRank – Python',
    documents: [
      {
        title: 'Python (Basic) – Certificate of Accomplishment',
        url: '/certificates/hackerrank-python-basic.pdf',
        type: 'pdf',
        issued: '22 Sep, 2026',
      },
    ],
  },
  {
    id: 'be10x',
    provider: 'be10X',
    documents: [
      {
        title: 'AI Tools and ChatGPT Workshop',
        url: '/certificates/be10x-ai-tools-workshop.jpg',
        type: 'image',
        issued: 'July 5th, 2026',
      },
    ],
  },
  {
    id: 'mybharat',
    provider: 'MYBharat',
    detail: 'VBYLD 2027 Quiz',
    documents: [
      {
        title: 'Viksit Bharat Young Leaders Dialogue (VBYLD) 2027 – Online Quiz',
        url: '/certificates/mybharat-vbyld-2027.jpg',
        type: 'image',
        issued: '18 September 2026',
      },
    ],
  },
];

export const offerLetters: OfferLetterItem[] = [
  {
    id: 'decodelabs-offer',
    organization: 'DecodeLabs',
    detail: 'Internship Offer Letter',
    documents: [
      {
        title: 'Offer of Internship – Artificial Intelligence (AI) Intern',
        url: '/certificates/decodelabs-internship-offer-letter.pdf',
        type: 'pdf',
        issued: '22 September 2026',
      },
    ],
  },
  {
    id: 'eduskills-offer',
    organization: 'EduSkills',
    detail: '3 Virtual Internship Offer Letters',
    documents: [
      {
        title: 'Celonis AI In Process Intelligence',
        url: '/certificates/eduskills-internship-offer-letter.pdf',
        type: 'pdf',
        issued: 'June 2026 – August 2026',
      },
      {
        title: 'Google AI-ML',
        url: '/certificates/eduskills-google-aiml-offer-letter.pdf',
        type: 'pdf',
        issued: 'August 2026 – October 2026',
      },
      {
        title: 'Google Android Developer',
        url: '/certificates/eduskills-android-developer-offer-letter.pdf',
        type: 'pdf',
        issued: 'November 2026 – January 2027',
      },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'eduskills-virtual-internship',
    title: 'EduSkills – Virtual Internship',
    organization: 'EduSkills',
    type: 'Internship',
    summary: 'Completed a virtual internship program with EduSkills.',
    documents: [
      {
        title: 'AI In Process Intelligence Virtual Internship (Grade O)',
        url: '/certificates/eduskills-ai-process-intelligence-certificate.pdf',
        type: 'pdf',
        issued: 'June – August 2026',
      },
    ],
  },
  {
    id: 'decodelabs',
    title: 'DecodeLabs – Virtual Internship',
    organization: 'DecodeLabs',
    type: 'Internship',
    summary:
      'Completed the DecodeLabs Virtual Internship Program in Artificial Intelligence (AI) (September 22 – October 22, 2026).',
    documents: [
      {
        title: 'Certificate of Completion – Artificial Intelligence (AI)',
        url: '/certificates/decodelabs-internship-certificate.pdf',
        type: 'pdf',
        issued: 'October 23, 2026',
      },
    ],
  },
  {
    id: 'trailbliz',
    title: 'Trailbliz – Technical Training',
    organization: 'Trailbliz',
    type: 'Technical Training',
    location: 'Malla Reddy University',
    summary:
      'Completed technical training conducted by Trailbliz at Malla Reddy University.',
    documents: [
      {
        title: 'Trailbliz – Top Performer Certificate',
        url: '/certificates/trailbliz-top-performer.jpg',
        type: 'image',
      },
    ],
  },
];

export const hackathons: HackathonItem[] = [
  {
    id: 'hackindia-spark-11',
    event: 'HackIndia 2026 (Spark 11)',
    organizer: 'C# Corner • Hosted at CBIT',
    institution: 'Represented Malla Reddy University',
    projectPresented: 'MediTwin AI',
    description:
      "Participated in HackIndia 2026 (India's Biggest Web3 & AI Hackathon) at CBIT on 7th–8th Aug 2026 representing Malla Reddy University and presented MediTwin AI, an AI-powered healthcare concept.",
    outcome: 'Participation certificate received',
    documents: [
      {
        title: 'HackIndia 2026 – Certificate of Participation',
        url: '/certificates/hackindia-2026.jpg',
        type: 'image',
        issued: '7th & 8th Aug 2026',
      },
    ],
  },
  {
    id: 'masquerade-26',
    event: "Masquerade '26 – Turing Test",
    organizer: 'Organized by Alan Turing Club',
    institution: 'Malla Reddy University',
    projectPresented: 'Yonvix.ai',
    description:
      "Participated in Masquerade '26 – Turing Test organized by Alan Turing Club, Department of AIML, Malla Reddy University, and presented Yonvix.ai.",
    outcome: 'Participation certificate received',
    documents: [
      {
        title: 'Masquerade Hackathon – Certificate of Participation',
        url: '/certificates/masquerade-26.jpg',
        type: 'image',
        issued: '01 Aug 2026',
      },
    ],
  },
  {
    id: 'yantra-yugam-2026',
    event: 'Yantra Yugam 1.0',
    organizer: 'HackWithIndia & Devnovate',
    institution: 'Dept. of ECE, IoT & CS, Malla Reddy University',
    badgeLabel: '24-Hour National Hackathon',
    description:
      'Participated in Yantra Yugam 1.0, a 24-hour National Level Hackathon held on 24th & 25th March 2026 at Malla Reddy University.',
    outcome: 'Participation certificate received',
    documents: [
      {
        title: 'Yantra Yugam 1.0 – Certificate of Participation',
        url: '/certificates/yantra-yugam-2026.pdf',
        type: 'pdf',
        issued: '24th & 25th March 2026',
      },
    ],
  },
  {
    id: 'code-a-thon-2026',
    event: 'CODE-A-THON',
    organizer: 'Forge Alumnus',
    institution: 'Malla Reddy University, Hyderabad',
    badgeLabel: 'Coding Competition',
    description:
      'Participated in CODE-A-THON organized by Forge Alumnus on February 5th, 2026 at Malla Reddy University, Hyderabad.',
    outcome: 'Participation certificate received',
    documents: [
      {
        title: 'CODE-A-THON – Certificate of Participation',
        url: '/certificates/code-a-thon-2026.pdf',
        type: 'pdf',
        issued: 'Feb 05, 2026',
      },
    ],
  },
  {
    id: 'startup-odyssey-2025',
    event: 'Startup Odyssey 2025',
    organizer: "MoE's Innovation Cell, IIC & iE Club",
    institution: 'Malla Reddy University',
    badgeLabel: 'Innovation & Entrepreneurship',
    description:
      'Participated in Startup Odyssey 2025 held on October 13th, 2025, an iE Club initiative powered by Unifesto at Malla Reddy University.',
    outcome: 'Certificate of Appreciation',
    documents: [
      {
        title: 'Startup Odyssey 2025 – Certificate of Appreciation',
        url: '/certificates/startup-odyssey-2025.pdf',
        type: 'pdf',
        issued: 'October 13th, 2025',
      },
    ],
  },
  {
    id: 'cloudou-coursathon-2026',
    event: 'CloudOU AI COURSATHON 2026',
    organizer: 'CloudOU.AI',
    institution: 'AI Solutions Track',
    badgeLabel: 'AI Coursathon',
    description:
      'Participated in CloudOU AI COURSATHON 2026 on August 1st, 2026, developing AI-powered solutions with creativity, teamwork, and problem-solving.',
    outcome: 'Participation certificate received',
    documents: [
      {
        title: 'CloudOU AI COURSATHON 2026 – Certificate of Participation',
        url: '/certificates/cloudou-coursathon-2026.jpg',
        type: 'image',
        issued: '01/08/2026',
      },
    ],
  },
];
