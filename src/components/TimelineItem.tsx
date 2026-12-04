import type { ReactNode } from "react";

interface TimelineItemProps {
  title: string;
  meta: string;
  period: string;
  bullets: string[];
  description: string;
  researchSlug?: string;
  id?: string;
  children?: ReactNode;
}

export function TimelineItem({ title, meta, period, description, bullets, researchSlug, id, children }: TimelineItemProps) {
  return (
    <article id={id} tabIndex={id ? -1 : undefined} className="timeline-item timeline-compact">
      <div className="timeline-top">
        <h3>{title}</h3>
        <p className="timeline-period">{period}</p>
        <p className="timeline-meta">{meta}</p>
      </div>
      <p className="experience-description">{description}</p>
      <details className="experience-details">
        <summary>
          <span className="details-closed">See details</span>
          <span className="details-open">Hide details</span>
          <span className="sr-only"> for {title} at {meta}</span>
        </summary>
        <ul>
          {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        {researchSlug ? (
          <a className="text-link experience-research-link" href={`#research-${researchSlug}`}>
            View in Research
          </a>
        ) : null}
        {children}
      </details>
    </article>
  );
}
