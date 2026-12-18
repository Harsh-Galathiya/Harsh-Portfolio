"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { home } from "@/content/site";
import { Highlight } from "@/components/Copy";
import styles from "./HomeStatement.module.css";
import ProcessScene from "./ProcessScenes";

const steps = [
  { id: "idea", num: "01", title: "The idea", heading: "Understand first. Then decide.", body: "Before drawing a screen, we get clear on who the app is for, what they need, and why your idea matters. Together, we choose the smallest useful version to build.", questions: ["Who are we helping?", "What problem should we solve?", "What belongs in version one?"], decision: "A focused brief, a main user journey, and an agreed scope.", label: "Discover & define" },
  { id: "design", num: "02", title: "The design", heading: "Make the next step feel obvious.", body: "I can design the experience from scratch, or work with the Figma you already have. We think through navigation, visual hierarchy, accessibility, and every loading, empty, and error state.", questions: ["A clear path through each screen", "A consistent visual language", "A prototype to review together"], decision: "A reviewed design with the states and interactions mapped out.", label: "UI/UX & Figma" },
  { id: "build", num: "03", title: "The build", heading: "Keep the design. Add the life.", body: "I translate Figma into reusable React Native components with Expo. Layouts become real screens; taps become navigation, data, and feedback. We review the working app as it takes shape.", questions: ["Figma details → reusable components", "Real data, navigation, and app states", "Device checks for iOS and Android"], decision: "A working app that stays true to the agreed design.", label: "React Native & Expo" },
  { id: "release", num: "04", title: "The release", heading: "Go live. Listen. Keep improving.", body: "We test the key journeys, fix issues, and prepare the app for launch. Release also means store listings, collecting feedback, and deciding what comes next — with ASO for the app and SEO for its website, where included in scope.", questions: ["Test, fix, and publish the app", "App store optimization (ASO) & web SEO", "Listen to users and plan the next update"], decision: "A launch, a clear handoff, and a feedback loop for what’s next.", label: "Test, launch & learn" },
];

export default function FourChapters() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    function update() {
      const anchor = window.innerHeight * .48;
      let closest = 0;
      let distance = Infinity;
      rows.current.forEach((row, index) => {
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const nextDistance = Math.abs(rect.top + rect.height / 2 - anchor);
        if (nextDistance < distance) { distance = nextDistance; closest = index; }
      });
      setActive(closest);
    }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);

  return <section id="how-i-work" aria-labelledby="homestatement-section-1" className={styles.section}>
    <div className={styles.inner}>
      <header className={styles.header}><div><p className="mono-label-dark">{home.workflow.eyebrow}</p><h2 id="homestatement-section-1"><Highlight text={home.workflow.heading} light /></h2></div><p>Scroll through the thinking behind the making.<br /><span>From “what if?” to “what’s next?” ↓</span></p></header>
      <nav className={styles.mobileNav} aria-label="Jump to a process step on mobile">{steps.map((step,index) => <a key={step.id} href={`#process-${step.id}`} aria-current={active === index ? 'step' : undefined}><span>{step.num}</span>{step.title}</a>)}</nav>
      <div className={styles.layout}>
        <div className={styles.chapters}>
          {steps.map((step,index) => <article key={step.id} id={`process-${step.id}`} ref={el => { rows.current[index] = el; }} className={styles.chapter} data-active={active === index}>
            <div className={styles.stepLabel}><span>{step.num}</span><p>{step.title}<small>{step.label}</small></p></div>
            <h3>{step.heading}</h3><p className={styles.body}>{step.body}</p>
            <ul className={styles.points}>{step.questions.map(question => <li key={question}><span aria-hidden="true">↳</span>{question}</li>)}</ul>
            <div className={styles.decision}><span>WHAT WE LEAVE WITH</span><p>{step.decision}</p></div>
            <motion.div className={styles.mobileScene} initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .4 }}><ProcessScene index={index} /></motion.div>
          </article>)}
        </div>
        <aside className={styles.stage} aria-label="Process illustration">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={reducedMotion ? false : { opacity: 0, y: 16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }} transition={{ duration: reducedMotion ? 0 : .25 }}>
              <ProcessScene index={active} />
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
      <div className={styles.footnote}><span>Different hats. One connected process.</span><span>Scope & review points, agreed together.</span></div>
    </div>
  </section>;
}
