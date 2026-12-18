import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { DisclosureSection } from "@/components/DisclosureSection";
import { Layout } from "@/components/Layout";
import {
  GitHubIcon,
  GmailIcon,
  KaggleIcon,
  LinkedInIcon,
  ResumePdfIcon
} from "@/components/ProjectLinkIcons";
import { Section } from "@/components/Section";
import { SelectedProjects } from "@/components/SelectedProjects";
import { TimelineItem } from "@/components/TimelineItem";
import {
  education,
  industryExperience,
  siteConfig,
  skills,
  socialLinks
} from "@/config/site";
import { getAllProjects } from "@/lib/content";
import { jsonLdHtml, personJsonLd } from "@/lib/seo";

const SELECTED_PROJECTS = [
  {
    slug: "ttc-interactive-dashboard",
    summary: "Helps Toronto riders see where and when buses, subways, and streetcars were delayed. Explore 1.1 million delay records, see the reported causes, and check current TTC alerts."
  },
  {
    slug: "pdot",
    summary: "Find answers across your documents, tasks, and project notes in one place. PDot connects to your apps with read-only access."
  },
  {
    slug: "remote-codex-control",
    summary: "Keep control of your coding agent when you step away from your desk. Review requests from your phone and decide which actions to approve, redirect, or stop."
  },
  {
    slug: "synapse-ai",
    summary: "Study from your own course materials with tailored notes, flashcards, and quizzes. Teachers can review the study materials and see where students need more help."
  }
] as const;

export default async function HomePage() {
  const allProjects = await getAllProjects();
  const selectedProjects = SELECTED_PROJECTS.flatMap(({ slug, summary }) => {
    const project = allProjects.find(({ frontmatter }) => frontmatter.slug === slug);
    return project ? [{ ...project.frontmatter, preview: summary }] : [];
  });

  return (
    <Layout roleLine={siteConfig.heroTagline} showAssistant={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(personJsonLd())} />
      <div className="container">
        <section className="hero home-intro animate-rise" id="about">
          <div className="hero-copy">
            <div className="hero-name-row">
              <div className="hero-title-wrap">
                <h1>{siteConfig.name}</h1>
              </div>
              <div className="hero-cta">
                <a href="/go/resume" aria-label="Open Resume PDF" className="btn btn-primary hero-action-btn" target="_blank" rel="noreferrer">
                  <ResumePdfIcon />
                  <span>Resume (PDF)</span>
                </a>
                <div className="hero-social-icons" aria-label="Profiles and contact">
                  <a href={`mailto:${siteConfig.email}`} className="social-icon-btn" aria-label="Email Om via Gmail" title="Gmail">
                    <GmailIcon />
                  </a>
                  <a href="https://github.com/PATELOM925" className="social-icon-btn" aria-label="GitHub" title="GitHub" target="_blank" rel="noreferrer">
                    <GitHubIcon size={17} />
                  </a>
                  <a href="https://www.linkedin.com/in/om-m-patel" className="social-icon-btn" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer">
                    <LinkedInIcon />
                  </a>
                  <a href="https://www.kaggle.com/iamommpatel" className="social-icon-btn" aria-label="Kaggle" title="Kaggle" target="_blank" rel="noreferrer">
                    <KaggleIcon />
                  </a>
                </div>
              </div>
            </div>
            <p className="home-role">
              {siteConfig.heroTagline}
              <span aria-hidden="true"> · </span>
              <span className="home-avail-inline">Toronto, ON · Open to full-time roles in Canada</span>
            </p>
            <p className="home-summary">
              I turn messy data and unreliable models into software people use: public transit analytics,
              privacy-first AI assistants, and live hospitality tools.{" "}
              <span className="hero-credential">MSc in AI (York)</span>,{" "}
              <span className="hero-credential">Vector AI Scholar</span>.
            </p>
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

        <Section
          id="projects"
          title="Selected Projects"
          action={<Link href="/projects" className="text-link">All projects</Link>}
        >
          <SelectedProjects
            projects={selectedProjects}
            totalProjects={allProjects.length}
          />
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

        <Section id="education" title="Education">
          <div className="edu-list">
            {education.map((item) => (
              <article key={item.degree} className="edu-row">
                <div className="edu-head">
                  <h3 className="edu-title">
                    <span>{item.degree}</span>
                    <span className="edu-sep" aria-hidden="true">, </span>
                    <span className="edu-school">{item.school}</span>
                  </h3>
                  <span className="edu-period">{item.period}</span>
                </div>
                {item.note || item.gpa ? (
                  <p className="edu-sub">
                    {[item.note, item.gpa ? `GPA: ${item.gpa}` : null].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="skills-list">
            {skills.map((group) => (
              <div key={group.category} className="skills-row">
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
