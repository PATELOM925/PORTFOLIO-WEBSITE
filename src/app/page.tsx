import Image from "next/image";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { DisclosureSection } from "@/components/DisclosureSection";
import { SourceLink } from "@/components/ProjectLinkIcons";
import { SkillsExplorer } from "@/components/SkillsExplorer";
import { ContactForm } from "@/components/ContactForm";
import { Layout } from "@/components/Layout";
import { SelectedProjects } from "@/components/SelectedProjects";
import { RecruiterAssistant } from "@/components/RecruiterAssistant";
import { Section } from "@/components/Section";
import { TimelineItem } from "@/components/TimelineItem";
import {
  certifications,
  education,
  extracurriculars,
  industryExperience,
  researchEntries,
  siteConfig,
  skills,
  socialLinks
} from "@/config/site";
import { getAllProjects, getLatestBlogPosts } from "@/lib/content";
import { jsonLdHtml, personJsonLd } from "@/lib/seo";

const roleLine = "AI Engineer • ML • Data Science";

const skillExamples = {
  "Languages": { title: "TTC Pulse", href: "/projects/ttc-interactive-dashboard", description: "Processed transit records and built an interactive dashboard to explore delays." },
  "ML/NLP & LLM": { title: "Gujarati Sentiment Research", href: "#research-low-resource-gujarati-sentiment", description: "Evaluated sentiment models on native Gujarati text and traced errors to mistranslation and negation." },
  "Agents & Applied AI": { title: "PDot", href: "/projects/pdot", description: "Connected an AI assistant to read-only tools and checked for changes to their schemas." },
  "Robotics & Computer Vision": { title: "GreenArm", href: "/projects/greenarm-vision-guided-waste-sorting", description: "Mapped camera detections to robot coordinates for waste sorting." },
  "Data Engineering & Backend": { title: "TTC Pulse Data Pipeline", href: "/projects/ttc-interactive-dashboard", description: "Turned raw transit records into route, station and time summaries." },
  "Product, Deployment & Tooling": { title: "TTC Pulse Live Dashboard", href: "/demos/ttc-pulse", description: "Published an interactive dashboard for riders, with live alerts and vehicle positions." },
} satisfies Record<string, { title: string; href: string; description: string }>;

const skillAreas = skills.map(({ category, items }) => ({
  label: category,
  tools: items,
  example: skillExamples[category],
}));

export default async function HomePage() {
  const [allProjects, latestPosts] = await Promise.all([
    getAllProjects(),
    getLatestBlogPosts(4)
  ]);

  const selectedSlugs = [
    "ttc-interactive-dashboard", "pdot", "synapse-ai",
    "remote-codex-control", "pmml-traffic-anomaly-detection", "legal-clarity"
  ];
  const selectedProjects = selectedSlugs.flatMap((slug) =>
    allProjects.filter((project) => project.frontmatter.slug === slug)
  );

  return (
    <Layout roleLine={roleLine}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(personJsonLd())} />
      <div className="container">
        <section className="hero home-intro animate-rise" id="about">
          <div className="hero-copy">
            <p className="eyebrow">{siteConfig.location}</p>
            <div className="hero-title-wrap">
              <h1>{siteConfig.name}</h1>
            </div>
            <p className="home-role">{roleLine}</p>
            <div className="hero-cta">
              <a href="/go/resume" aria-label="Download résumé" className="btn btn-primary" target="_blank" rel="noreferrer">
                Résumé
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact
              </a>
              <Link href="#projects" className="btn btn-secondary">
                Projects
              </Link>
            </div>
            <div className="social-row">
              {socialLinks.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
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

        <Section id="projects" title="Selected Projects" action={<Link href="/projects" className="text-link">All projects</Link>}>
          <SelectedProjects projects={selectedProjects.map((project) => project.frontmatter)} />
        </Section>

        <Section id="experience" title="Industry Experience">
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
          <div className="timeline-grid">
            {education.map((item) => (
              <article key={item.degree} className="timeline-item">
                <div className="timeline-top">
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </div>
                <p className="timeline-period">{item.period}</p>
                <p>
                  <strong>GPA:</strong> {item.gpa}
                </p>
                {item.note ? <p>{item.note}</p> : null}
                <p>
                  <strong>Relevant coursework:</strong> {item.relevantCoursework}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="research" title="Research & Publications">
          <div className="timeline-grid">
            {researchEntries.map((item) => (
              <TimelineItem
                key={item.slug}
                id={`research-${item.slug}`}
                title={item.title}
                meta={item.role}
                period={item.period}
                description={item.description}
                bullets={item.bullets}
              >
                {item.codeUrl || item.publicationUrl ? (
                  <div className="project-links">
                    {item.codeUrl ? (
                      <SourceLink href={`/go/research/${item.slug}/code`} label={`View ${item.title} source on GitHub`} />
                    ) : null}
                    {item.publicationUrl ? (
                      <a href={`/go/research/${item.slug}/publication`} target="_blank" rel="noreferrer">
                        Publication
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </TimelineItem>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <SkillsExplorer areas={skillAreas} />
        </Section>

        <Section id="blog" title="Blog">
          <div className="card-grid">
            {latestPosts.map((post) => (
              <BlogCard key={post.frontmatter.slug} post={post.frontmatter} />
            ))}
          </div>
          <div className="inline-actions">
            <Link href="/blog" className="text-link">
              Read more insights
            </Link>
          </div>
        </Section>

        <Section id="fit-check" title="Role Fit Check">
          <RecruiterAssistant />
        </Section>

        <DisclosureSection id="certifications" title="Certifications" hint={`${certifications.length} credentials`}>
          <ul className="disclosure-list">
            {certifications.map((item) => (
              <li key={item.label}>
                <a href={item.url} target="_blank" rel="noreferrer" className="text-link">{item.label}</a>
              </li>
            ))}
          </ul>
        </DisclosureSection>

        <DisclosureSection id="extracurricular" title="Extracurriculars" hint="Hackathons, mentoring and volunteering">
          <ul className="disclosure-list">
            {extracurriculars.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                {item.period ? <small>{item.period}</small> : null}
              </li>
            ))}
          </ul>
        </DisclosureSection>

        <DisclosureSection id="contact" title="Contact" hint="Email, phone or message">
          <p className="contact-details">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <span aria-hidden="true"> • </span>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
          </p>
          <ContactForm formspreeId={siteConfig.formspreeId} />
        </DisclosureSection>
      </div>
    </Layout>
  );
}
