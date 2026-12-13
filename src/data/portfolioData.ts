export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'email';
  label: string;
  href: string;
  external: boolean;
}

export interface AboutDetail {
  label: string;
  value: string;
}

export interface SkillGroup {
  id: 'backend' | 'databases' | 'frontend' | 'cloud' | 'fundamentals' | 'tools';
  title: string;
  badge?: string;
  items: string[];
  secondaryLabel?: string;
  secondaryItems?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyMonogram: string;
  role: string;
  period: string;
  location: string;
  projectTitle: string;
  projectSummary: string;
  bullets: string[];
  techStack: string[];
}

export interface ProjectScreen {
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  domainLabel: string;
  summary: string;
  contribution: string;
  features: string[];
  techStack: string[];
  screens: ProjectScreen[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface AchievementStat {
  id: 'leetcode' | 'codechef' | 'codevita';
  platform: string;
  badge: string;
  metricValue: string;
  metricLabel: string;
  description: string;
  profileUrl?: string;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
  coursework: string[];
}

export const RESUME_URL = '/Himanshu_Gupta_Resume.pdf';
export const RESUME_FILENAME = 'Himanshu_Gupta_Resume.pdf';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Himanshu Gupta',
  initials: 'HG',
  brandTitle: 'Himanshu.dev',
  role: '.NET Full Stack Developer',
  heroDescription:
    'I architect reliable backend systems, RESTful APIs, and SQL Server databases using C# and ASP.NET Core—paired with modern React and TypeScript web applications.',
  location: 'Noida, Uttar Pradesh, India',
  email: 'himanshugupta0669@gmail.com',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/himanshugupta672',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/himanshu-gupta-a3a00042a/',
    external: true,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: 'https://leetcode.com/u/himanshugupta672/',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:himanshugupta0669@gmail.com',
    external: false,
  },
];

export const ABOUT_DATA = {
  eyebrow: '01 // ABOUT ME',
  title: 'Backend-first engineering, built for production reliability.',
  paragraphs: [
    "I'm a .NET Full Stack Developer based in Noida, India, with 2+ years of professional experience building and maintaining production web applications at Intellisoft Technologies after earning my B.Tech in Computer Science and Engineering (2021–2025).",
    'My core strength lies on the server side—designing clean business logic, ASP.NET Core MVC and Web API services, Entity Framework Core data models, and performance-tuned Microsoft SQL Server stored procedures. From engineering Windows Service background schedulers to integrating external APIs and RDLC reporting, I focus on systems that stay fast and dependable under real operational load.',
    'On the frontend, I pair backend services with responsive React and TypeScript interfaces featuring JWT authentication, role-based access control, and Redis caching. Outside work, I sharpen my algorithmic problem solving through competitive programming on LeetCode and CodeChef.',
  ],
  details: [
    { label: 'Role', value: 'Junior Software Developer' },
    { label: 'Tenure', value: 'Dec 2024 – Present' },
    { label: 'Degree', value: 'B.Tech CSE · 80.1%' },
    { label: 'Location', value: 'Noida, Uttar Pradesh' },
  ] satisfies AboutDetail[],
};

