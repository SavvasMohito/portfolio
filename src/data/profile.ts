// All site content lives in this file. Edit it, commit, and Cloudflare redeploys.
// Dates are 'YYYY-MM'. Leave `end` out for a current role.

export interface Link {
  label: string;
  href: string;
}

export interface HighlightGroup {
  /** Optional project name shown above its bullets. */
  name?: string;
  blurb?: string;
  points: string[];
}

export interface Role {
  title: string;
  org: string;
  orgUrl?: string;
  location: string;
  start: string;
  end?: string;
  summary: string;
  tags: string[];
  highlights: HighlightGroup[];
}

export const profile = {
  name: 'Savvas Mantzouranidis',
  role: 'Agentic AI Engineer',
  company: 'European Patent Office',
  location: 'Thessaloniki, Greece',
  avatar: '/avatar.jpg',
  description:
    'Agentic AI engineer building multi-agent systems, RAG pipelines and MCP tooling, and the infrastructure that runs them in production.',
  about: [
    'I build agentic AI systems (multi-agent workflows, RAG and multimodal retrieval, MCP tooling) and the infrastructure that runs them in production.',
    "I'm currently at the European Patent Office. Before that I spent nearly five years at the University of Bristol's Smart Internet Lab, working on everything from data pipelines to on-prem LLM platforms. My MSc research on multi-agent security requirements engineering was published at PROMISE 2026.",
  ],
  email: 's.mantzouranidis@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/SavvasMohito' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/savvas-mantzouranidis' },
  ] satisfies Link[],
  cv: '/Savvas_Mantzouranidis_CV.pdf',
};

export const experience: Role[] = [
  {
    title: 'Agentic AI Engineer',
    org: 'European Patent Office',
    orgUrl: 'https://www.epo.org',
    location: 'Remote',
    start: '2025-08',
    summary:
      'Agentic applications for patent analysis: RAG with intent classification and skill-based planning, multimodal ingestion of patent figures, and custom MCP servers that expose backend services as agent tools.',
    tags: ['LangGraph', 'LangChain', 'CrewAI', 'MCP', 'Azure OpenAI', 'Bedrock', 'Kubernetes', 'Langfuse'],
    highlights: [
      {
        points: [
          'Built end-to-end agentic AI applications for patent analysis using LangGraph, LangChain and CrewAI, combining RAG with intent classification and skill-based planning to select and orchestrate reusable capabilities.',
          'Developed multimodal document-ingestion and retrieval pipelines that extract patent figures, generate textual descriptions and link contextual references, supplying relevant images to models for interpretation, comparison and explanation.',
          'Built custom MCP clients and servers to integrate backend services as agent-accessible tools, and connected applications to models through Azure OpenAI and Amazon Bedrock.',
          'Deployed applications on AWS and on-premises Kubernetes using template-based CI/CD pipelines; used Argo CD to inspect deployment status and troubleshoot issues.',
          'Evaluated and traced agent workflows using LangSmith, Langfuse and Ragas, including inspection of persistent memory; monitored deployed services with Prometheus and Grafana.',
        ],
      },
    ],
  },
  {
    title: 'Senior Software Engineer',
    org: 'Smart Internet Lab, University of Bristol',
    orgUrl: 'https://www.bristol.ac.uk/smart',
    location: 'Remote',
    start: '2025-04',
    end: '2026-09',
    summary:
      "Built JOINER's on-prem multi-agent infrastructure assistant and the UKTIN AI Discovery Toolkit, an agentic RAG system for exploring UK telecoms data.",
    tags: ['LangGraph', 'FastAPI', 'vLLM', 'React', 'Gemini', 'Weaviate', 'Docker'],
    highlights: [
      {
        name: 'JOINER AI Assistant',
        blurb: 'On-prem multi-agent advisory system for a private research cloud.',
        points: [
          'Designed a LangGraph workflow that classifies each turn, collects project requirements one field at a time, checks real-time capacity and returns a structured infrastructure request to the host app.',
          'Built a FastAPI gateway to manage user auth, own conversation handles and connect the chat UI to the private backend runtime.',
          'Published the chat UI as a React package on a private GitHub registry that the host application mounts and proxies on its own origin.',
          'Served offline LLMs with vLLM behind an NGINX proxy; connected retrieval to a self-hosted knowledge base and live capacity to PRTG monitoring.',
          'Configured rate limits, conversation ownership, profile memory, instruction-leak guards, scaling and Alertmanager notifications.',
        ],
      },
      {
        name: 'UKTIN AI Discovery Toolkit',
        blurb: 'Agentic RAG system for exploring UK telecoms data.',
        points: [
          'Built RAG pipelines using Gemini models, Weaviate and hybrid search, integrating industry data sources for retrieval and conversational insights.',
          'Developed dynamic charts and interactive visualisations that adapt to search results and chat interactions.',
          'Deployed and monitored Docker-containerised services on self-managed bare-metal infrastructure.',
        ],
      },
    ],
  },
  {
    title: 'Software Engineer',
    org: 'Smart Internet Lab, University of Bristol',
    orgUrl: 'https://www.bristol.ac.uk/smart',
    location: 'Bristol, UK',
    start: '2022-01',
    end: '2025-03',
    summary:
      'Distributed data pipelines, a RAG API with a SvelteKit front end, and a decentralised real-time machine-to-machine messaging system.',
    tags: ['Python', 'FastAPI', 'LangChain', 'SvelteKit', 'AWS', 'Kubernetes', 'Helm'],
    highlights: [
      {
        points: [
          'Designed and optimised distributed Python data pipelines, automating extraction, processing and vector-database ingestion.',
          'Built a RAG API with Python, FastAPI and LangChain, and an AI-powered SvelteKit/TypeScript interface for semantic search, data visualisation and chat-based insights.',
          'Led development of a decentralised, real-time machine-to-machine system using Python, FastAPI and WebSockets.',
          'Deployed AWS services using S3, DynamoDB and ECS Fargate, reducing on-premises energy usage by 12%.',
          'Automated testing, builds and deployments with GitHub Actions, and streamlined Kubernetes deployments with Helm charts.',
        ],
      },
    ],
  },
];

