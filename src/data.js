export const profile = {
  name: 'Sambhabi Mondal',
  roles: ['Software Developer', 'AI/ML Enthusiast', 'CSE Final-Year Student'],
  location: 'Kolkata, India',
  status: 'Open to internships',
  tagline:
    "I build clean, usable interfaces and I'm learning to make them intelligent — one project at a time.",
  summary:
    "Final-year Computer Science & Engineering student who spends most late nights either shipping a frontend feature or debugging a machine learning pipeline. I care about interfaces people can actually use, and I'm building toward products that combine both — practical eCommerce experiences and applied AI.",
  email: 'sambhabi.mondal.dev@gmail.com',
  github: 'https://github.com/sambhabimondal',
  linkedin: 'https://linkedin.com/in/sambhabimondal',
  resumeNote: 'Resume available on request',
}

export const skills = {
  frontend: [
    { name: 'HTML', level: 'Proficient' },
    { name: 'CSS', level: 'Proficient' },
    { name: 'JavaScript', level: 'Proficient' },
    { name: 'React', level: 'Proficient' },
  ],
  programming: [
    { name: 'Python', level: 'Proficient' },
    { name: 'SQL', level: 'Proficient' },
    { name: 'C', level: 'Working knowledge' },
    { name: 'Java', level: 'Working knowledge' },
  ],
  learning: [
    { name: 'Shopify / Liquid', level: 'Learning' },
    { name: 'Figma', level: 'Learning' },
    { name: 'FastAPI', level: 'Learning' },
    { name: 'LangChain', level: 'Learning' },
    { name: 'RAG Systems', level: 'Learning' },
    { name: 'AI Agents', level: 'Learning' },
    { name: 'Docker', level: 'Learning' },
    { name: 'MLflow', level: 'Learning' },
  ],
  tools: [
    { name: 'Git', level: 'Proficient' },
    { name: 'GitHub', level: 'Proficient' },
    { name: 'VS Code', level: 'Proficient' },
  ],
}

export const projects = [
  {
    id: 'researchgpt',
    status: 'shipped',
    tag: 'Flagship · RAG System',
    title: 'ResearchGPT — RAG Document Assistant',
    description:
      'A retrieval-augmented generation app that lets a user upload a document and ask questions about it, with answers grounded strictly in the document\u2019s own content.',
    problem:
      'General-purpose chat tools hallucinate or answer from general knowledge instead of a specific source. Researchers and students need answers that are traceable back to the actual document.',
    features: [
      'Document ingestion, chunking, and embedding pipeline',
      'Vector similarity search to retrieve the most relevant chunks',
      'LangChain-based orchestration between retrieval and generation',
      'FastAPI backend exposing a clean query endpoint',
    ],
    tech: ['Python', 'LangChain', 'FastAPI', 'RAG', 'Vector Search'],
    future: [
      'Add source-citation so answers point back to the exact page',
      'Containerize with Docker for one-command deployment',
    ],
    result: 'Core project — retrieval-augmented LLM application',
  },
  {
    id: 'churn',
    status: 'shipped',
    tag: 'MLOps · End-to-End',
    title: 'Customer Churn Prediction | MLOps',
    description:
      'An end-to-end ML system that takes customer data, runs it through a trained classification model, and serves predictions through a REST API — built with production practices, not just a notebook.',
    problem:
      'Businesses lose revenue when they cannot identify at-risk customers early enough to intervene. A model is only useful if it can be reliably served and tested.',
    features: [
      'Data preprocessing and feature engineering pipeline',
      'Trained classification model with evaluation metrics',
      'FastAPI /predict endpoint for live inference',
      'Automated tests with Pytest',
      'Dockerized for consistent, portable deployment',
      'CI/CD pipeline for build and deploy automation',
    ],
    tech: ['Python', 'Scikit-learn', 'FastAPI', 'Pytest', 'Docker', 'CI/CD'],
    future: [
      'Add explainability (SHAP values) so predictions are interpretable',
      'Add model versioning and experiment tracking (MLflow)',
    ],
    result: 'End-to-end MLOps project, from data to deployed API',
    link: 'https://github.com/sambhabimondal/MLOPS-churn-prediction',
  },
  {
    id: 'silkworm',
    status: 'shipped',
    tag: 'Hackathon · Third Prize',
    title: 'AI-Based Silkworm Disease Detection',
    description:
      'A team project built for the OMTech Hackathon 2026 that uses image classification to help identify disease in silkworms early, aimed at reducing crop loss for sericulture farmers.',
    problem:
      'Farmers often catch silkworm disease too late, after it has already spread through a batch. Manual inspection is slow and requires expertise that is not always available on-site.',
    features: [
      'Image-based classification model to flag likely disease indicators',
      'Simple interface for uploading and reviewing sample images',
      'Team collaboration across model training and UI integration',
    ],
    tech: ['Python', 'Machine Learning', 'Image Classification'],
    future: [
      'Expand the training dataset for better generalization',
      'Move inference to a lightweight, deployable API',
    ],
    result: 'Third Prize — OMTech Hackathon 2026 (team project)',
  },
  {
    id: 'shopify-store',
    status: 'in-progress',
    tag: 'Currently Building',
    title: 'Shopify Practice Store',
    description:
      'A personal Shopify store used to practice theme customization, product page design, and cart flow — treating it as a real storefront rather than a sandbox demo.',
    problem:
      'Understanding Shopify well enough to be useful to a real merchant means going past the theme editor and actually working with Liquid, sections, and store structure.',
    features: [
      'Custom product page layout built with Liquid sections',
      'Cart page adjustments focused on reducing friction at checkout',
      'Figma-to-Shopify workflow: designing first, then implementing',
    ],
    tech: ['Shopify', 'Liquid', 'HTML', 'CSS', 'Figma'],
    future: [
      'Add metafield-driven product variants',
      'Run basic conversion-focused A/B changes on the product page',
    ],
    result: 'In progress',
  },
  {
    id: 'ai-study-assistant',
    status: 'in-progress',
    tag: 'Learning Project',
    title: 'AI Study Assistant',
    description:
      'A small AI agent that helps break down a syllabus topic into a study plan and answers follow-up questions, built to learn how agentic workflows are structured.',
    problem:
      "Studying for dense CS coursework often means manually breaking topics into a plan. I wanted to learn whether an agent could do that reasoning step reliably.",
    features: [
      'Basic agent loop for planning and follow-up reasoning',
      'Prompt design focused on staying on-topic and citing syllabus content',
    ],
    tech: ['Python', 'LangChain', 'AI Agents'],
    future: [
      'Add memory across sessions so the plan adapts over time',
      'Track and log agent decisions with MLflow for debugging',
    ],
    result: 'Early-stage learning project',
  },
  {
    id: 'ecommerce-ui',
    status: 'in-progress',
    tag: 'Learning Project',
    title: 'Ecommerce UI Improvements',
    description:
      'A series of redesign exercises where I take existing eCommerce product and cart pages and rework them for clarity, hierarchy, and conversion, then document the reasoning.',
    problem:
      'Good eCommerce UI is a specific skill — small layout and copy decisions measurably change whether someone completes a purchase. This is deliberate practice on that skill.',
    features: [
      'Before/after redesigns of product and cart pages',
      'Written rationale for each UX change',
      'Focus on mobile-first layout, since most traffic is mobile',
    ],
    tech: ['Figma', 'HTML', 'CSS', 'React'],
    future: [
      'Validate changes with lightweight usability testing',
      'Turn the best patterns into a reusable component set',
    ],
    result: 'Ongoing practice series',
  },
  {
    id: 'portfolio',
    status: 'in-progress',
    tag: 'Currently Building',
    title: 'Personal Portfolio Website',
    description:
      "This site. Built to be a living, honest record of what I've built and what I'm currently learning — not a highlight reel.",
    problem:
      'Most student portfolios either overstate experience or under-sell real project work. I wanted something recruiters could trust at face value.',
    features: [
      'Component-based React build with Tailwind and Framer Motion',
      'Dark/light mode, responsive layout, accessible focus states',
      'Clear separation between shipped work and work in progress',
    ],
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    future: [
      'Add a blog section for build logs and learning notes',
      'Wire up analytics to see what recruiters actually read',
    ],
    result: 'You are looking at it',
  },
]

