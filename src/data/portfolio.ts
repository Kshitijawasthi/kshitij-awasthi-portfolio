export const profile = {
  name: 'Kshitij Awasthi',
  role: 'Software Engineer',
  focus: 'Backend & Generative AI',
  email: 'kshitijawasthi51@gmail.com',
  phone: '+91 9336949467',
  github: 'https://github.com/Kshitijawasthi',
  linkedin: 'https://www.linkedin.com/in/kshitijawas',
  resume: '/assets/kshitij-awasthi-resume.pdf',
  portrait: '/assets/kshitij-awasthi.webp',
};

export const impact = [
  { value: '30%', label: 'faster document retrieval', note: 'RAG + semantic search' },
  { value: '25%', label: 'higher backend throughput', note: 'Python asyncio migration' },
  { value: '35%', label: 'lower query latency', note: 'PostgreSQL composite indexes' },
  { value: '20%', label: 'lower API latency', note: 'Async APIs + concurrent workers' },
  { value: '20%', label: 'better LLM response quality', note: 'Few-shot prompt engineering' },
];

export const experience = [
  {
    company: 'Tata Consultancy Services',
    title: 'Software Engineer',
    period: 'May 2025 — Present',
    location: 'India',
    current: true,
    summary: 'Building production backend services and LLM-powered applications, with a focus on retrieval quality, service performance and reliable data access.',
    achievements: [
      'Built an end-to-end RAG pipeline with LangChain and FAISS, reducing manual document retrieval time by 30%.',
      'Improved LLM response quality by 20% through prompt engineering, including few-shot prompting.',
      'Reduced API latency by 20% with asynchronous Flask REST APIs and concurrent workers.',
      'Increased throughput by 25% by migrating high-traffic REST APIs to Python asyncio; containerized services with Docker.',
      'Reduced PostgreSQL query latency by 35% through composite indexes.',
    ],
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'PostgreSQL', 'Docker'],
  },
  {
    company: 'Ricoz',
    title: 'React Developer Intern',
    period: 'April 2024 — June 2024',
    location: 'Remote',
    current: false,
    summary: 'Worked across reusable frontend components and API integration for a full-stack product experience.',
    achievements: [
      'Built reusable React.js and Tailwind CSS UI components.',
      'Developed REST APIs with Node.js, Express.js and MongoDB to support data handling for 1K+ users.',
      'Implemented form validation and frontend-to-API integration, collaborating in Agile sprints.',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
  },
];

export const projects = [
  {
    number: '01',
    title: 'Memory-Augmented\nConversational AI',
    category: 'AI SYSTEMS / PERSONALIZATION',
    description: 'A conversational assistant that carries useful context across sessions by combining recent chat history with long-term semantic memory.',
    details: 'The system separates short-term conversation history from long-term semantic memory. PostgreSQL stores conversations; FAISS retrieves semantically relevant memories. A Flask API and LangChain tool-calling flow bring the right context into each response.',
    architecture: ['User query', 'Flask API', 'Memory tools', 'FAISS + PostgreSQL', 'LLM response'],
    features: ['Long-term semantic memory', 'Memory summarization & duplicate detection', 'Hybrid context retrieval', 'Conversation history APIs', 'Tool calling'],
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'PostgreSQL', 'Azure OpenAI'],
    github: 'https://github.com/Kshitijawasthi/Memory-Augmented-Conversational-AI',
    article: null,
    evidence: 'PUBLIC REPOSITORY',
    theme: 'memory',
  },
  {
    number: '02',
    title: 'Enterprise AI\nAgent Platform',
    category: 'AGENTIC AI / WORKFLOW AUTOMATION',
    description: 'A full-stack multi-agent platform designed to coordinate research, analysis and reporting workflows.',
    details: 'The project uses LangGraph to coordinate planner, research, analysis and report agents. FastAPI exposes the backend, React provides the interface, and PostgreSQL plus Redis support persistence and caching. The resume also documents SSE streaming, authentication, long-term memory, retrieval and external API integrations.',
    architecture: ['User task', 'FastAPI', 'LangGraph agents', 'RAG + tools', 'Structured result'],
    features: ['Planner, research, analysis & report agents', 'RAG and tool calling', 'Structured outputs', 'SSE response streaming', 'Redis caching and persistent memory'],
    stack: ['FastAPI', 'LangGraph', 'React', 'PostgreSQL', 'Redis', 'Docker', 'FAISS / PGVector'],
    github: null,
    article: null,
    evidence: 'RESUME PROJECT',
    theme: 'agents',
  },
  {
    number: '03',
    title: 'AI Chat\nApplication',
    category: 'FULL STACK / CONVERSATIONAL AI',
    description: 'A chat application connecting an Angular interface to a Flask backend and Gemini-powered responses.',
    details: 'The documented request path is Angular → Flask → Gemini → response UI, with standalone Angular components and API integration. A direct public repository or project URL was not verified, so the summary is intentionally limited to that scope.',
    architecture: ['Angular UI', 'Flask API', 'Gemini API', 'Response handling', 'Chat interface'],
    features: ['Conversational chat UI', 'Flask API integration', 'Gemini model responses', 'Frontend request / response flow'],
    stack: ['Angular', 'Flask', 'Gemini API', 'Python'],
    github: null,
    article: null,
    evidence: 'ADDITIONAL PROJECT',
    theme: 'chat',
  },
];

export const skillGroups = [
  { title: 'Generative AI', note: 'Intelligence & orchestration', items: ['LangChain', 'LangGraph', 'Agentic AI', 'Multi-Agent Systems', 'RAG', 'FAISS', 'PGVector', 'OpenAI API', 'Tool Calling', 'Structured Outputs', 'Prompt Engineering', 'LangSmith'] },
  { title: 'Backend Engineering', note: 'APIs & concurrency', items: ['Python', 'Flask', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'SQLAlchemy', 'asyncio', 'SSE Streaming', 'Bash'] },
  { title: 'Data & Storage', note: 'Persistence & retrieval', items: ['PostgreSQL', 'Redis', 'MongoDB', 'MySQL', 'Vector Search', 'Query Optimization'] },
  { title: 'Frontend & Delivery', note: 'Interfaces & operations', items: ['React.js', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3', 'Docker', 'Git', 'GitHub', 'CI/CD', 'Playwright', 'Postman'] },
  { title: 'Computer Science', note: 'Engineering fundamentals', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design', 'Distributed Systems'] },
];

export const achievements = [
  { value: '900+', title: 'DSA problems solved', detail: 'Across LeetCode, GeeksforGeeks and CodeChef. Top 10% global ranking.' },
  { value: '227', title: 'AIR · NIT Bhopal Codathon', detail: 'Ranked 227 among 5,000+ participants.' },
  { value: '03', title: 'GDSC Regional DSA Contest', detail: 'Secured 3rd place among 100+ participants.' },
  { value: 'SIH', title: 'Smart India Hackathon', detail: 'Selected to build solutions for real-world problem statements.' },
  { value: '4+', title: 'Open-source pull requests', detail: 'Accepted contributions during Hacktoberfest.' },
];

export const education = {
  institution: 'UNS Institute of Engineering Technology',
  degree: 'B.Tech · Information Technology',
  period: '2020 — 2024',
  score: '8.1 CGPA',
};