export const publications = [
  {
    title: 'MAS-SRE: A Multi-Agent System for Security Requirements Engineering',
    authors: 'Savvas Mantzouranidis, Ricardo Britto',
    venue: 'PROMISE 2026, co-located with FSE 2026 · ACM',
    year: '2026',
    abstract:
      'Translating high-level business requirements into standards-grounded security requirements remains a persistent challenge in software engineering. Traditional Security Requirements Engineering (SRE) is often manual, error-prone, and too slow for modern development, creating a translation gap that can leave software vulnerable. This paper presents MAS-SRE, a multi-agent framework that automates the transformation of business requirements into traceable security requirements grounded in OWASP ASVS, NIST SP 800–53, and ISO 27001. MAS-SRE orchestrates 10 specialized agents across 4 workflow stages and combines STRIDE-based threat modelling with Retrieval-Augmented Generation (RAG) to produce standards-aligned outputs. Following the Design Science Research Process, the framework was evaluated on 14 industrial use cases through expert assessment by 15 software engineering practitioners and deterministic coverage and traceability metrics. MAS-SRE achieved 100% verification test coverage, 98.6% threat mapping coverage, 87.6% control mapping coverage, and about 40% lower processing time than sequential execution, while also receiving positive practitioner feedback on usefulness and adoption intent. These results indicate that MAS-SRE is a feasible approach for drafting standards-grounded, traceable security requirements.',
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1145/3803846.3807470' },
      { label: 'Code', href: 'https://github.com/SavvasMohito/mas-sre' },
    ] satisfies Link[],
  },
];

