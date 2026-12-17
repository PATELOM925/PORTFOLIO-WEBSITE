"use client";

import { Chevron } from "@/components/Chevron";
import Image from "next/image";
import { SourceLink, WorkflowIcon } from "@/components/ProjectLinkIcons";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProjectFrontmatter } from "@/types/content";

export function SelectedProjects({
  projects,
  totalProjects
}: {
  projects: ProjectFrontmatter[];
  totalProjects?: number;
}) {
  const [index, setIndex] = useState(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  if (!projects.length) return null;
  const totalSlides = projects.length + 1;
  const go = (next: number) => setIndex(Math.max(0, Math.min(totalSlides - 1, next)));
  const countLabel = totalProjects ?? projects.length;
  const activeTitle = index < projects.length ? projects[index].title : "All Projects";

  return (
    <div
      className="project-showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          go(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onPointerDown={(event) => {
        pointer.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerCancel={() => {
        pointer.current = null;
      }}
      onPointerUp={(event) => {
        const start = pointer.current;
        pointer.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(event.clientY - start.y)) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {projects.map((project, i) => {
        const details = `/projects/${project.slug}`;
        const website = project.websiteUrl ? `/go/project/${project.slug}/website` : null;
        const demo = project.demoUrl ? `/go/project/${project.slug}/demo` : null;
        const target = website ?? demo ?? details;
        const isDemo = project.slug === "remote-codex-control";
        const isWebsite = Boolean(website) || project.slug === "pdot";
        const screenshot = project.slug === "ttc-interactive-dashboard" || isDemo || isWebsite;
        return (
          <article
            key={project.slug}
            className="card project-spotlight"
            hidden={i !== index}
            aria-label={`${i + 1} of ${totalSlides}: ${project.title}`}
          >
            <a
              href={target}
              className="showcase-visual"
              aria-label={`${isWebsite ? "Open website for" : demo ? "Open demo for" : "Explore"} ${project.title}`}
              target={website || demo ? "_blank" : undefined}
              rel={website || demo ? "noreferrer" : undefined}
            >
              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} ${screenshot ? "website screenshot" : "workflow illustration"}`}
                  width={1200}
                  height={760}
                  sizes="(max-width: 760px) 100vw, 60vw"
                  unoptimized
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ) : null}
              <span className="showcase-visual-label">
                {isDemo ? "Simulated demo" : isWebsite ? "Website preview" : screenshot ? "Dashboard preview" : "Workflow"}
              </span>
            </a>
            <div className="showcase-copy">
              <p className="project-meta">
                {project.category} · {project.date.slice(0, 4)}
              </p>
              <h3>
                <Link href={details}>{project.title}</Link>
              </h3>
              <p>{project.preview}</p>
              <div className="showcase-links">
                {website || demo ? (
                  <a href={target} className="btn btn-primary" target="_blank" rel="noreferrer">
                    {website ? "Visit website" : isDemo ? "Open demo" : "Try it live"}
                  </a>
                ) : null}
                <Link href={details} className="workflow-link">
                  <WorkflowIcon /> How it works
                </Link>
                {project.github ? (
                  <SourceLink href={`/go/project/${project.slug}/github`} label={`View ${project.title} source on GitHub`} />
                ) : null}
              </div>
            </div>
          </article>
        );
      })}

      <article
        className="card project-spotlight project-spotlight-archive"
        hidden={index !== projects.length}
        aria-label={`${totalSlides} of ${totalSlides}: All Projects`}
      >
        <Link href="/projects" className="showcase-visual showcase-archive-visual" aria-label="Browse all projects">
          <div className="archive-tile-grid" aria-hidden="true">
            <span className="archive-count">{countLabel}</span>
            <span className="archive-sub">Applied AI · Data Engineering · NLP Research · Robotics</span>
          </div>
          <span className="showcase-visual-label">Full catalog</span>
        </Link>
        <div className="showcase-copy">
          <p className="project-meta">Full Archive · {countLabel} projects</p>
          <h3>
            <Link href="/projects">All Projects</Link>
          </h3>
          <p>
            Explore the full catalog across Applied AI, Data Engineering, NLP research, and robotics with architecture notes,
            repositories, and live demos.
          </p>
          <div className="showcase-links">
            <Link href="/projects" className="btn btn-primary">
              View all {countLabel} projects
            </Link>
          </div>
        </div>
      </article>

      <div className="showcase-footer">
        <div className="showcase-pagination" aria-label="Choose a project">
          {projects.map((project, i) => (
            <button
              type="button"
              key={project.slug}
              aria-label={`Show ${project.title}`}
              aria-pressed={index === i}
              className={index === i ? "is-active" : ""}
              onClick={() => go(i)}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
          <button
            type="button"
            aria-label="Show All Projects"
            aria-pressed={index === projects.length}
            className={index === projects.length ? "is-active" : ""}
            onClick={() => go(projects.length)}
          >
            {String(totalSlides).padStart(2, "0")}
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {index + 1} of {totalSlides}: {activeTitle}
        </p>
        <div className="showcase-arrows">
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Previous project"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Next project"
            disabled={index === totalSlides - 1}
            onClick={() => go(index + 1)}
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
