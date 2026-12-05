import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { DisclosureSection } from "@/components/DisclosureSection";
import { Layout } from "@/components/Layout";
import { SourceLink } from "@/components/ProjectLinkIcons";
import { Section } from "@/components/Section";
import { TimelineItem } from "@/components/TimelineItem";
import {
  education,
  industryExperience,
  siteConfig,
  skills,
  socialLinks
} from "@/config/site";
import { jsonLdHtml, personJsonLd } from "@/lib/seo";

const proofProjects = [
  {
    title: "TTC Pulse",
    meta: "Data Engineering · Applied AI · Live",
    summary:
      "DuckDB and Parquet pipeline over 1,111,831 Toronto transit delay events (8 gold marts) with small-sample score adjustment, live TTC alerts, and a grounded multi-model Ask chat on Cloudflare Workers.",
    primary: { label: "Open Live Demo", href: "/demos/ttc-pulse", external: false },
    secondary: { label: "How it works", href: "/projects/ttc-interactive-dashboard" },
    github: "/go/project/ttc-interactive-dashboard/github"
  },
  {
    title: "P-Dot",
    meta: "Applied AI · Live since Oct 2026",
    summary:
      "AI assistant with OAuth PKCE, hash-pinned read-only MCP tool schemas, pgvector memory, and four Nemotron model tiers. Authored 538 of 554 commits with 121 test files.",
    primary: { label: "Try it live", href: "/go/project/pdot/demo", external: true },
    secondary: { label: "How it works", href: "/projects/pdot" },
    github: "/go/project/pdot/github"
  },
  {
    title: "BarLens (1Pour)",
    meta: "Production App · Jun - Nov 2026",
    summary:
      "Production hospitality inventory app (Next.js, Supabase PostgreSQL) live at two pilot locations. Authored 171 of 185 merged PRs across 290 migrations, 1,228 unit-test files, and 25 Playwright suites, with Gemini vision and human confirmation.",
    primary: { label: "Role details", href: "#experience", external: false }
  }
];

export default function HomePage() {
  return (
    <Layout roleLine={siteConfig.heroTagline} showAssistant={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(personJsonLd())} />
      <div className="container">
        <section className="hero home-intro animate-rise" id="about">
          <div className="hero-copy">
            <p className="eyebrow">{siteConfig.location}</p>
            <div className="hero-title-wrap">
              <h1>{siteConfig.name}</h1>
            </div>
            <p className="home-role">{siteConfig.heroTagline}</p>
            <p className="home-summary">{siteConfig.heroSummary}</p>
            <div className="hero-cta">
              <a href="/go/resume" aria-label="Open Resume PDF" className="btn btn-primary" target="_blank" rel="noreferrer">
                Resume (PDF)
              </a>
              <Link href="/demos/ttc-pulse" className="btn btn-secondary">
                Live Demos
              </Link>
              <a href="https://github.com/PATELOM925" className="btn btn-secondary" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/om-m-patel" className="btn btn-secondary" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-image-wrap">
            <Image
              src={siteConfig.profileImage}
              alt="Portrait of Om Patel"
              width={580}
              height={580}
              priority
              className="hero-image"
            />
          </div>
        </section>

        <p className="home-availability">Open to full-time roles in Canada.</p>

        <Section
          id="projects"
          title="Proof Projects"
          action={<Link href="/projects" className="text-link">All projects</Link>}
        >
          <div className="proof-grid">
            {proofProjects.map((project) => (
              <article key={project.title} className="card proof-card">
                <p className="project-meta">{project.meta}</p>
                <h3>{project.title}</h3>
                <p className="proof-summary">{project.summary}</p>
                <div className="showcase-links">
                  {project.primary.external ? (
                    <a href={project.primary.href} className="btn btn-primary" target="_blank" rel="noreferrer">
                      {project.primary.label}
                    </a>
                  ) : (
                    <Link href={project.primary.href} className="btn btn-primary">
                      {project.primary.label}
                    </Link>
                  )}
                  {project.secondary ? (
                    <Link href={project.secondary.href} className="text-link">
                      {project.secondary.label}
                    </Link>
                  ) : null}
                  {project.github ? (
                    <SourceLink href={project.github} label={`View ${project.title} source on GitHub`} />
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="timeline-grid">
            {industryExperience.map((item) => (
              <TimelineItem
                key={item.title + item.period}
                title={item.title}
                meta={item.organization}
                period={item.period}
                description={item.description}
                bullets={item.bullets}
                researchSlug={item.researchSlug}
              />
            ))}
          </div>
        </Section>

        <Section id="education" title="Education & Skills">
          <div className="timeline-grid">
            {education.map((item) => (
              <article key={item.degree} className="timeline-item">
                <div className="timeline-top">
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </div>
                <p className="timeline-period">{item.period}</p>
                {item.gpa ? (
                  <p>
                    <strong>GPA:</strong> {item.gpa}
                  </p>
                ) : null}
                {item.note ? <p>{item.note}</p> : null}
              </article>
            ))}
          </div>
          <dl className="skills-compact">
            {skills.map((group) => (
              <div key={group.category} className="skills-compact-row">
                <dt>{group.category}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <DisclosureSection id="contact" title="Contact" hint="Email, phone, or message">
          <p className="contact-details">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <span aria-hidden="true"> • </span>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
          </p>
          <div className="social-row">
            {socialLinks.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
            <Link href="/projects">All projects</Link>
            <Link href="/blog">Writing &amp; Blog</Link>
            <Link href="/demos/ttc-pulse">TTC Pulse Demo</Link>
          </div>
          <ContactForm formspreeId={siteConfig.formspreeId} />
        </DisclosureSection>
      </div>
    </Layout>
  );
}