export const SKILLS_DATA = {
  eyebrow: '02 // TECHNICAL SKILLS',
  title: 'Core Stack & Engineering Tools',
  subtitle:
    'Technologies I work with across backend services, databases, cloud deployment, and full-stack web delivery.',
  groups: [
    {
      id: 'backend',
      title: 'Backend Development',
      badge: 'Primary Strength',
      items: [
        'C#',
        'ASP.NET Core',
        'ASP.NET Core Web API',
        'ASP.NET Core MVC',
        'Entity Framework Core',
        'LINQ',
        'RESTful APIs',
        'Dependency Injection',
        'Redis',
        'JWT Authentication',
        'Role-Based Authorization',
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      items: [
        'Microsoft SQL Server',
        'Stored Procedures',
        'Views',
        'Query Optimization',
        'MySQL',
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      items: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      id: 'cloud',
      title: 'Cloud & Deployment',
      items: ['Microsoft Azure', 'Azure App Services', 'IIS', 'Windows Services'],
    },
    {
      id: 'fundamentals',
      title: 'CS Fundamentals & Languages',
      items: [
        'OOP',
        'Data Structures & Algorithms',
        'DBMS',
        'SOLID Principles',
        'Java',
        'SQL',
      ],
    },
    {
      id: 'tools',
      title: 'Development & AI Tools',
      items: [
        'Visual Studio',
        'SQL Server Management Studio',
        'Git',
        'GitHub',
        'Bitbucket',
        'Jira',
        'Postman',
        'Swagger',
      ],
      secondaryLabel: 'AI-Assisted Development',
      secondaryItems: ['Claude AI', 'GitHub Copilot', 'Google Antigravity'],
    },
  ] satisfies SkillGroup[],
};

export const EXPERIENCE_DATA = {
  eyebrow: '03 // PROFESSIONAL EXPERIENCE',
  title: 'Work Experience',
  subtitle:
    'Building production .NET backend services, database optimizations, and enterprise integrations.',
  items: [
    {
      id: 'intellisoft',
      company: 'Intellisoft Technologies',
      companyMonogram: 'IT',
      role: 'Junior Software Developer',
      period: 'Dec 2024 – Present',
      location: 'Noida, Uttar Pradesh, India',
      projectTitle: 'Sonora – Construction Management Platform',
      projectSummary:
        'Enterprise web platform powering construction workflows, scheduled background synchronization, reporting, and external API integrations.',
      bullets: [
        'Develop and maintain business applications using C#, ASP.NET Core MVC, ASP.NET Core Web API, and Microsoft SQL Server.',
        'Implement backend features, RESTful APIs, business logic, and database operations to support application workflows and client requirements.',
        'Engineered an automated background scheduler for daily timesheet and project entries, improving operational workflow efficiency by 50%.',
        'Optimized SQL queries and stored procedures, reducing page load time by 45% and resolving database performance bottlenecks.',
        'Enhanced RDLC reports and built Windows Service-based background synchronization workflows integrating external APIs for equipment, project tracking, and QuickBooks synchronization.',
        'Collaborate with cross-functional teams to deliver feature enhancements and support production systems.',
      ],
      techStack: [
        'C#',
        'ASP.NET Core MVC',
        'ASP.NET Core Web API',
        'Entity Framework',
        'Microsoft SQL Server',
        'Windows Services',
        'RDLC',
        'REST APIs',
        'QuickBooks',
      ],
    },
  ] satisfies ExperienceItem[],
};

import linkbtHero from '../assets/projects/linkbt-hero.jpg';
import linkbtCreate from '../assets/projects/linkbt-create.jpg';
import linkbtAnalytics from '../assets/projects/linkbt-analytics.png';
import linkbtTools from '../assets/projects/linkbt-tools.png';
import aplHero from '../assets/projects/apl-hero.png';
import aplDashboard from '../assets/projects/apl-dashboard.png';
import aplReports from '../assets/projects/apl-reports.png';
import aplPortal from '../assets/projects/apl-portal.png';

export const PROJECTS_DATA = {
  eyebrow: '04 // FEATURED PROJECTS',
  title: 'Featured Projects',
  subtitle:
    'Full-stack applications engineered with ASP.NET Core Web API, Entity Framework Core, SQL Server, React, and TypeScript.',
  items: [
    {
      id: 'linkbt',
      title: 'LinkBT – Secure URL Management Platform',
      category: 'Security & Full Stack',
      domainLabel: 'link.bt',
      liveUrl: 'https://link.bt',
      summary:
        'A full-stack URL shortening and link security platform with branded aliases, password protection, QR generation, and click analytics.',
      contribution:
        'Built the React frontend and ASP.NET Core Web API backend with Google Sign-In/JWT auth, SQL Server persistence, pre-redirect threat validation, and analytics tracking.',
      features: [
        'Custom aliases, expiration dates, password protection, tags, QR codes, and marketing link tools.',
        'Malicious URL detection via Google Safe Browsing, URLhaus, and Cloudflare URL Scanner, plus Cloudflare Turnstile bot protection.',
        'Real-time click analytics across countries, devices, and browsers with CSV export.',
      ],
      techStack: [
        'ASP.NET Core Web API',
        'C#',
        'EF Core',
        'Microsoft SQL Server',
        'React.js',
        'JWT',
      ],
      screens: [
        {
          label: 'Overview',
          caption: 'Landing & Quick Create link shortener',
          src: linkbtHero,
          alt: 'LinkBT landing page and Quick Create shortener panel',
        },
        {
          label: 'Security & Tags',
          caption: 'Password protection, tags, QR toggle & Cloudflare Turnstile',
          src: linkbtCreate,
          alt: 'LinkBT authenticated link creation with password protection and Cloudflare Turnstile',
        },
        {
          label: 'Analytics',
          caption: 'Click analytics dashboard with date filters & CSV export',
          src: linkbtAnalytics,
          alt: 'LinkBT Analytics Dashboard tracking clicks, countries, devices, and browsers',
        },
        {
          label: 'Tools Suite',
          caption: 'UTM builder, WhatsApp generator, QR code & bulk shortener',
          src: linkbtTools,
          alt: 'LinkBT Free Link Management and Marketing Tools suite',
        },
      ],
    },
    {
      id: 'apl',
      title: 'Archery Premier League (APL)',
      category: 'Tournament Platform & APIs',
      domainLabel: 'apl.bt',
      liveUrl: 'https://apl.bt',
      summary:
        'A full-stack tournament management platform for Bhutan’s traditional archery league with round-robin scheduling, live scoring, and public dashboards.',
      contribution:
        'Engineered the ASP.NET Core Web API backend with EF Core, JWT authentication, and role-based access control powering the React and TypeScript dashboards.',
      features: [
        'Role-based Admin and Referee portals secured with JWT authentication and Cloudflare Turnstile.',
        'Automated single round-robin scheduling, live match scoring updates, and dynamic team & player rankings.',
        'Public championship dashboards paired with tournament, team, and player CSV report exports.',
      ],
      techStack: [
        'ASP.NET Core Web API',
        'C#',
        'EF Core',
        'React.js',
        'TypeScript',
        'JWT',
      ],
      screens: [
        {
          label: 'Overview',
          caption: 'Public landing & live championship overview',
          src: aplHero,
          alt: 'Archery Premier League landing page and tournament preview',
        },
        {
          label: 'Admin Dashboard',
          caption: 'Tournament management hub, live counts & match fixtures',
          src: aplDashboard,
          alt: 'APL Admin Dashboard showing teams, players, tournaments, and upcoming matches',
        },
        {
          label: 'Reports',
          caption: 'Match summary, SingleRoundRobin metrics & leaderboard exports',
          src: aplReports,
          alt: 'APL Reports page with match summary chart and team leaderboard',
        },
        {
          label: 'RBAC Portal',
          caption: 'Role-switched Admin & Referee login with Cloudflare Turnstile',
          src: aplPortal,
          alt: 'APL Admin and Referee login portal with Cloudflare Turnstile verification',
        },
      ],
    },
  ] satisfies ProjectItem[],
};

export const ACHIEVEMENTS_DATA = {
  eyebrow: '05 // ACHIEVEMENTS',
  title: 'Competitive Programming & Achievements',
  subtitle:
    'Verified competitive programming ratings and global algorithmic contest rankings.',
  items: [
    {
      id: 'leetcode',
      platform: 'LeetCode',
      badge: 'Algorithmic Practice',
      metricValue: '1549',
      metricLabel: 'Highest Rating',
      description:
        'Consistent algorithmic problem solving across data structures, dynamic programming, trees, and graphs.',
      profileUrl: 'https://leetcode.com/u/himanshugupta672/',
    },
    {
      id: 'codechef',
      platform: 'CodeChef',
      badge: '2★ Rated',
      metricValue: '1449',
      metricLabel: 'Highest Rating',
      description:
        'Timed competitive contests strengthening edge-case analysis and algorithmic efficiency.',
    },
    {
      id: 'codevita',
      platform: 'TCS CodeVita 2024',
      badge: '400,000+ Participants',
      metricValue: '#8,729',
      metricLabel: 'Global Rank',
      description:
        'Ranked among more than 400,000 participants worldwide in TCS CodeVita 2024.',
    },
  ] satisfies AchievementStat[],
};

export const EDUCATION_DATA = {
  eyebrow: '06 // EDUCATION',
  title: 'Education',
  subtitle:
    'Undergraduate computer science degree building strong software engineering and algorithmic foundations.',
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Inderprastha Engineering College',
    period: '2021 – 2025',
    score: '80.1%',
    scoreLabel: 'Aggregate Score',
    coursework: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'Database Management Systems (DBMS)',
      'SOLID Principles',
    ],
  } satisfies EducationInfo,
};

export const CONTACT_DATA = {
  eyebrow: '07 // CONTACT',
  title: "Let's Build Something Great Together.",
  subtitle:
    "I'm open to discussing software engineering roles, .NET backend or full-stack opportunities, and technical collaborations.",
  email: PROFILE.email,
  location: PROFILE.location,
};