export const experience = [
  {
    role: 'Placement Cell Member',
    org: 'Government College of Engineering & Leather Technology (GCELT)',
    period: 'Current',
    points: [
      'Coordinate between students and recruiters during campus placement drives',
      'Help manage communication, scheduling, and documentation for hiring processes',
      'Gained first-hand insight into what recruiters actually look for in early-career candidates',
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Government College of Engineering & Leather Technology (GCELT), Kolkata',
    period: 'Final Year',
    detail: 'CGPA: 8.4 / 10',
    coursework: [
      'Database Management Systems',
      'Computer Networks',
      'Digital Image Processing',
      'Research Methodology',
    ],
  },
]

export const learningRoadmap = [
  {
    area: 'Machine Learning Foundations',
    detail: 'Core supervised learning workflows — from data cleaning to model evaluation.',
    stage: 'Practicing',
  },
  {
    area: 'RAG Systems',
    detail: 'Retrieval pipelines that ground language model answers in real documents.',
    stage: 'Building',
  },
  {
    area: 'AI Agents',
    detail: 'Agent loops that plan, act, and reason over multiple steps.',
    stage: 'Building',
  },
  {
    area: 'LangChain',
    detail: 'Orchestration framework tying retrieval, memory, and generation together.',
    stage: 'Building',
  },
  {
    area: 'FastAPI',
    detail: 'Serving ML and AI logic behind clean, documented APIs.',
    stage: 'Practicing',
  },
  {
    area: 'Docker',
    detail: 'Containerizing projects so they run the same everywhere.',
    stage: 'Starting',
  },
  {
    area: 'MLOps (MLflow)',
    detail: 'Tracking experiments and model versions like real production systems.',
    stage: 'Starting',
  },
]

export const shopifyFocus = [
  'Shopify theme customization',
  'Product page design',
  'Cart page & checkout flow',
  'Liquid templating',
  'Ecommerce UX patterns',
  'Figma → Shopify workflow',
]

export const navItems = [
  { id: 'about', label: 'about.jsx' },
  { id: 'skills', label: 'skills.json' },
  { id: 'projects', label: 'projects/' },
  { id: 'experience', label: 'experience.log' },
  { id: 'learning', label: 'roadmap.md' },
  { id: 'contact', label: 'contact.sh' },
]
