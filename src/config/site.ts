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
  title: "Om Patel | AI and Data Projects",
  description: "Vector AI Scholarship recipient and York University MSc graduate. I build AI tools, data pipelines and software. Explore my work and contributions.",
  role: "AI Engineer",
  focus: "LLM Systems • Machine Learning & Data Science • Data Engineering",
  location: "Toronto, Ontario, Canada",
  email: "iampatelom@gmail.com",
  phone: "+1 437-212-3702",
  resumePath: "/assets/Om_Resume.pdf?v=2026-11-19",
  profileImage: "/assets/profile-photo.jpg",
  logoPath: "/assets/om-monogram.svg",
  formspreeId: (((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env) || {})["NEXT_PUBLIC_FORMSPREE_ID"] || "xnnjbpve",
  siteUrl: (((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env) || {})["NEXT_PUBLIC_SITE_URL"] || "https://iampatelom.com",
  analyticsToken: (((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env) || {})["NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN"] || ""
};

// Primary items stay visible on tablets; secondary items move into "More" (tablet) or the menu sheet (phone).
export const navigation = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Education", href: "/#education", sectionId: "education", secondary: true },
  { label: "Research", href: "/#research", sectionId: "research" },
  { label: "Projects", href: "/#projects", sectionId: "projects", routePrefix: "/projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills", secondary: true },
  { label: "Blog", href: "/#blog", sectionId: "blog", routePrefix: "/blog" },
  { label: "Role Fit Check", href: "/#fit-check", sectionId: "fit-check", secondary: true },
  { label: "Certifications", href: "/#certifications", sectionId: "certifications", secondary: true },
  { label: "Extracurriculars", href: "/#extracurricular", sectionId: "extracurricular", secondary: true },
  { label: "Contact", href: "/#contact", sectionId: "contact" }
] as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/PATELOM925" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/om-m-patel" },
  { label: "Kaggle", href: "https://www.kaggle.com/iamommpatel" },
  { label: "X", href: "https://twitter.com/om_m_patel" },
  { label: "Email", href: "mailto:iampatelom@gmail.com" }
];

export const skills = [
  { category: "Languages", items: "TypeScript, Python, Java, SQL, JavaScript, Kotlin, HTML/CSS" },
  {
    category: "ML/NLP & LLM",
    items: "PyTorch, Pandas, NumPy, Scikit-learn, TensorFlow, Hugging Face Transformers, LangChain, LlamaIndex, FAISS, ChromaDB, RAG and evaluation pipelines"
  },
  {
    category: "Agents & Applied AI",
    items: "OpenAI SDK and Agents SDK, Google ADK, Gemini API, multi-agent workflows, MCP servers, human-in-the-loop review, structured prompting, LoRA/QLoRA fine-tuning"
  },
  {
    category: "Robotics & Computer Vision",
    items: "ROS2, OpenCV, YOLOv8, ArUco calibration, pixel-to-robot transforms, OCR with PyTesseract"
  },
  {
    category: "Data Engineering & Backend",
    items: "React, FastAPI, Flask, Next.js, Airflow, PostgreSQL, Supabase, Neo4j, Redis, MongoDB, SQLite, ChromaDB, GeoPandas, REST APIs, ETL pipelines"
  },
  {
    category: "Product, Deployment & Tooling",
    items: "Docker, CI/CD, GitHub, Jira, Vercel, GCP, Playwright, Sentry, Cloudflare, Postman, Azure, Render, Streamlit, Tableau, Power BI"
  }
] as const satisfies readonly SkillGroup[];

export const education: EducationEntry[] = [
  {
    degree: "Master of Science in Computer Science, Specialization in Artificial Intelligence",
    school: "York University, Toronto, Canada",
    period: "Sep 2025 - Aug 2026",
    gpa: "3.77/4",
    note: "Vector Scholarship in AI, Vector Institute ($17,500 merit award) · Supervisor: Dr. Aijun An",
    relevantCoursework: "Probabilistic Models and Machine Learning, Machine Learning Theory, Data Mining, Fairness and Bias in AI, Data Analytics and Visualization, Introduction to Robotics"
  },
  {
    degree: "Bachelor of Technology in Computer Engineering",
    school: "Pandit Deendayal Energy University, Gandhinagar, India",
    period: "Nov 2021 - May 2025",
    gpa: "3.47/4",
    relevantCoursework: "Computer Vision, Digital Image Processing, Pattern Recognition, Information Retrieval, Natural Language Processing, Big Data Analytics"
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
    "Raised weighted F1 from a 0.70 TF-IDF + SVM baseline to 0.804 with MuRIL and a 2,908-entry sentiment lexicon. The held-out native test set had 250 rows and stayed separate from training data.",
    "Traced model failures to negation, mistranslation and polarity shifts. Documented the limitations and next experiments for a manuscript in preparation."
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
      "Fine-tuned Llama 3.1 8B with 4-bit QLoRA (Unsloth) on an NVIDIA RTX A6000, in a graph-augmented pipeline that converts each instance into a disjunctive graph (PyTorch Geometric) serialized into the prompt.",
      "Pre-processed the noisy STARJOB dataset (~130k to 9,525 usable instances), cutting fine-tuning runtime from 70h to 11.5h.",
      "Built a benchmark-to-graph prompt converter and traced generation failures to prompts exceeding the 4,096-token context window."
    ],
    codeUrl: "https://github.com/PATELOM925/LLMs-for-Optimization-Problems"
  },
  {
    slug: "sleep-stage-classification",
    description: "Reviewed more than 90 sleep staging studies and organized their signals, models and evaluation methods.",
    title: "ADCIS 2024 (Springer): Automated Sleep Stage Classification Using Machine Intelligence Techniques",
    role: "Co-author",
    period: "Sep 2024 - Jul 2025",
    bullets: [
      "Surveyed 90+ automated sleep staging studies and organized signal modalities (EEG/ECG/EOG/EMG) and PSG data representations into an end-to-end taxonomy used for system design.",
      "Consolidated model families and evaluation practice (classical ML → deep learning) with reporting guidance around leakage, imbalance, and cross-subject generalization."
    ],
    codeUrl: "https://github.com/PATELOM925/Automated_Sleep_Staging_Techniques",
    publicationUrl: "https://www.researchgate.net/publication/394044040_Automated_Sleep_Stage_Classification_Using_Machine_Intelligence_Techniques_Physiological_Signals_Sleep_Data_Presentation_and_Models"
  }
];

