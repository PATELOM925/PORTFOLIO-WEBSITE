import { Chevron } from "@/components/Chevron";
import { SourceLink } from "@/components/ProjectLinkIcons";
import Link from "next/link";
import { Feedback } from "./Feedback";
import styles from "./About.module.css";
import type { Faq } from "@/lib/ttc-faq";

// Plain text under the dashboard. Search engines and AI agents read this; the charts load in the browser.
export function TtcPulseAbout({
  techPost,
  formspreeId,
  faqs,
}: {
  techPost: { href: string; title: string } | null;
  formspreeId: string;
  faqs: Faq[];
}) {
  return (
    <>
      <section className={styles.about} aria-label="About TTC Pulse">
        <details className={`${styles.card} ${styles.disclosure}`}>
          <summary>About TTC Pulse <Chevron direction="down" /></summary>
          <div className={styles.body}>
            <p>
              TTC Pulse shows recorded TTC delays by route, station, hour and cause. It uses 1,111,831 delay
              events from January 2014 to January 2026, joined to the TTC schedule
              (GTFS) and to TTC alert snapshots. The Live view adds current alerts
              and vehicles.
            </p>
            <ul>
              <li>
                <b>Delays are concentrated.</b> 29 of 284 bus routes have 50.1% of
                all bus delay events. 32 Eglinton West has the most.
              </li>
              <li>
                <b>Rush hours carry a large share.</b> 42.8% of bus delay events
                occur on weekdays from 06:00 to 10:00 and from 15:00 to 19:00.
              </li>
              <li>
                <b>Mechanical faults are the top bus cause:</b> 234,358 of 723,518
                bus delay events (32.4%).
              </li>
              <li>
                <b>The score has a sample-size fix.</b> Without it, a route with
                10 delay events ranked first.
              </li>
            </ul>
            <p>
              The logs hold delays only, not on-time trips. So the dashboard shows
              counts, not rates.
            </p>
            <p>
              TTC Pulse began as a York University team project with Awais Aziz and
              Muhammad Asad. I wrote the first versions of 33 of the 36 pipeline
              modules. Awais built the original Streamlit chat. I later built this
              public dashboard, the score adjustment and the web Ask feature.
            </p>
            <p className={styles.links}>
              {techPost ? <Link href={techPost.href}>How it works</Link> : null}
              <SourceLink href="https://github.com/PATELOM925/TTC-PULSE" label="View TTC Pulse source on GitHub" />
              <a href="https://open.toronto.ca/dataset/ttc-bus-delay-data/">
                Source data
              </a>
            </p>
          </div>
        </details>
        <details className={`${styles.card} ${styles.disclosure}`}>
          <summary>Feedback <Chevron direction="down" /></summary>
          <div className={styles.body}>
            <p>
              What should TTC Pulse show about your route?
            </p>
            <Feedback formspreeId={formspreeId} />
          </div>
        </details>
      </section>
      <section
        className={`${styles.about} ${styles.faq}`}
        aria-label="TTC delay questions"
      >
        <div className={styles.card}>
          <h2>TTC delay questions</h2>
          {faqs.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
