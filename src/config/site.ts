import {
  CredentialEntry,
  EducationEntry,
  ExperienceEntry,
  ExtracurricularEntry,
  ResearchEntry,
  SkillGroup
} from "@/types/content";

export const siteConfig = {
  name: "Om M. Patel",
  shortName: "Om Patel",
  title: "Om Patel | Applied AI and Data Engineering",
  description: "Vector AI Scholar and York University MSc (AI) graduate. I build production AI features, data pipelines, and backend systems.",
  role: "Applied AI Engineer",
  heroTagline: "Applied AI & Data Engineering",
  heroSummary: "I turn messy data and unreliable models into software people use: public transit analytics, privacy-first AI assistants, and live hospitality tools. MSc in AI (York), Vector AI Scholar.",
  focus: "Applied AI • Data Engineering • Backend Systems",
  location: "Toronto, Ontario, Canada",
  email: "iampatelom@gmail.com",
  phone: "+1 437-212-3702",
  resumePath: "/assets/Om_Resume.pdf?v=2026-12-17",
  profileImage: "/assets/profile-photo.jpg",
  logoPath: "/assets/om-monogram.svg",
  formspreeId: (((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env) || {})["NEXT_PUBLIC_FORMSPREE_ID"] || "xnnjbpve",
  siteUrl: (((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env) || {})["NEXT_PUBLIC_SITE_URL"] || "https://iampatelom.com",
  analyticsToken: (((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env) || {})["NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN"] || ""
};

export const navigation = [
  { label: "Projects", href: "/#projects", sectionId: "projects", routePrefix: "/projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Education", href: "/#education", sectionId: "education" },
  { label: "Blog", href: "/blog", routePrefix: "/blog" },
  { label: "Contact", href: "/#contact", sectionId: "contact" }
] as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/PATELOM925" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/om-m-patel" },
  { label: "Kaggle", href: "https://www.kaggle.com/iamommpatel" },
  { label: "Email", href: "mailto:iampatelom@gmail.com" }
];

export const skills = [
  { category: "Languages", items: "Python, SQL, TypeScript, JavaScript, Java" },
  {
    category: "AI & ML",
    items: "PyTorch, scikit-learn, Hugging Face, Pandas, NumPy, LLM APIs (Anthropic, OpenAI, Gemini), MCP, RAG, QLoRA, model evaluation"
  },
  {
    category: "Data & Backend",
    items: "PostgreSQL, pgvector, Supabase, DuckDB, Parquet, MongoDB, Redis, FastAPI, Flask, Next.js, Airflow, ETL pipelines"
  },
  {
    category: "Cloud & Engineering",
    items: "AWS, GCP, Cloudflare Workers, Vercel, Docker, GitHub Actions (CI/CD), Vitest, Playwright, Sentry, Git"
  }
] as const satisfies readonly SkillGroup[];

export const education: EducationEntry[] = [
  {
    degree: "MSc in Computer Science, Specialization in Artificial Intelligence",
    school: "York University, Toronto, Canada",
    period: "Sep 2025 - Aug 2026",
    note: "Vector Scholarship in AI ($17,500 entrance award) · Supervisor: Dr. Aijun An",
    relevantCoursework: "Probabilistic Models and Machine Learning, Machine Learning Theory, Data Mining, Fairness and Bias in AI, Data Analytics and Visualization, Robotics"
  },
  {
    degree: "BTech in Computer Engineering",
    school: "Pandit Deendayal Energy University, Gandhinagar, India",
    period: "Nov 2021 - May 2025",
    gpa: "3.47/4",
    relevantCoursework: "Computer Vision, Pattern Recognition, Information Retrieval, Natural Language Processing, Big Data Analytics"
  }
];

const gujaratiSentimentResearch: ResearchEntry = {
  slug: "low-resource-gujarati-sentiment",
  description: "Measured how translation changes Gujarati sentiment labels and evaluated models on native Gujarati text.",
  title: "Sentiment Detection and Cross-Lingual Preservation",
  role: "Research Assistant under Prof. Uyen T. Nguyen (York University) · Manuscript in preparation",
  period: "Mar 2026 - Aug 2026",
  bullets: [
    "Built a Gujarati sentiment-analysis pipeline across translated SST-2 and native GSAC data to evaluate polarity preservation.",
    "Fine-tuned MuRIL with a 2,908-entry lexicon to weighted F1 0.804 versus 0.70 for TF-IDF + SVM on a disjoint 250-row native test set (single run).",
    "Traced model failures to negation, mistranslation, and polarity shifts to guide follow-up experiments."
  ]
};

export const researchEntries: ResearchEntry[] = [
  gujaratiSentimentResearch,
  {
    slug: "llms-for-optimization",
    description: "Fine-tuned Llama for job-shop scheduling and measured how graph prompts and data cleaning affect training.",
    title: "LLMs for Job-Shop Scheduling",
    role: "Course Research under Prof. Aijun An (York University)",
    period: "Sep 2025 - Dec 2025",
    bullets: [
      "Fine-tuned Llama 3.1 8B with 4-bit QLoRA (Unsloth) on an NVIDIA RTX A6000 using disjunctive graph prompts (PyTorch Geometric).",
      "Cleaned the STARJOB dataset (~130k to 9,525 usable instances), cutting fine-tuning runtime from 70h to 11.5h.",
      "Built a benchmark-to-graph prompt converter and traced generation failures to prompts exceeding the 4,096-token context window."
    ],
    codeUrl: "https://github.com/PATELOM925/LLMs-for-Optimization-Problems"
  },
  {
    slug: "sleep-stage-classification",
    description: "Reviewed more than 90 sleep staging studies and organized their signals, models, and evaluation methods.",
    title: "ADCIS 2024 (Springer): Automated Sleep Stage Classification Using Machine Intelligence Techniques",
    role: "Co-author",
    period: "Sep 2024 - Jul 2025",
    bullets: [
      "Surveyed 90+ automated sleep staging studies and organized EEG/ECG/EOG/EMG modalities into an end-to-end taxonomy.",
      "Consolidated classical ML and deep learning evaluation guidance around leakage, imbalance, and cross-subject generalization."
    ],
    codeUrl: "https://github.com/PATELOM925/Automated_Sleep_Staging_Techniques",
    publicationUrl: "https://www.researchgate.net/publication/394044040_Automated_Sleep_Stage_Classification_Using_Machine_Intelligence_Techniques_Physiological_Signals_Sleep_Data_Presentation_and_Models"
  }
];

export const industryExperience: ExperienceEntry[] = [
  {
    title: "Applied AI Engineer",
    organization: "BarLens, Toronto · Co-op Jun - Aug 2026 · Contract Sep - Nov 2026",
    description: "Built an AI-assisted hospitality-inventory application (Next.js, Supabase PostgreSQL) live at 20+ locations.",
    period: "Jun 2026 - Nov 2026",
    bullets: [
      "Built an automated POS email ingestion pipeline for EML, CSV, and PDF reports to feed a daily usage and variance ledger. Applied rule-based matching and routed ambiguous LLM mappings for human review so unverified suggestions could not change reported totals.",
      "Designed Supabase PostgreSQL audit schemas, location-scoped access controls, and scheduled checks to verify daily ledger integrity across 20+ live Ontario venues.",
      "Resolved a 35-minute production database hang by staggering scheduled ingestion and settlement jobs and limiting heavy PostgreSQL reads. Monitored production with Sentry.",
      "Reduced manual labeling effort by 64% by building a TypeScript and Next.js vision pipeline with model fallback, structured JSON outputs, spending controls, on-device barcode detection, and adaptive image compression."
    ]
  },
  {
    title: "Research Assistant",
    organization: "York University, Prof. Uyen T. Nguyen",
    description: "Built a Gujarati sentiment-analysis pipeline and raised weighted F1 from 0.70 (TF-IDF + SVM) to 0.804 (MuRIL + lexicon) on a 250-row native test set.",
    period: gujaratiSentimentResearch.period,
    bullets: gujaratiSentimentResearch.bullets,
    researchSlug: gujaratiSentimentResearch.slug
  },
  {
    title: "Data Engineer",
    organization: "Uarra, Nigeria (Remote) · Full-time",
    description: "Gave the product team route and usage analytics from raw API logs and cut route-request latency 30-40% (1 s to 600 ms) by splitting a monolithic service on AWS.",
    period: "Aug 2024 - Aug 2025",
    bullets: [
      "Built Python, SQL, and Airflow ETL pipelines that turned raw API logs into request, route, and usage data for product dashboards backed by PostgreSQL.",
      "Reduced route latency by 30-40% (about 1 s to 600 ms) by splitting a Flask service into Dockerized components on AWS. Achieved over 94% success at 10k+ concurrent users in simulated load tests.",
      "Coordinated with backend and testing teams to monitor API behavior and validate aggregated outputs."
    ]
  },
  {
    title: "Data Engineering Intern",
    organization: "Uarra, Nigeria (Remote)",
    description: "Built a local Python/Flask Plus Codes geocoding service, prepared versioned address datasets, and built Paystack payment flows.",
    period: "Mar 2024 - Jul 2024",
    bullets: [
      "Reduced dependence on paid mapping APIs with a local Python and Flask geocoding service resolving full and short Plus Codes.",
      "Prepared versioned address datasets for ML training.",
      "Built credit and Paystack payment flows with rate limiting and CSRF protection."
    ]
  }
];

export const certifications: CredentialEntry[] = [
  { label: "Generative AI with LLMs (Coursera)", url: "https://www.coursera.org/account/accomplishments/certificate/XGBDJAYXTEF7" },
  { label: "LangChain: Chat with your Data (Coursera Project)", url: "https://www.coursera.org/projects/langchain-chat-with-your-data-project?utm_source=link&utm_source=mobile&utm_medium=page_share&utm_content=lih&utm_campaign=card_button" },
  { label: "LLMs: RAG with LlamaIndex & Azure OpenAI (CredsVerse)", url: "https://credsverse.com/credentials/477d05ad-f429-46d3-94b7-2c7dc8695a52" },
  { label: "Applications of AI/ML in Biomedical Signal Processing & CV (PDEU)", url: "https://drive.google.com/file/d/18Sz-wRGKDv-6jrAU1IxtofAjchoHLu14/view?usp=sharing" },
  { label: "Understanding Incubation & Entrepreneurship (NPTEL)", url: "https://internalapp.nptel.ac.in/NOC/NOC24/SEM1/Ecertificates/107/noc24-de06/Course/NPTEL24DE06S55570004730616807.pdf" }
];

export const extracurriculars: ExtracurricularEntry[] = [
  { label: "Vector AI Scholarship Recipient, York University ($17,500 entrance award)", period: "May 2025" },
  { label: "AI/ML Mentor for 10+ students on projects including Autograder and Legal Clarity" },
  { label: "Volunteer, Vardaan Foundation: taught digital literacy to underprivileged students", period: "Jun 2022 - Jul 2022" }
];
