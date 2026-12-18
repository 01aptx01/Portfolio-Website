"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, Sparkles, Plane, MapPin } from "lucide-react";
import styles from "./FlightNotes.module.css";

const destinations = [
  {
    id: "ai",
    label: "AI / ML",
    eyebrow: "01 / LEARNING FROM LANGUAGE",
    title: "Making sense of words",
    description: "Exploring how machines search, understand, and learn from Thai text.",
    project: "Thai Legal Retrieval",
    href: "/projects/thai-legal-rag",
    Icon: Sparkles,
  },
  {
    id: "data",
    label: "DATA ENGINEERING",
    eyebrow: "02 / BUILDING WITH DATA",
    title: "From raw data to insight",
    description: "Building thoughtful data pipelines, one reliable step at a time.",
    project: "ETF Volatility Pipeline",
    href: "/projects/etf-volatility",
    Icon: Database,
  },
] as const;

export default function FlightNotes() {
  const [selected, setSelected] = useState<"ai" | "data">("ai");
  const active = destinations.find((item) => item.id === selected) ?? destinations[0];
  const ActiveIcon = active.Icon;

  return (
    <section className={styles.section} aria-labelledby="flight-notes-heading">
      <div className="container">
        <div className={`${styles.wrap} reveal`}>
          <div className={styles.intro}>
            <div className={styles.eyebrow}><Plane size={15} aria-hidden="true" /> A LITTLE NOTE FROM DEW</div>
            <h2 id="flight-notes-heading">Curious minds,<br /><em>new destinations.</em></h2>
            <p>Hi, I’m Dew. I like turning questions into useful things with a little help from data and machine learning.</p>
            <div className={styles.location}><MapPin size={15} aria-hidden="true" /> Bangkok, Thailand <span aria-hidden="true">✦</span> KMUTT</div>
            <span className={styles.doodle} aria-hidden="true">✳</span>
          </div>

          <div className={styles.note}>
            <div className={styles.tape} aria-hidden="true" />
            <div className={styles.noteTop}><span>DEW’S FIELD NOTES</span><span aria-hidden="true">✦ ✧ ✦</span></div>
            <p className={styles.prompt}>Pick a path to explore</p>
            <div className={styles.switcher} role="group" aria-label="Explore an area of interest">
              {destinations.map((item) => (
                <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
                  <item.Icon size={15} aria-hidden="true" /> {item.label}
                </button>
              ))}
            </div>
            <div className={styles.noteContent} aria-live="polite" aria-atomic="true">
              <span className={styles.noteEyebrow}>{active.eyebrow}</span>
              <div className={styles.noteHeading}><h3>{active.title}</h3><span className={styles.iconBubble}><ActiveIcon size={21} aria-hidden="true" /></span></div>
              <p>{active.description}</p>
              <Link href={active.href} className={styles.projectLink}>Explore {active.project} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={styles.noteBottom}><span>✳ MADE WITH CURIOSITY</span><span>EST. 2024</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
