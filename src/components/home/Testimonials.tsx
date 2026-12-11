"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import { TESTIMONIALS } from "@/data/company";
import styles from "./Testimonials.module.scss";

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={i < rating ? styles.starFilled : styles.starEmpty}
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function Testimonials() {
  const approved = TESTIMONIALS.filter((t) => t.published);
  const [index, setIndex] = useState(0);

  if (approved.length === 0) {
    return null;
  }

  const current = approved[index];

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeading
          title="What Our Clients Say"
          description="Real feedback from founders and teams who trusted Intexora to build with them."
          align="center"
        />

        <div className={styles.layout}>
          <div className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.quoteMark} aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <Stars rating={current.rating ?? 5} />
            </div>

            <p className={styles.feedback}>&ldquo;{current.feedback}&rdquo;</p>

            <div className={styles.footer}>
              <div className={styles.author}>
                <div className={styles.avatar} aria-hidden="true">
                  {getInitials(current.customerName)}
                </div>
                <div className={styles.authorMeta}>
                  <div className={styles.authorName}>{current.customerName}</div>
                  <div className={styles.authorRole}>
                    {current.designation}, <span className={styles.company}>{current.companyName}</span>
                  </div>
                </div>
              </div>

              {approved.length > 1 && (
                <div className={styles.controls}>
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    className={styles.navBtn}
                    onClick={() => setIndex((prev) => (prev === 0 ? approved.length - 1 : prev - 1))}
                  >
                    <ChevronLeftIcon size={18} />
                  </button>
                  <span className={styles.counter}>
                    {index + 1} / {approved.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    className={styles.navBtn}
                    onClick={() => setIndex((prev) => (prev === approved.length - 1 ? 0 : prev + 1))}
                  >
                    <ChevronRightIcon size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className={styles.aside}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>5.0</div>
              <Stars rating={5} />
              <p className={styles.statLabel}>Average client rating</p>
            </div>
            <div className={styles.trustNote}>
              <div className={styles.trustIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <p className={styles.trustTitle}>Built on trust</p>
                <p className={styles.trustText}>We earn confidence through clear communication and reliable delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
