"use client";

import { useState } from "react";
import styles from "./Contact.module.css";
import { profileData } from "@/data/profile";
import { Mail, Copy, Check, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className={`${styles.contactBox} reveal`}>
          <div className="section-pill" style={{ marginBottom: "1.5rem" }}>
            <Mail size={14} />
            <span>Contact</span>
          </div>

          <div className={styles.postcard} aria-hidden="true">
            <span className={styles.postcardTrail} />
            <span className={styles.postcardPlane}><Send size={23} /></span>
            <span className={styles.postcardSparkle}>✦</span>
          </div>
          <h2 className={styles.contactTitle}>Get in Touch</h2>
          <p className={styles.contactSubtitle}>
            I am available for AI/ML and data engineering internships from 1 June to 15 December 2027 in Bangkok, on-site, hybrid, or remote.
          </p>

          {/* 1-Click Copyable Email Pill */}
          <button
            type="button"
            className={styles.emailPillContainer}
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${profileData.email}`}
            id="btn-copy-email"
          >
            <Mail size={18} color="var(--accent-coral)" aria-hidden="true" />
            <span className={styles.emailText}>{profileData.email}</span>
            <div
              className={`${styles.copyButton} ${copied ? styles.copiedToast : ""}`}
              aria-live="polite"
              role="status"
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>Click to copy</span>
                </>
              )}
            </div>
          </button>

          {/* Primary Action Buttons */}
          <div className={styles.actionButtons}>
            <a
              href={`mailto:${profileData.email}?subject=Engineering%20Inquiry`}
              className={`btn-primary ${styles.sendButton}`}
              id="btn-send-email"
            >
              <Send size={16} />
              <span>Email Me</span>
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              id="btn-view-linkedin"
            >
              <Linkedin size={16} />
              <span>View LinkedIn</span>
            </a>
            <a className="btn-secondary" href={profileData.socials.github}>
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
