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
  heroSummary: "Vector AI Scholar and York University MSc (AI) graduate. I build production AI features, data pipelines, and backend systems, and test them before they reach users.",
  focus: "Applied AI • Data Engineering • Backend Systems",
  location: "Toronto, Ontario, Canada",
  email: "iampatelom@gmail.com",
  phone: "+1 437-212-3702",
  resumePath: "/assets/Om_Resume.pdf?v=2026-12-05",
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
  { category: "Languages", items: "Python, SQL, TypeScript, JavaScript" },
  {
    category: "AI & ML",
    items: "PyTorch, scikit-learn, Hugging Face, Pandas, NumPy, LLM APIs (Anthropic, OpenAI, Gemini), RAG, model evaluation"
  },
  {
    category: "Data & Backend",
    items: "PostgreSQL, Supabase, DuckDB, Parquet, MongoDB, FastAPI, Flask, Next.js, ETL pipelines"
  },
  {
    category: "Engineering",
    items: "Docker, GitHub Actions, Vitest, Playwright, Sentry, Vercel, Cloudflare Workers, Git"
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
    organization: "BarLens (1Pour), Toronto · Co-op Jun - Aug 2026; contract Sep - Nov 2026",
    description: "Built and maintained a production bar-inventory app (Next.js, Supabase PostgreSQL) live at two pilot locations; authored 171 of 185 merged PRs.",
    period: "Jun 2026 - Nov 2026",
    bullets: [
      "Built and maintained a production bar-inventory app (Next.js, Supabase PostgreSQL) live at two pilot locations; authored 171 of 185 merged pull requests.",
      "Integrated Gemini vision with a fallback path and guardrails to suggest bottle readings; staff confirm each reading before stock counts change.",
      "Automated POS sales intake from emailed PDF and CSV reports into normalized records for daily variance reconciliation; evolved the schema through 290 migrations.",
      "Shipped with 1,228 unit-test files, 25 Playwright end-to-end suites, CI, and Sentry; fixed a 35-minute production database hang by spreading scheduled jobs and bounding reads (7 PRs)."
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
    organization: "Zaza Technology (Sharperly, now Uarra), Remote · Full-time (final-semester internship Jan - May 2025)",
    description: "Built Python/Pandas ETL pipelines into PostgreSQL and split Flask services into Dockerized components on Render, cutting route latency 30-40% (1 s to 600 ms).",
    period: "Aug 2024 - Aug 2025",
    bullets: [
      "Built Python and Pandas ETL pipelines to parse API logs and load request, route, and usage data into a PostgreSQL analytics database for product dashboards.",
      "Split Flask services into Dockerized components on Render; reduced route latency by 30-40% (about 1 s to 600 ms) with over 94% success at 1,000 concurrent users in simulated load tests.",
      "Coordinated with backend and testing teams to monitor API behavior and validate aggregated outputs."
    ]
  },
  {
    title: "Data Science and ML Intern",
    organization: "Zaza Technology (Sharperly, now Uarra), Remote · Data Engineering team",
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
