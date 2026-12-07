import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { DisclosureSection } from "@/components/DisclosureSection";
import { Layout } from "@/components/Layout";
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

const FEATURED_SLUGS = ["ttc-interactive-dashboard", "pdot", "remote-codex-control"] as const;

export default async function HomePage() {
  const allProjects = await getAllProjects();
  const selectedProjects = FEATURED_SLUGS.flatMap((slug) =>
    allProjects.filter((project) => project.frontmatter.slug === slug)
  );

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
          title="Selected Projects"
          action={<Link href="/projects" className="text-link">All projects</Link>}
        >
          <SelectedProjects projects={selectedProjects.map((project) => project.frontmatter)} />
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
