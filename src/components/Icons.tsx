import type { SVGProps } from 'react';
import {
  Bot,
  Boxes,
  Compass,
  Cpu,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Mail,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import type { SocialLink } from '../data/portfolioData';

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function LeetCodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

/** Renders the brand or communication icon matching a SocialLink identifier. */
export function SocialIcon({ id, className = 'h-4 w-4' }: { id: SocialLink['id']; className?: string }) {
  switch (id) {
    case 'github':
      return <GitHubIcon className={className} />;
    case 'linkedin':
      return <LinkedInIcon className={className} />;
    case 'leetcode':
      return <LeetCodeIcon className={className} />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
  }
}

function MonogramBadge({
  text,
  bg,
  color = '#FFFFFF',
}: {
  text: string;
  bg: string;
  color?: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: bg, color }}
      className="inline-flex h-5 min-w-5 items-center justify-center rounded px-1 font-mono text-[10px] font-bold leading-none"
    >
      {text}
    </span>
  );
}

/** Crisp inline technology badge/icon for skill pills with zero external image dependencies. */
export function TechIcon({ name }: { name: string }) {
  switch (name) {
    case 'C#':
      return <MonogramBadge text="C#" bg="#7C3AED" />;
    case 'ASP.NET Core':
    case 'ASP.NET Core Web API':
    case 'ASP.NET Core MVC':
      return <MonogramBadge text=".NET" bg="#512BD4" />;
    case 'Entity Framework Core':
    case 'EF Core':
      return <MonogramBadge text="EF" bg="#6D28D9" />;
    case 'LINQ':
      return <MonogramBadge text="LQ" bg="#8B5CF6" />;
    case 'RESTful APIs':
      return <Webhook className="h-4 w-4 text-violet-400" aria-hidden="true" />;
    case 'Dependency Injection':
      return <Layers className="h-4 w-4 text-purple-400" aria-hidden="true" />;
    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M12 4L3 8l9 4 9-4-9-4z" fill="#EF4444" />
          <path d="M3 12l9 4 9-4" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
          <path d="M3 16l9 4 9-4" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'JWT Authentication':
    case 'JWT':
      return <KeyRound className="h-4 w-4 text-pink-400" aria-hidden="true" />;
    case 'Role-Based Authorization':
      return <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />;

    case 'Microsoft SQL Server':
      return <Database className="h-4 w-4 text-rose-400" aria-hidden="true" />;
    case 'MySQL':
      return <Database className="h-4 w-4 text-cyan-400" aria-hidden="true" />;
    case 'Stored Procedures':
    case 'Views':
    case 'Query Optimization':
      return <Terminal className="h-4 w-4 text-violet-400" aria-hidden="true" />;

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#61DAFB]" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'TypeScript':
      return <MonogramBadge text="TS" bg="#3178C6" />;
    case 'JavaScript':
      return <MonogramBadge text="JS" bg="#F7DF1E" color="#09090C" />;
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#38BDF8]" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
        </svg>
      );
    case 'HTML':
      return <MonogramBadge text="H5" bg="#E34F26" />;
    case 'CSS':
      return <MonogramBadge text="C3" bg="#1572B6" />;

    case 'Microsoft Azure':
    case 'Azure App Services':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M13.5 3L5.5 19h5l3-6.5L17 19h4.5L13.5 3z" fill="#38BDF8" />
        </svg>
      );
    case 'IIS':
    case 'Windows Services':
      return <Server className="h-4 w-4 text-violet-400" aria-hidden="true" />;

    case 'Visual Studio':
      return <MonogramBadge text="VS" bg="#854CC7" />;
    case 'SQL Server Management Studio':
      return <MonogramBadge text="SS" bg="#B91C1C" />;
    case 'Git':
      return <GitBranch className="h-4 w-4 text-[#F05032]" aria-hidden="true" />;
    case 'GitHub':
      return <GitHubIcon className="h-4 w-4 text-white" />;
    case 'Bitbucket':
      return <MonogramBadge text="BB" bg="#2684FF" />;
    case 'Jira':
      return <MonogramBadge text="JR" bg="#2684FF" />;
    case 'Postman':
      return <MonogramBadge text="PM" bg="#FF6C37" />;
    case 'Swagger':
      return <MonogramBadge text="{}" bg="#85EA2D" color="#09090C" />;

    case 'Claude AI':
      return <Sparkles className="h-4 w-4 text-amber-400" aria-hidden="true" />;
    case 'GitHub Copilot':
      return <Bot className="h-4 w-4 text-violet-400" aria-hidden="true" />;
    case 'Google Antigravity':
      return <Compass className="h-4 w-4 text-fuchsia-400" aria-hidden="true" />;

    case 'Java':
      return <MonogramBadge text="JV" bg="#EA580C" />;
    case 'SQL':
      return <MonogramBadge text="SQL" bg="#0EA5E9" />;
    case 'OOP':
    case 'SOLID Principles':
      return <Boxes className="h-4 w-4 text-violet-400" aria-hidden="true" />;
    case 'Data Structures & Algorithms':
    case 'DBMS':
      return <Cpu className="h-4 w-4 text-purple-400" aria-hidden="true" />;
    default:
      return <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />;
  }
}
