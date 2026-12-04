"use client";

import { Chevron } from "@/components/Chevron";
import Image from "next/image";
import { SourceLink, WorkflowIcon } from "@/components/ProjectLinkIcons";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProjectFrontmatter } from "@/types/content";

export function SelectedProjects({ projects }: { projects: ProjectFrontmatter[] }) {
  const [index, setIndex] = useState(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  if (!projects.length) return null;
  const go = (next: number) => setIndex(Math.max(0, Math.min(projects.length - 1, next)));

  return (
    <div className="project-showcase" role="region" aria-roledescription="carousel" aria-label="Selected projects" tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          go(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onPointerDown={(event) => { pointer.current = { x: event.clientX, y: event.clientY }; }}
      onPointerCancel={() => { pointer.current = null; }}
      onPointerUp={(event) => {
        const start = pointer.current;
        pointer.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(event.clientY - start.y)) go(index + (dx < 0 ? 1 : -1));
      }}>
      {projects.map((project, i) => {
        const details = `/projects/${project.slug}`;
        const target = project.demoUrl ? `/go/project/${project.slug}/demo` : details;
        const isDemo = project.slug === "remote-codex-control";
        const isWebsite = project.slug === "pdot";
        const screenshot = project.slug === "ttc-interactive-dashboard" || isDemo || isWebsite;
        return (
          <article key={project.slug} className="card project-spotlight" hidden={i !== index} aria-label={`${i + 1} of ${projects.length}: ${project.title}`}>
            <a href={target} className="showcase-visual" aria-label={`${project.demoUrl ? "Open demo for" : "Explore"} ${project.title}`} target={project.demoUrl ? "_blank" : undefined} rel={project.demoUrl ? "noreferrer" : undefined}>
              {project.thumbnail ? <Image src={project.thumbnail} alt={`${project.title} ${screenshot ? "website screenshot" : "workflow illustration"}`} width={1200} height={760} sizes="(max-width: 760px) 100vw, 60vw" unoptimized loading={i === 0 ? "eager" : "lazy"} /> : null}
              <span className="showcase-visual-label">{isDemo ? "Simulated demo" : isWebsite ? "Website preview" : screenshot ? "Dashboard preview" : "Workflow"}</span>
            </a>
            <div className="showcase-copy">
              <p className="project-meta">{project.category} · {project.date.slice(0, 4)}</p>
              <h3><Link href={details}>{project.title}</Link></h3>
              <p>{project.preview}</p>
              <div className="showcase-links">
                {project.demoUrl ? <a href={target} className="btn btn-primary" target="_blank" rel="noreferrer">{isDemo ? "Open demo" : "Try it live"}</a> : null}
                <Link href={details} className="workflow-link"><WorkflowIcon /> How it works</Link>
                {project.github ? <SourceLink href={`/go/project/${project.slug}/github`} label={`View ${project.title} source on GitHub`} /> : null}
              </div>
            </div>
          </article>
        );
      })}
      <div className="showcase-footer">
        <div className="showcase-pagination" aria-label="Choose a project">
          {projects.map((project, i) => <button type="button" key={project.slug} aria-label={`Show ${project.title}`} aria-pressed={index === i} className={index === i ? "is-active" : ""} onClick={() => go(i)}>{String(i + 1).padStart(2, "0")}</button>)}
        </div>
        <p className="sr-only" aria-live="polite">
          {index + 1} of {projects.length}: {projects[index].title}
        </p>
        <div className="showcase-arrows">
          <button type="button" className="carousel-arrow" aria-label="Previous project" disabled={index === 0} onClick={() => go(index - 1)}><Chevron direction="left" /></button>
          <button type="button" className="carousel-arrow" aria-label="Next project" disabled={index === projects.length - 1} onClick={() => go(index + 1)}><Chevron direction="right" /></button>
        </div>
      </div>
    </div>
  );
}