export const projects = [
  {
    name: 'Unboxing Specialist',
    href: 'https://unboxingspecialist.com/en',
    linkLabel: 'unboxingspecialist.com',
    description:
      'Daily discounts web app with price history, text search, filters, infinite scrolling, favourites and Google sign-in. A Python backend ingests the daily data; built with Docker and deployed to a VPS through CI/CD.',
    tags: ['SvelteKit', 'Python', 'Supabase', 'S3', 'Docker'],
  },
];

export const openSource: { repo: string; title: string; href: string; pr: string }[] = [
  { repo: 'langchain-ai/langchain', title: "Fix deprecation errors of pydantic's .dict()", pr: '#17404', href: 'https://github.com/langchain-ai/langchain/pull/17404' },
  { repo: 'langchain-ai/langsmith-sdk', title: 'Fix deprecation warning of .utcnow()', pr: '#418', href: 'https://github.com/langchain-ai/langsmith-sdk/pull/418' },
  { repo: 'weaviate/weaviate-python-client', title: 'Fix wrong reference target path', pr: '#705', href: 'https://github.com/weaviate/weaviate-python-client/pull/705' },
  { repo: 'ory/hydra', title: 'Scope type should be string instead of int', pr: '#3337', href: 'https://github.com/ory/hydra/pull/3337' },
  { repo: 'telefonicaid/fiware-cygnus', title: 'Handle Mongo hosts with or without port', pr: '#2221', href: 'https://github.com/telefonicaid/fiware-cygnus/pull/2221' },
  { repo: 'nodejs/nodejs.org', title: 'Add Greek language config', pr: '#6544', href: 'https://github.com/nodejs/nodejs.org/pull/6544' },
];

export const education = [
  {
    degree: 'MSc Software Engineering',
    school: 'Blekinge Institute of Technology',
    location: 'Sweden · Remote',
    start: '2024',
    end: '2026',
    description:
      'My Master’s studies in software engineering emphasised modern development processes, continuous improvement, and collaboration with emerging technologies. The curriculum ensured a holistic skill set, encompassing requirement engineering, testing, cloud computing, agile methodologies, machine learning, and software security. My thesis focused on the development of a multi-agent system for translating high-level system requirements into standards-based security specifications, splitting the workload across 10 different agents.',
    thesis: {
      title: 'A Multi-Agent Approach for a Security-Aware Translation of Software Business Requirements',
      href: 'https://bth.diva-portal.org/smash/record.jsf?pid=diva2:2047755',
    },
  },
  {
    degree: 'BSc Computer Science',
    school: 'International Hellenic University',
    location: 'Thessaloniki, Greece',
    start: '2017',
    end: '2021',
    description:
      'My bachelor’s studies encompassed a comprehensive curriculum in computer science and software development. The program provided a well-rounded understanding of diverse topics, from algorithms and object-oriented programming to creating dynamic interfaces, managing databases, implementing Scrum methodologies, exploring networking principles, delving into IoT applications, and emphasising the importance of security in the digital landscape. This education has equipped me with a versatile skill set to navigate the evolving field of technology.',
    thesis: {
      title: 'Study and development of authorization techniques for real-time IoT REST APIs',
      href: 'https://onedrive.live.com/redir?resid=785CF84F25DF54E4!1350&authkey=!AB44QQckz2iKxNI&ithint=file%2cpdf&e=yYkPl4',
    },
  },
];

export const skills: { group: string; items: string }[] = [
  { group: 'Gen AI', items: 'Agentic workflows, RAG, MCP, A2A, multimodal, prompt engineering, LangChain, LangGraph, CrewAI, vector DBs, voice AI' },
  { group: 'Languages', items: 'Python, TypeScript, Java, SQL, Bash' },
  { group: 'Backend', items: 'FastAPI, WebSockets, MongoDB, Redis, Git' },
  { group: 'Infra', items: 'Docker, Kubernetes, Helm, NGINX, CI/CD, Linux, Prometheus, Grafana' },
  { group: 'Cloud', items: 'AWS, GCP, Azure' },
  { group: 'Spoken', items: 'Greek (native), English (fluent, C2 certified)' },
];