export const industryExperience: ExperienceEntry[] = [
  {
    title: "Applied AI Engineer",
    organization: "Barlens, Toronto",
    description: "Built AI-assisted inventory workflows used at 20+ hospitality locations. Co-op: Jun - Aug 2026. Continued project development: Sep - Nov 2026.",
    period: "Jun 2026 - Nov 2026",
    bullets: [
      "Co-op: Jun - Aug 2026. Continued project development: Sep - Nov 2026.",
      "Built an end-to-end inventory application actively used at 20+ hospitality locations. It connects stock capture, sales imports and variance reporting so staff can record inventory and owners can investigate discrepancies.",
      "Integrated vision APIs into Next.js to detect and suggest object labels, reducing manual work by 64%. Automated LangSmith evaluation pipelines and human review to audit extraction quality and reconcile POS records.",
      "Built an email ingestion pipeline to normalize POS reports in EML, CSV and PDF formats for inventory reconciliation and owner reporting.",
      "Built staff capture and owner review workflows with Supabase PostgreSQL, location-scoped records and private media. Provided a manual path when automated capture failed.",
      "Diagnosed and fixed a 15-minute production outage caused by a database hang. Spread scheduled jobs and bounded heavy reads."
    ]
  },
  {
    title: "Research Assistant",
    organization: "York University, Toronto",
    description: "Built a Gujarati sentiment analysis pipeline and measured how translation changes sentiment labels.",
    period: gujaratiSentimentResearch.period,
    bullets: gujaratiSentimentResearch.bullets,
    researchSlug: gujaratiSentimentResearch.slug
  },
  {
    title: "Data Engineer",
    organization: "Sharperly (now Uarra), Nigeria (Remote) | Full-time",
    description: "Built data pipelines and usage dashboards, improved route-request performance and supported the deployed product.",
    period: "Aug 2024 - Aug 2025",
    bullets: [
      "Gave the product team usage and route analytics through Python ETL pipelines that turned raw API logs into a PostgreSQL analytics database behind dashboards.",
      "Made route requests 40% faster, from about 1 s to 600 ms, by splitting a monolithic Flask service into Dockerized components. Simulated load tests achieved over 94% success at 10k concurrent users.",
      "Coordinated with backend and ML teams to monitor API behavior and support iterative post-deployment improvements."
    ]
  },
  {
    title: "Data Science Intern",
    organization: "Sharperly (now Uarra), Nigeria (Remote) | Internship",
    description: "Built a local geocoding service, prepared address datasets and developed payment workflows.",
    period: "Mar 2024 - Jul 2024",
    bullets: [
      "Reduced dependence on paid mapping APIs with a local Python and Flask geocoding service that resolves full and short Plus Codes.",
      "Scraped and pre-processed 20k+ addresses to create training datasets, producing versioned datasets for ML training.",
      "Built credit and Paystack payment flows for users to fund and spend account balances. Added rate limiting and CSRF protection, then deployed with Docker on AWS."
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
  { label: "Winner, AgentShyft Hackathon - built Synapse AI with teacher-orchestrated learning workflows", period: "May 2026" },
  { label: "Vector AI Scholarship Recipient, York University", period: "May 2025" },
  { label: "Top-10 rank in Indian weather prediction at Kaggle ML Olympiad", period: "Apr 2024 - May 2024" },
  { label: "AI/ML Mentor for 10+ students on projects including Autograder and Legal Clarity" },
  { label: "Volunteer, Vardaan Foundation: taught digital literacy to underprivileged students", period: "Jun 2022 - Jul 2022" }
];
