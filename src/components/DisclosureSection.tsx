"use client";

import { Chevron } from "@/components/Chevron";
import { useEffect, useRef, type ReactNode } from "react";

export function DisclosureSection({ id, title, hint, children }: {
  id: string;
  title: string;
  hint: string;
  children: ReactNode;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function openLinkedSection() {
      if (window.location.hash === `#${id}` && disclosure.current) {
        disclosure.current.open = true;
      }
    }
    openLinkedSection();
    window.addEventListener("hashchange", openLinkedSection);
    return () => window.removeEventListener("hashchange", openLinkedSection);
  }, [id]);

  return (
    <section id={id} className="section-block disclosure-section">
      <details ref={disclosure} className="card disclosure-card">
        <summary>
          <h2>{title}<span>{hint}</span></h2>
          <Chevron direction="down" className="disclosure-chevron" />
        </summary>
        <div className="disclosure-content">{children}</div>
      </details>
    </section>
  );
}
