export interface EducationInfo {
  degree: string;
  institution: string;
  location: string;
  branch: string;
  duration: string;
  currentYear: string;
  cgpa: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const personalInfo = {
  name: 'Sai Yashvanth Kadire',
  initials: 'SYK',
  title: 'Aspiring Full Stack Developer | Generative AI',
  tagline:
    'Learning by building—combining AI engineering and modern web development to solve real-world problems.',
  footerNote:
    'Designing intelligent, user-first systems across Generative AI, Agentic workflows, and full-stack software.',
  location: 'Hyderabad, India',
  email: 'saiyashvanthkadire@gmail.com',
  github: 'https://github.com/saiyashvanthkadire',
  linkedin: 'https://www.linkedin.com/in/sai-yashvanth-kadire-3b6354379/',
  typingRoles: [
    'Aspiring Full Stack Developer',
    'AI & Machine Learning Student',
    'Generative AI & Agentic AI',
    'Python & React Builder',
  ],
  heroIntro:
    'B.Tech AIML student at Malla Reddy University crafting practical full-stack web applications, Generative AI solutions, and intelligent software.',
  aboutParagraphs: [
    "Hi, I'm Sai Yashvanth Kadire, an aspiring AI/ML Engineer and Full-Stack Developer from Hyderabad, India.",
    "I'm currently pursuing my B.Tech in Artificial Intelligence and Machine Learning at Malla Reddy University. I'm passionate about building intelligent applications, exploring emerging technologies, and transforming creative ideas into real-world solutions.",
    'I enjoy working with modern web technologies and AI tools to develop applications that are smart, scalable, and user-friendly. My technical interests include Artificial Intelligence, Machine Learning, Generative AI, Full-Stack Development, and AI-powered automation.',
    'I believe in learning by building. From developing AI-powered applications to experimenting with innovative project ideas, I continuously challenge myself to improve my technical and problem-solving skills.',
    'My goal is to become a skilled AI Engineer, contribute to impactful technology, build meaningful products, and create solutions that make everyday life easier.',
  ],
  beyondCoding:
    "I'm passionate about innovation, entrepreneurship, hackathons, continuous learning, and exploring new possibilities in technology.",
  motto: 'Dream big, build consistently, and turn ideas into reality.',
  interests: [
    'Full Stack Development',
    'Software Engineering',
    'Artificial Intelligence',
    'Gen AI',
    'Agentic AI',
    'Cloud Computing',
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Malla Reddy University, Hyderabad',
    location: 'Hyderabad, Telangana, India',
    branch: 'Artificial Intelligence and Machine Learning (AIML)',
    duration: '2025–2029',
    currentYear: '2nd Year',
    cgpa: '9.33',
  } satisfies EducationInfo,
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/saiyashvanthkadire',
      handle: '@saiyashvanthkadire',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sai-yashvanth-kadire-3b6354379/',
      handle: 'in/sai-yashvanth-kadire-3b6354379',
    },
    {
      label: 'Email',
      href: 'mailto:saiyashvanthkadire@gmail.com',
      handle: 'saiyashvanthkadire@gmail.com',
    },
  ] satisfies SocialLink[],
  // Replace with an actual PDF path (e.g. '/Sai_Yashvanth_Kadire_Resume.pdf') when available
  resumeUrl: '/resume.pdf' as string | null,
};
