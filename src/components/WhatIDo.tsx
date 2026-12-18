import styles from "./WhatIDo.module.css";
import { Server, BrainCircuit, Sparkles, Layers } from "lucide-react";

interface Capability {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

import { skillsData } from "@/data/skills";

const icons = [Sparkles, BrainCircuit, Layers, Server];
const capabilities: Capability[] = skillsData.map((group, i) => {
  const Icon = icons[i];
  return {
    title: group.category,
    description: group.description,
    icon: <Icon size={22} />,
    tags: group.skills.map(skill => skill.name),
  };
});

export default function WhatIDo() {
  return (
    <section className="section" id="capabilities">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-pill">
            <Layers size={14} />
            <span>Expertise</span>
          </div>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className={`${styles.grid} revealStagger`}>
          {capabilities.map((item, index) => (
            <article key={index} className={styles.card}>
              <div className={styles.cardTop} aria-hidden="true">
                <span className={styles.skillStamp}>✦ {String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className={styles.iconWrapper} aria-hidden="true">
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
              <div className={styles.tagRow}>
                {item.tags.map((tag) => (
                  <span key={tag} className={styles.tagPill}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
