import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import MotionReveal from "@/components/ui/MotionReveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PROJECTS } from "@/data/projects";
import styles from "./FeaturedProjects.module.scss";

export default function FeaturedProjects() {
  const publishedProjects = PROJECTS.filter((p) => p.published);

  if (publishedProjects.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          title="Featured Projects"
          description="Software and hardware work we have delivered for clients."
        />
        <div className={styles.grid}>
          {publishedProjects.map((project, i) => (
            <MotionReveal key={project.id} delay={i * 0.1}>
              <Link href={`/portfolio/${project.slug}`} className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ objectFit: "contain", padding: 28 }}
                  />
                </div>
                <div className={styles.body}>
                  <Badge variant="orangeSoft">{project.categoryLabel}</Badge>
                  <h3 style={{ marginTop: 10, marginBottom: 8 }}>{project.title}</h3>
                  <p style={{ fontSize: "0.9rem", marginBottom: 14 }}>{project.overview}</p>
                  <div className={styles.chips}>
                    {project.technologiesUsed.slice(0, 4).map((t) => (
                      <span key={t} className={styles.chip}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className={styles.cta}>
                    <span>View Project</span>
                    <ArrowRightIcon size={15} />
                  </span>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
