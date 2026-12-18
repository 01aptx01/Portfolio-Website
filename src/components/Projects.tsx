"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Projects.module.css";
import { featuredProjects } from "@/data/projects";
import { FolderGit2, ArrowRight, Github, ExternalLink, Plane } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const order = ["thai-legal-rag", "etf-volatility", "restaurant-reputation-intelligence", "async-task-queue", "capstone-distributed-vending", "crop-recommendation"];
  const visible = [...featuredProjects].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)).filter(p => filter === "All" || p.category === filter);
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-pill">
            <FolderGit2 size={14} />
            <span>Portfolio</span>
          </div>
          <h2 className="section-title">Selected Projects</h2>
          <p className={styles.sectionNote}>A few stops along the way <span aria-hidden="true">✦</span></p>
        </div>
      </div>


      <div className="container">
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {["All", "AI & ML", "Data Engineering", "Software Engineering"].map(option => (
            <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>
          ))}
        </div>
        <div className={`${styles.bentoGrid} revealStagger`}>
          {visible.map((project) => {
            // Assign varying bento column spans for visual rhythm
            const gridClass =
              styles.cardCol6;

            return (
              <article
                key={project.slug}
                className={`${styles.bentoCard} ${gridClass}`}
                id={`project-${project.slug}`}
              >
                <div>
                  <div className={styles.cardHeader}>
                    <span className={styles.categoryBadge}>{project.category}</span>
                    <span className={styles.projectStamp} aria-hidden="true"><Plane size={13} /> {String(order.indexOf(project.slug) + 1).padStart(2, "0")}</span>
                  </div>

                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectTagline}>{project.tagline}</p>

                  {/* Highlight Metrics */}
                  <div className={styles.metricsList}>
                    {project.metrics.slice(0, 2).map((metric, mIdx) => (
                      <div key={mIdx} className={styles.metricItem}>
                        <span className={styles.metricDot} />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className={styles.techStack}>
                    {project.techStack.map((tech) => (
                      <span key={tech} className={styles.techBadge}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className={styles.cardFooter}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={styles.deepDiveLink}
                    id={`link-deepdive-${project.slug}`}
                  >
                    <span>View Project</span>
                    <ArrowRight size={16} />
                  </Link>

                  <div className={styles.externalActions}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.iconBtn}
                        aria-label={`View ${project.title} on GitHub`}
                        id={`btn-github-${project.slug}`}
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.iconBtn}
                        aria-label={`Visit ${project.title} live demo`}
                        id={`btn-live-${project.slug}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className={styles.filters}>
          <a className="btn-secondary" href="https://github.com/01aptx01?tab=repositories">All projects on GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}
