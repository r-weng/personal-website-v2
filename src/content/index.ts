export type SectionId = 'about' | 'projects' | 'experience' | 'contact'

export const sections: { id: SectionId; label: string; object: string }[] = [
  { id: 'about', label: 'About', object: 'Bed' },
  { id: 'projects', label: 'Projects', object: 'Desk' },
  { id: 'experience', label: 'Experience', object: 'Bookshelf' },
  { id: 'contact', label: 'Contact', object: 'Photo wall' },
]

export const about = {
  name: 'Rui Weng',
  paragraphs: [
    "I'm a third-year computer science and math student at the University of Toronto.",
    "If I'm not coding, then I'm probably reading, playing badminton, or on a run! My current favourite read is Pachinko.",
  ],
}

export type Project = { title: string; badge?: string; description: string; tags: string[] }

export const projects: Project[] = [
  {
    title: 'The Mind Museum',
    description:
      'A full-stack, AI-powered 3D museum that transforms PDFs into interactive virtual exhibits, enabling immersive, spatial learning through LLM-generated content and real-time user exploration.',
    tags: ['Flask', 'Next.js', 'React', 'Three.js', 'ChromaDB', 'Hugging Face', 'Docker'],
  },
  {
    title: 'Rostr',
    description:
      'A full-stack fantasy baseball decision-support platform using a custom grading algorithm to evaluate trades, compute pitcher performance scores, and generate optimized pitching order recommendations.',
    tags: ['Python', 'Flask', 'TypeScript', 'React', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'YouLingo',
    badge: 'UofTHacks 12 Winner',
    description:
      'A full-stack web application that enables users to learn languages through personalized YouTube content.',
    tags: ['Python', 'Flask', 'React', 'Firestore', 'Auth0', 'YouTube Data API'],
  },
]

export type Role = { dates: string; org: string; title: string; description: string }

export const experience: Role[] = [
  {
    dates: 'Sep 2026 – Present',
    org: 'CIBC (Canadian Imperial Bank of Commerce)',
    title: 'Software Developer Intern',
    description: 'Enterprise Payments Technology, EDIx (Electronic Data Interchange).',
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
    org: 'Dept of Computer Science, University of Toronto',
    title: 'Software Developer',
    description:
      'Maintained Courseography, an interactive course planning and prerequisite visualization tool used by 3900+ students. Supervised by Professor David Liu.',
  },
  {
    dates: 'Sep 2024 – May 2028',
    org: 'University of Toronto',
    title: 'B.S. Computer Science and Math',
    description: 'Currently studying computer science and math at the University of Toronto.',
  },
]

export const contact = {
  blurb: "I'm always happy to chat. Feel free to reach out!",
  links: [
    { label: 'Email', href: 'mailto:rui.weng@mail.utoronto.ca' },
    { label: 'GitHub', href: 'https://github.com/r-weng' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rui-weng-a52a44264/' },
  ],
}
