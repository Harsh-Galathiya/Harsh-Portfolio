"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./ProcessScenes.module.css";

function IdeaMap() {
  return <div className={`${styles.board} ${styles.ideaBoard}`}>
    <div className={styles.context}><span>THE SEED OF AN APP</span><span>Example concept</span></div>
    <div className={styles.seed}><span aria-hidden="true">✳</span><p>Make a little learning<br /><em>an everyday thing.</em></p></div>
    <div className={styles.branch} aria-hidden="true"><span /><span /></div>
    <div className={styles.insights}>
      <div><span className={styles.nodeIcon} aria-hidden="true">◎</span><small>THE PEOPLE</small><strong>Busy learners</strong><p>A few spare minutes.<br />A wish to improve.</p></div>
      <div><span className={styles.nodeIcon} aria-hidden="true">↺</span><small>THE FRICTION</small><strong>Hard to keep a habit</strong><p>Too much content.<br />No clear place to start.</p></div>
    </div>
    <div className={styles.firstVersion}><span aria-hidden="true">↳</span><div><small>SO WE START WITH</small><p>Three words. One short lesson.</p><span>A useful first version, before more features.</span></div></div>
  </div>;
}

function DesignCanvas() {
  return <div className={`${styles.board} ${styles.designBoard}`}>
    <div className={styles.context}><span>GIVE THE IDEA ITS SHAPE</span><span>Figma → UI</span></div>
    <div className={styles.designTokens}><span className={styles.typeSample}>Aa<span>Type</span></span><div className={styles.palette}><i /><i /><i /><span>Colour</span></div><div className={styles.spacingSample}><i /><i /><i /><span>Space</span></div></div>
    <div className={styles.comparison}>
      <div><span className={styles.deviceLabel}>01 / THE STRUCTURE</span><div className={`${styles.device} ${styles.wireframe}`}><span className={styles.notch} /><span className={styles.skeletonTitle} /><span className={styles.skeletonLine} /><div className={styles.wireCard}><i /><i /><i /></div><div className={styles.wireCard}><i /><i /></div><span className={styles.wireAction}>The next step →</span></div></div>
      <span className={styles.designArrow} aria-hidden="true">→</span>
      <div><span className={styles.deviceLabel}>02 / THE EXPERIENCE</span><div className={`${styles.device} ${styles.polished}`}><span className={styles.notch} /><div className={styles.tinyGreeting}>A little better, every day.</div><p className={styles.screenTitle}>Your daily<br /><em>word break.</em></p><div className={styles.wordCard}><span>WORD OF THE DAY</span><strong>Serendipity</strong><p>A happy discovery<br />you didn’t expect.</p><span aria-hidden="true">✳</span></div><span className={styles.nativeAction}>Start learning <b>→</b></span></div></div>
    </div>
    <div className={styles.designStates}><span><i />Clear hierarchy</span><span><i />Consistent details</span><span><i />Useful feedback</span></div>
  </div>;
}

function AppPrototype() {
  const [learned, setLearned] = useState(false);
  const reducedMotion = useReducedMotion();
  return <div className={`${styles.board} ${styles.buildBoard}`}>
    <div className={styles.context}><span>THE DESIGN, NOW WORKING</span><span>Interactive example</span></div>
    <div className={styles.componentStack} aria-hidden="true"><span>FROM REUSABLE PIECES</span><div>Header <i>↘</i></div><div>Lesson card <i>↘</i></div><div>Button <i>↗</i></div><code>React Native<br /><b>+ Expo</b></code></div>
    <motion.div className={styles.workingPhone} initial={false} animate={reducedMotion ? undefined : { rotate: learned ? 0 : -4 }} transition={{ type: "spring", stiffness: 130, damping: 20 }}>
      <div className={`${styles.device} ${styles.polished}`}><span className={styles.notch} /><div className={styles.tinyGreeting}>Your daily word break</div><p className={styles.screenTitle}>{learned ? <>Saved.<br /><em>Keep going.</em></> : <>One word.<br /><em>A discovery.</em></>}</p><div className={styles.practiceCard}><span className={styles.practiceIcon} aria-hidden="true">{learned ? "✓" : "✳"}</span><strong>{learned ? "Word saved!" : "Serendipity"}</strong><p>{learned ? "Ready to revisit in your next practice." : "An unexpected, happy discovery."}</p></div><button type="button" className={styles.nativeAction} onClick={() => setLearned(value => !value)} aria-pressed={learned}>{learned ? "Try it again" : "Save this word"}<span aria-hidden="true">{learned ? "↺" : "+"}</span></button><p className={styles.phoneHint} role="status">{learned ? "1 word saved in this demo" : "Tap to try the interaction"}</p></div>
    </motion.div>
    <div className={styles.buildBadge}><span aria-hidden="true">↳</span><p>Real taps.<br /><em>Thoughtful responses.</em></p></div>
  </div>;
}

function LaunchFlow() {
  return <div className={`${styles.board} ${styles.releaseBoard}`}>
    <div className={styles.context}><span>READY FOR THE NEXT CHAPTER</span><span>Release workflow</span></div>
    <div className={styles.launchIllustration}><div className={styles.launchOrbit} aria-hidden="true" /><div className={styles.appTile} aria-hidden="true">w<span>✳</span></div><span className={styles.orbitCheck} aria-hidden="true">✓</span><span className={styles.orbitArrow} aria-hidden="true">↗</span></div>
    <p className={styles.launchHeading}>Built. Checked.<br /><em>Ready to meet people.</em></p>
    <div className={styles.launchSteps}><div><span>01</span><strong>Test & refine</strong><small>Devices, journeys & edge cases</small></div><div><span>02</span><strong>Prepare & publish</strong><small>Store assets, ASO & website SEO</small></div><div><span>03</span><strong>Listen & improve</strong><small>Real feedback → the next update</small></div></div>
    <span className={styles.returnArrow} aria-hidden="true">↺</span>
  </div>;
}

export default function ProcessScene({ index }: { index: number }) {
  if (index === 0) return <IdeaMap />;
  if (index === 1) return <DesignCanvas />;
  if (index === 2) return <AppPrototype />;
  return <LaunchFlow />;
}
