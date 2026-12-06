import { maternityPaymentsUrl } from './resume';
import type { CaseStudy, Result, SkillGroup } from './resume';

export const navItems = [
  { id: 'profile', label: 'Profile' },
  { id: 'value', label: 'Expertise' },
  { id: 'results', label: 'Results' },
  { id: 'cases', label: 'Case studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const heroMetrics = [
  { value: '5+', label: 'years in IT' },
  { value: '300,000+', label: 'monthly users' },
  { value: '+40%', label: 'organic traffic' },
  { value: '20+', label: 'hours saved per month' },
];

export const aboutCards = [
  { title: 'Product management', description: 'User research, roadmap prioritization, and measuring the impact of releases.' },
  { title: 'Business and systems analysis', description: 'Requirements, process modeling, integrations, and acceptance testing.' },
  { title: 'SEO and traffic growth', description: 'SEO audits, site structure, and organic traffic analysis.' },
  { title: 'AI and automation', description: 'Reporting automation with Python and practical applications of AI in products.' },
];

export const valueCards = [
  { title: 'Product launches', description: 'Research the audience, define the product concept, and scope the MVP.' },
  { title: 'Prioritization', description: 'Turn competing requests into a prioritized roadmap and backlog.' },
  { title: 'Business and engineering alignment', description: 'Agree requirements and integrations with stakeholders, design, and engineering.' },
  { title: 'Product analytics and growth', description: 'Use funnels and user behavior to identify what to improve.' },
  { title: 'Acceptance and quality', description: 'Verify business rules and user flows before release.' },
  { title: 'Organic acquisition', description: 'Find organic traffic opportunities by auditing SEO and improving site structure.' },
];

export const results: Result[] = [
  {
    value: '300,000+',
    label: 'monthly users',
    description: 'Monthly audience of a digital public-service project at CRCT. I worked on its launch and scaling.',
  },
  {
    value: '+40%',
    label: 'organic traffic',
    description: 'Growth over six months after an SEO audit, keyword restructuring, and site architecture changes.',
  },
  {
    value: '20+',
    label: 'hours saved per month',
    description: 'Automated recurring reporting for marketing and leadership with Python.',
  },
  {
    value: '−25%',
    label: 'negative support requests',
    description: 'DomInvest. I interviewed users, reviewed incidents, and defined how the app should handle blocked securities.',
    caseId: 'case-dominvest',
  },
  {
    value: '≈+15%',
    label: 'conversion lift',
    description: 'DomInvest. I designed investment product cards and their display logic. We tested variants with focus groups.',
    caseId: 'case-dominvest',
  },
  {
    value: '≈120',
    label: 'person-hours saved per month',
    description: 'Bank DOM.RF. I defined requirements for automating a core banking workflow. Team effort fell by 30%.',
  },
];

export const cases: CaseStudy[] = [
  {
    id: 'case-dominvest',
    name: 'DomInvest',
    category: 'Fintech / Investments',
    role: 'Business Analyst',
    description: 'I helped develop Bank DOM.RF’s investment app. One goal was to reduce support requests about blocked securities.',
    tasks: [
      'Reviewed incidents and interviewed users before defining how the app should handle blocked securities',
      'Gathered and documented business requirements, user stories, use cases, and business rules',
      'Defined integrations with related banking systems',
      'Prototyped the mobile app and broker workstation in Figma',
      'Contributed to the roadmap, backlog, acceptance testing, and demos',
    ],
    results: [
      'Negative support requests fell by 25%',
      'Investment product card conversion increased by approximately 15%',
      'The team launched IPO functionality',
      'Designed pending-order functionality for active traders',
      'The broker workstation pilot reduced time on routine tasks by 20%',
    ],
    accent: 'bg-primary',
  },
  {
    id: 'case-health-online',
    name: 'Health Online',
    category: 'Digital Health / B2C / B2G',
    role: 'Product Manager / Analyst',
    description: 'The digital health diary introduced a workflow for prenatal follow-up care.',
    tasks: [
      'Shaped the product concept and feature direction',
      'Mapped user flows and documented requirements',
      'Maintained the backlog and prepared tickets for the team',
      'Contributed to acceptance testing and product improvements',
    ],
    results: [
      'Launched the prenatal follow-up workflow',
      'Daily active sessions increased by 35% after the workflow launched',
      'Developed the product for consumer and government use',
    ],
    accent: 'bg-secondary',
  },
  {
    id: 'case-blagositi',
    name: 'Blagositi',
    category: 'Urban Accessibility',
    role: 'Product and Analysis Expert',
    description: 'A mobile and web accessibility map for people with disabilities, older adults, and parents with strollers. Contributors can add places and describe access features such as ramps and elevators.',
    tasks: ['Worked on the launch as a product manager and analyst'],
    results: ['The team delivered a prototype and an MVP'],
    accent: 'bg-primary',
  },
  {
    id: 'case-stan-mamoy',
    name: 'Stan Mamoy in the Moscow Region',
    category: 'Social Impact / Digital Health',
    role: 'Product Manager / Product Analyst',
    description: 'A digital service for expectant parents.',
    tasks: [
      'Used AI-assisted development to build and launch a page on federal and regional maternity benefits in 2026',
      'Contributed to the product concept and scalable architecture',
      'Worked on the UX and user flows',
      'Defined service structure and requirements and prepared development tasks',
    ],
    results: [
      'The benefits page brought additional traffic to the portal',
      'The project received recognition in sector competitions',
      'The team prepared the service for scaling',
      'The service extended the digital health diary’s support for expectant parents',
    ],
    projectLink: { href: maternityPaymentsUrl, label: 'View the maternity benefits page (Russian)' },
    accent: 'bg-primary',
  },
  {
    id: 'case-souz365',
    name: 'Souz365 / NashSouz',
    category: 'B2B / B2G / Trade Union SaaS',
    role: 'Analytics, Acceptance Testing, and Growth Expert',
    description: 'A trade union platform covering member discounts, documents, requests, reporting, and communications.',
    tasks: [
      'Handled project analysis and contributed to acceptance testing',
      'Worked on SEO and product positioning',
      'Reviewed site structure and user flows to identify growth opportunities',
    ],
    results: [],
    accent: 'bg-secondary',
  },
  {
    id: 'case-xrumium',
    name: 'Xrumium',
    category: 'Independent Project / FoodTech / AI',
    role: 'Founder / Product Owner',
    description: 'An independent project for tracking pantry items, expiry dates, and shopping lists.',
    tasks: [
      'Define the product concept, MVP scope, and user flows',
      'Design the app structure, analytics, monetization, and roadmap',
      'Explore AI use cases for recommendations, recipes, and product analytics',
    ],
    results: ['MVP scope, user flows, and application structure are in progress'],
    accent: 'bg-primary',
  },
  {
    id: 'case-oncology-atlas',
    name: '3D Oncology Atlas',
    category: 'Digital Health / 3D',
    role: 'Development',
    description: 'Launch is planned for 2027.',
    tasks: ['Built a 3D atlas of oncological diseases using AI-assisted development'],
    results: [],
    accent: 'bg-secondary',
  },
];

export const experienceTimeline = [
  {
    period: 'April 2023 – Present',
    company: 'CRCT, Moscow Region',
    role: 'Product Manager / Analyst',
    description: 'Led 8 digital projects and currently manage 6. My scope includes roadmaps, backlogs, requirements, UX flows, acceptance testing, SEO, and analytics.',
    focus: 'healthtech, GovTech, B2G/B2C, SEO, analytics, automation',
  },
  {
    period: 'March – December 2026',
    company: 'Blagositi',
    role: 'Product and Analysis Expert',
    description: 'Worked on the launch of an urban accessibility map. The team delivered a prototype and an MVP.',
    focus: '',
  },
  {
    period: 'November 2025 – August 2026',
    company: 'Souz365 / NashSouz',
    role: 'Analytics, Acceptance Testing, and Growth Expert',
    description: 'Worked on analysis, feature acceptance, SEO, and product improvements for a trade union platform.',
    focus: '',
  },
  {
    period: 'December 2021 – April 2023',
    company: 'Bank DOM.RF',
    role: 'Business Analyst',
    description: 'Worked on investment app features, integrations with banking systems, and broker workstations. My work covered requirements, prototypes, and acceptance testing.',
    focus: 'fintech, mobile, investments',
  },
  {
    period: 'In progress',
    company: 'Xrumium',
    role: 'Founder / Product Owner',
    description: 'Independent project covering product concept, MVP scope, user flows, roadmap, and AI hypotheses.',
    focus: 'FoodTech, AI, lifestyle',
  },
];

export const skillGroups: SkillGroup[] = [
  { title: 'Product', skills: ['Project management', 'Roadmaps', 'Backlogs', 'MVPs', 'Customer discovery', 'JTBD', 'CJM', 'RICE', 'ICE', 'Value/Effort', 'AARRR', 'HEART', 'Retention', 'Conversion'], example: { label: 'Example — Health Online', id: 'case-health-online' } },
  { title: 'Analysis', skills: ['User stories', 'Use cases', 'BPMN', 'UML', 'IDEF0', 'Mind maps', 'Technical specifications', 'Test plans', 'Business requirements', 'Functional requirements'], example: { label: 'Example — DomInvest', id: 'case-dominvest' } },
  { title: 'Data & SEO', skills: ['SQL', 'Python', 'Yandex Metrica', 'Yandex Webmaster', 'Keyword research', 'SEO auditing', 'Meta titles', 'Meta descriptions', 'Site architecture', 'Funnels', 'Cohort analysis'] },
  { title: 'Tools', skills: ['Jira', 'Redmine', 'Confluence', 'Notion', 'Miro', 'Figma', 'FigJam', 'Trello', 'Bizagi', 'Microsoft Visio'] },
  { title: 'Technology', skills: ['Monolith-to-microservices migration', 'REST API', 'SOAP API', 'Client–server architecture', 'Mobile and web development', 'Git'], example: { label: 'My experience with microservices migration', id: 'microservices' } },
  { title: 'AI & Automation', skills: ['ChatGPT', 'DeepSeek', 'Prompt engineering', 'AI agents', 'Python automation', 'Content generation and analysis'] },
];

export const education = [
  { title: 'Professional development', degree: 'Project Management' },
  { title: 'Russian Technological University', degree: 'Master’s degree in Software Engineering', period: '2021–2023' },
  { title: 'Russian Technological University', degree: 'Bachelor’s degree in Informatics and Computer Engineering', period: '2017–2021' },
];
