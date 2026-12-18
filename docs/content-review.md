# Published content review

Generated from the current central copy. Full article bodies are in content/posts/*.mdx; component-specific presentation copy also lives in app/ and components/.

## Profile

Harsh Galathiya — React Native Developer & UI/UX Designer

I'm Harsh, a React Native developer and UI/UX designer in Gujarat, India. My design background shapes the apps I build today.

## Main pages

### /

Harsh Galathiya | React Native Developer & UI/UX Designer

Harsh Galathiya is a React Native developer and UI/UX designer in Gujarat, India. Explore iOS and Android apps, Expo development, and Figma to code.



### /work

Mobile App Case Studies | Harsh Galathiya

Explore Vocabwise, Gunfire Grid, and Summit Smash: mobile apps and games built with React Native, Expo, and Android. See the UX decisions and visual assets.

Mobile app case studies, told as *stories.*

Explore three mobile apps and games—Vocabwise, Gunfire Grid, and Summit Smash: Leader Fight—covering the UX decisions, technical build, and visual assets.

### /about

React Native Developer | About Harsh Galathiya

Meet Harsh Galathiya, a React Native developer and UI/UX designer in Gujarat. Explore my company experience, selected mobile apps, design background and resume.

Built on design. *Building with React Native.*

I'm Harsh Galathiya, a React Native developer at Globalia Soft LLP and a UI/UX designer in Gujarat, India. I started in interface design and now bring that same attention to the mobile apps I build, from Figma screens to working features.

### /thoughts

UI/UX & React Native Journal | Harsh Galathiya

Read practical articles on mobile UI/UX, Figma to React Native, purposeful animation, and small design systems by designer and developer Harsh Galathiya.

UI/UX and React Native, *one detail at a time.*

Practical articles on mobile UX, Figma to React Native, purposeful animation, and the decisions that connect design and development.

### /contact

Contact a React Native Developer | Harsh Galathiya

Need a UI/UX designer and React Native developer for your mobile app or team? Contact Harsh Galathiya in Gujarat to discuss your goals, scope and next step.

Your next app starts with *hello.*

Need a React Native developer or UI/UX designer? Share your app idea, existing Figma, or team role, plus the timing you have in mind.

### /services

React Native & UI/UX Services | Harsh Galathiya

Plan your mobile app with UI/UX design, React Native development and Figma to code support. Explore the services and discuss a scope that fits your goals.

React Native development services, with *design in mind.*

Make your app easier to use and keep its design connected to the build. Explore mobile UI/UX design, React Native development and Figma to React Native support, then discuss a scope that fits your project.

### /app-icon-studio

App Icon Generator for iOS, Android & Expo

Create iOS and Android app icon assets and Expo configuration from one image in your browser. Preview the shapes, choose a background and download your files.



## Experience

### Globalia Soft LLP

React Native Developer · Sept 2025 — Present · Surat

Building React Native apps with APIs, state management and reusable components, while keeping the interface fast and consistent across devices.

- Develop features with clients and teams around project requirements.
- Improve performance, animation and UI across devices.
- Fix bugs, refactor code, and test updates to improve app quality.

### MGPS LTD

UI/UX Designer & App Developer · May 2024 — Mar 2025 · Ahmedabad

Designed mobile app interfaces and user flows around business goals, working closely with developers to carry the design into implementation.

- Created clear flows for mobile interactions and engagement.
- Collaborated with developers to keep implementation aligned with the design.

### Freelance

UI/UX Designer · Jan 2024 — Apr 2024 · Ahmedabad

Created website and dashboard designs for clients, connecting their goals with the needs of the people using each product.

- Aligned designs with client goals and user expectations.
- Delivered visual and functional designs tailored to each project.

### QFONAPP LTD

Assistant UI/UX Designer · Jul 2023 — Dec 2023 · Ahmedabad

Designed interfaces for mobile apps, websites and dashboards, and contributed to game design projects.

- Managed design tasks across platforms with a consistent, user-focused approach.
- Nominated twice for Employee of the Month.

### Felix-IT Systems

UI/UX Design Intern · Feb 2023 — Jul 2023 · Ahmedabad

Built a foundation in wireframing, prototyping and design systems through practical projects and case studies.

- Applied UI/UX principles to hands-on design work.

Résumé: /resume/Harsh_Galathiya_React_Native.pdf

## Selected projects

### Vocabwise

Vocabwise helps English learners understand new words, practice using them in context, and revisit them over time.

Stack: Expo, React Native, TypeScript, Expo Router, NativeWind

Status: Ongoing

#### Problem

Recognizing a word doesn’t always mean you know how to use it. Learners need a clear meaning, a natural example, and a way to practice and return to words later. Explanations should also work for people with different English levels and native languages.

#### Process and decisions

The learning flow introduces a word, explains its meaning and use, then gives the learner a chance to check their understanding. Home guides learners toward a next lesson or relevant review. Explore and saved-word practice let them browse and revisit vocabulary. Native-language support helps make explanations more accessible.

#### Build notes

Vocabwise is a mobile-first app built with Expo and React Native. It includes onboarding, vocabulary lessons, answer feedback, word collections, review flows, and local learning progress. The design uses a fixed indigo identity, with Pip the fox as a supporting learning companion.

#### Result

The project includes connected onboarding and learning screens, four main app tabs, and local progress storage. The product is still in development; there are no verified learner outcomes or measured learning results to report yet.

#### What I’d do differently

I’d validate the lesson flow with English learners earlier, especially whether the definitions, examples, and native-language support make each word easier to understand and remember.

### Gunfire Grid

Gunfire Grid is an Android tactical grid-puzzle game where players read enemy firing lanes, use cover, and clear levels within par.

Stack: Android, Firebase Cloud Firestore, Local device storage

Status: Released

#### Problem

Turn-based tactical games on phones quickly feel unreadable if enemy sightlines and move limits take too many taps to parse. Players need to see every threat lane at a glance, plan around cover, and recover cleanly from a misstep.

#### Process and decisions

Built around a high-contrast graph-paper grid where dotted red lanes clearly telegraph enemy gunfire before each move. Supporting tools—Undo, Hint, and Skip—keep puzzles approachable, while par targets, 3-star ratings, chapter maps, and a 7-day reward loop encourage replayability.

#### Build notes

Built for Android with local device persistence for campaign progress, stars, coins, energy, power-ups, skins, and cached levels. Uses Google Firebase Cloud Firestore over HTTPS to download published levels and campaign settings without requiring an account.

#### Result

Delivered the full campaign loop across chapters, local progress storage, Cloud Firestore level syncing, and store visual assets. Player retention metrics and external ratings are not reported here.

#### What I’d do differently

I’d run playtests across wider phone aspect ratios earlier to fine-tune thumb reach between the grid board and bottom action buttons, and gather completion data per level to tune par thresholds.

### Summit Smash: Leader Fight

Summit Smash: Leader Fight is a stylized low-poly arcade fighting game featuring versus arenas, unlockable outfits, and offline local progression.

Stack: React Native, AsyncStorage, Android

Status: Released

#### Problem

Mobile arcade fighters often gate quick matches behind online logins, cluttered overlays, or aggressive ad prompts. Players want immediate pick-up-and-play bouts with clear progression and responsive tactile feedback.

#### Process and decisions

Designed around bold low-poly character contrast, clear orange-and-indigo arena theming, and instant local progression—tracking battles fought, win streaks, coins, diamonds, and unlockable characters, outfits, and arenas without account friction.

#### Build notes

Built in React Native for Android with AsyncStorage persistence for local battle stats, currencies, unlocked roster items, and player preferences. Integrates device vibration haptics for battle hits and configurable screen shake settings, with zero third-party ad SDKs or trackers.

#### Result

Shipped the complete offline arcade battle loop, in-game shop for virtual currencies, haptic settings, and store key art (app icon and feature graphic). Store download figures and external ratings are not reported here.

#### What I’d do differently

I’d capture gameplay screen recordings and in-match HUD screenshots early to complement the store key art, and run touch-latency tests across mid-range Android devices to tune hit feedback.

## Published journal

### Figma to React Native without losing the details

Turn Figma designs into React Native screens with a practical workflow for shared tokens, reusable components, app states, and device reviews.

Source: content/posts/figma-to-react-native.mdx

### Designing for thumbs: a guide to mobile reach

Design mobile layouts for real hands with practical checks for reach, touch targets, repeated actions, keyboard use, and accessible alternatives.

Source: content/posts/designing-for-thumbs.mdx

### React Native animation with a clear purpose

Use React Native animation to explain feedback and transitions, with practical guidance on interruption, reduced motion, and real-device testing.

Source: content/posts/react-native-animation.mdx

### Build a tiny mobile design system before screen one

Create a small mobile design system that connects Figma and React Native through shared colours, typography, spacing, components, and app states.

Source: content/posts/tiny-mobile-design-system.mdx

### What UI/UX design brings to React Native

How a UI/UX design perspective shapes React Native development: hierarchy, screen states, component decisions, review conversations, and trade-offs.

Source: content/posts/design-experience-and-code.mdx

### Tell a mobile app story in a portfolio case study

Write a mobile app case study that explains the problem, your role, design decisions, implementation trade-offs, evidence, and what you would do next.

Source: content/posts/portfolio-case-study-story.mdx
