"use client";
import { labels } from "@/content/site";

import Link from "next/link";
import { useState } from "react";
import { scrollToSection } from "./SmoothScroll";
import { profile, footer, navigation } from "@/content/site";
import Image from "next/image";
import { Highlight } from "@/components/Copy";
import styles from "./Footer.module.css";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = navigation;

export default function Footer() {
  const [bubble, setBubble] = useState(0);
  const lines = footer.lines;
  const descriptions = navigation.map(link => link.hint);
  return (
    <footer id="site-footer" className={styles.footer} aria-label="Site footer">
      <div className={styles.container}>
        <div className={styles.intro}>
          <div>
            <p className={styles.label}>{footer.eyebrow}</p>
            <h2 className={styles.heading}>{<Highlight text={footer.heading} />}</h2>
            <p className={styles.description}>{footer.body}</p>
          </div>
          <div className={styles.mascotGroup}>
            <AnimatePresence mode="wait">
              <motion.p
                key={bubble}
                id="footer-mascot-message"
                className={styles.bubble}
                aria-live="polite"
                aria-atomic="true"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {lines[bubble]}
              </motion.p>
            </AnimatePresence>
            <div className={styles.mascotColumn}>
              <button type="button" className={styles.mascot} onClick={() => setBubble((current) => (current + 1) % lines.length)} aria-label={footer.mascotLabel} aria-describedby="footer-mascot-message">
                <Image src="/mascot.png" alt="" width={180} height={180} sizes="164px" className="object-cover" />
              </button>
              <span className={styles.label}>{footer.tap}</span>
            </div>
          </div>
        </div>
        <div className={styles.actions}>
          <Link href="/contact" className={styles.cta}>{footer.cta} <span aria-hidden="true">↗</span></Link>
          <span className={styles.email}>{footer.emailLead} <a href={`mailto:${profile.email}`}>{profile.email}</a></span>
          <Link href="/contact" className={styles.availability}><span aria-hidden="true" />{footer.status}</Link>
        </div>
        <div className={styles.columns}>
          <nav className={styles.pages} aria-label="Footer pages">
            <p className={styles.columnLabel}>{footer.pages}</p>
            {navLinks.map((link, index) => <Link key={link.href} href={link.href} className={styles.pageLink}><span>{link.label}</span><span className={styles.linkDescription}>{descriptions[index]}</span></Link>)}
          </nav>
          <nav aria-label="Social profiles">
            <p className={styles.columnLabel}>{footer.socials}</p>
            {profile.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>{social.label}<span aria-hidden="true">↗</span><span className="sr-only">{labels.FooterLabel1}</span></a>)}
          </nav>
          <div>
            <p className={styles.columnLabel}>{footer.finePrintTitle}</p>
            <p className={styles.finePrint}>{footer.finePrint}</p>
          </div>
        </div>
        <div className={styles.strip} aria-hidden="true">
          <div className={`marquee-track ${styles.track}`}>
            {[0, 1, 2].map((copy) => <div key={copy} className={styles.wordGroup}>{["React Native", "UI/UX", "Thoughtful details", "Something different"].map((word) => <span key={word} className={styles.word}>{word}<i /></span>)}</div>)}
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} {profile.name}. {footer.copyright}</p>
          <p className={styles.signoff}>{footer.closing}</p>
          <button type="button" className={styles.backToTop} onClick={() => { const target = document.getElementById("main-content"); if (target) scrollToSection(target, window.matchMedia("(prefers-reduced-motion: reduce)").matches); }}>{footer.back} <span aria-hidden="true">↑</span></button>
        </div>
      </div>
    </footer>
  );
}


