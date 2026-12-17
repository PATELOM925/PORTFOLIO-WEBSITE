import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { SourceLink } from "@/components/ProjectLinkIcons";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { RichContent } from "@/components/RichContent";
import { TagBadge } from "@/components/TagBadge";
import { VideoEmbed } from "@/components/VideoEmbed";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const projects = await getAllProjects(true);
  return projects.map((project) => ({ slug: project.frontmatter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return pageMetadata({ title: project.frontmatter.title, description: project.frontmatter.preview, path: `/projects/${project.frontmatter.slug}` });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const { frontmatter, content } = project;

  return (
    <Layout>
      <main className="container page-spacing detail-page">
        <p className="eyebrow">
          {frontmatter.category || "Project"} · {frontmatter.date.slice(0, 4)}
          {frontmatter.highlight ? <span className="highlight-badge">{frontmatter.highlight}</span> : null}
        </p>
        <h1>{frontmatter.title}</h1>
        <p className="lead">{frontmatter.preview}</p>
        <div className="tag-row detail-tags">
          {frontmatter.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <div className="project-links detail-links">
          {frontmatter.github ? (
            <SourceLink href={`/go/project/${frontmatter.slug}/github`} label={`View ${frontmatter.title} source on GitHub`} />
          ) : null}
          {frontmatter.demoUrl ? (
            <a href={`/go/project/${frontmatter.slug}/demo`} target="_blank" rel="noreferrer">
              Live demo
            </a>
          ) : null}
          {frontmatter.websiteUrl ? (
            <a href={`/go/project/${frontmatter.slug}/website`} target="_blank" rel="noreferrer">
              Visit website
            </a>
          ) : null}
          {frontmatter.youtubeUrl ? (
            <a href={`/go/project/${frontmatter.slug}/youtube`} target="_blank" rel="noreferrer">
              Video
            </a>
          ) : null}
        </div>

        <div className="detail-grid">
          {frontmatter.problem ? (
            <article className="card detail-card">
              <h2>Problem</h2>
              <p>{frontmatter.problem}</p>
            </article>
          ) : null}
          {frontmatter.approach ? (
            <article className="card detail-card">
              <h2>Approach</h2>
              <p>{frontmatter.approach}</p>
            </article>
          ) : null}
          {frontmatter.result ? (
            <article className="card detail-card">
              <h2>Result</h2>
              <p>{frontmatter.result}</p>
            </article>
          ) : null}
        </div>

        {frontmatter.pipeline?.length ? <PipelineDiagram steps={frontmatter.pipeline} /> : null}

        {frontmatter.youtubeUrl ? <VideoEmbed url={frontmatter.youtubeUrl} title={`${frontmatter.title}: demo video`} /> : null}

        <article className="card markdown-shell">
          <RichContent content={content} />
        </article>

        <Link href="/projects" className="text-link back-link">
          Back to projects
        </Link>
      </main>
    </Layout>
  );
}
