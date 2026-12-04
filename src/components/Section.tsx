import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, subtitle, action, children }: SectionProps) {
  return (
    <section id={id} className="section-block animate-rise">
      <div className={action ? "section-head section-head-with-action" : "section-head"}>
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
        {action}
      </div>
      {children}
    </section>
  );
}
