export type SectionId = 'about' | 'projects' | 'experience' | 'contact'

export const sections: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a 3rd-year computer science and math student at the University of Toronto.",
    "If I'm not coding, then I'm probably reading, playing badminton, or on a run. My favourite authors are Walter Isaacson, Min Jin Lee, and Khaled Hosseini.",
  ],
}

type Project = { title: string; badge?: string; github?: string; description: string; tags: string[] }

export const projects: Project[] = [
  {
    title: 'The Mind Museum',
    github: 'https://github.com/BryanYeeee/TheMindMuseum',
    description:
      'A full-stack, AI-powered 3D museum that transforms PDFs into interactive virtual exhibits, enabling immersive, spatial learning through LLM-generated content and real-time user exploration.',
    tags: ['Flask', 'Gemini API', 'ChromaDB', 'Docker'],
  },
  {
    title: 'Rostr',
    github: 'https://github.com/rostr-ftl2025/rostr',
    description:
      'A full-stack fantasy baseball decision-support platform using a custom grading algorithm to evaluate trades, compute pitcher performance scores, and generate optimized pitching order recommendations.',
    tags: ['Flask', 'PostgreSQL', 'scikit-learn', 'Docker'],
  },
  {
    title: 'YouLingo',
    badge: 'UofTHacks 12 Winner',
    github: 'https://github.com/Cindyzzz616/Mora',
    description:
      'A full-stack web application that enables users to learn languages through personalized YouTube content.',
    tags: ['Flask', 'Firestore', 'OpenAI API', 'YouTube API'],
  },
]

type Role = { dates: string; org: string; title: string; description: string }

export const experience: Role[] = [
  {
    dates: 'Jan 2027',
    org: 'Intact Insurance',
    title: 'Software Developer Intern',
    description: 'Incoming Winter 2027',
  },
  {
    dates: 'Sep 2026 – Present',
    org: 'CIBC',
    title: 'Software Developer Intern',
    description: 'Enterprise Payments Technology, EDIx (Electronic Data Interchange)',
  },
  {
    dates: 'May 2026 – Aug 2026',
    org: 'Acceleration Consortium',
    title: 'Research Assistant',
    description:
      'Developed an agentic AI system to automate research workflows and accelerate experiment execution in SDL6, the self-driving lab for human organ mimicry. Supervised by Dr. Ilya Yakavets.',
  },
  {
    dates: 'May 2026 – Aug 2026',
    org: 'University of Toronto',
    title: 'Software Developer',
    description:
      'Maintained Courseography, an interactive course planning and prerequisite visualization tool used by 1,600+ students. Supervised by Professor David Liu.',
  },
]

type ContactLink = { label: string; icon: 'email' | 'github' | 'linkedin'; href: string }

export const contact: { blurb: string; links: ContactLink[] } = {
  blurb: "I'm always happy to chat. Feel free to reach out!",
  links: [
    { label: 'Email', icon: 'email', href: 'mailto:rui.weng@mail.utoronto.ca' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/r-weng' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/rui-weng-a52a44264/' },
  ],
}
