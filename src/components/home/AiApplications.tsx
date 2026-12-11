import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./AiApplications.module.scss";

const CAPABILITIES = [
  {
    title: "Intelligent Assistants",
    description: "Conversational agents that listen, learn, and act — so your workflows run even when you don't.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10h16V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4Z" />
        <path d="M9 18h6" />
        <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Predictive Systems",
    description: "Models that see patterns before they surface — turning your data into foresight, not hindsight.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Workflow Automation",
    description: "Quiet, relentless automation that takes over the repetitive — and never asks for a break.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
      </svg>
    ),
  },
];

export default function AiApplications() {
  return (
    <section className={styles.section} aria-labelledby="ai-applications-heading">
      <div className={styles.scanlines} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <Container>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span className={styles.eyebrowText}>AI APPLICATIONS DEVELOPMENT</span>
            </p>

            <h2 id="ai-applications-heading" className={styles.heading}>
              We build intelligence that{" "}
              <span className={styles.headingAccent}>never sleeps.</span>
            </h2>

            <p className={styles.lead}>
              Something is watching your data. Learning your patterns. Waiting to work.
            </p>

            <p className={styles.description}>
              At Intexora, we craft custom AI applications that think, adapt, and evolve with your business.
              From intelligent assistants to predictive systems and autonomous workflows — we build the kind
              of software that feels a step ahead of you. Not magic. Just engineering that&apos;s a little
              unsettlingly good.
            </p>

            <div className={styles.actions}>
              <Link href="/request-quote" className={styles.primaryCta}>
                <span>Build Something Intelligent</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link href="/solutions/software/application-development" className={styles.secondaryCta}>
                <span>Explore capabilities</span>
              </Link>
            </div>

            <div className={styles.terminal} aria-hidden="true">
              <div className={styles.terminalBar}>
                <span className={styles.terminalDot} data-color="red" />
                <span className={styles.terminalDot} data-color="yellow" />
                <span className={styles.terminalDot} data-color="green" />
                <span className={styles.terminalTitle}>intexora-ai — runtime</span>
              </div>
              <div className={styles.terminalBody}>
                <p className={styles.terminalLine}>
                  <span className={styles.prompt}>&gt;</span> initializing model...
                  <span className={styles.dim}> done</span>
                </p>
                <p className={styles.terminalLine}>
                  <span className={styles.prompt}>&gt;</span> learning from your data...
                  <span className={styles.dim}> done</span>
                </p>
                <p className={styles.terminalLine}>
                  <span className={styles.prompt}>&gt;</span> ready.
                  <span className={styles.cursor}>_</span>
                </p>
              </div>
            </div>
          </div>

          <div className={styles.cards}>
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className={styles.card}>
                <div className={styles.cardIcon}>{cap.icon}</div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{cap.title}</h3>
                  <p className={styles.cardText}>{cap.description}</p>
                </div>
              </div>
            ))}
            <p className={styles.whisper}>
              <span className={styles.whisperMark} aria-hidden="true">{"//"}</span> it already knows what you need next.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
