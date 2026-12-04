"use client";

import Link from "next/link";
import { useState } from "react";

interface SkillArea {
  label: string;
  tools: string;
  example: { title: string; href: string; description: string };
}

export function SkillsExplorer({ areas }: { areas: SkillArea[] }) {
  const [active, setActive] = useState(0);
  const { label, tools, example } = areas[active];

  return (
    <div className="card skills-explorer">
      <div className="skill-areas" role="group" aria-label="Skill areas">
        {areas.map((area, index) => (
          <button
            key={area.label}
            type="button"
            aria-pressed={index === active}
            aria-controls="skill-area"
            onClick={() => setActive(index)}
          >
            {area.label}
          </button>
        ))}
      </div>
      <div id="skill-area" className="skill-area-panel" aria-live="polite">
        <h3>{label}</h3>
        <ul className="skill-tools" aria-label="Skills and tools">
          {tools.split(", ").map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <div className="skill-example">
          <Link href={example.href} className="text-link">{example.title}</Link>
          <p>{example.description}</p>
        </div>
      </div>
    </div>
  );
}
