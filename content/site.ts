export type Mindset = "designer" | "developer";
export type ServiceSlug = "mobile-ui-ux-design" | "react-native-development" | "figma-to-react-native";
export type SectionCopy = { eyebrow: string; heading: string; body: string; mindset: Mindset; cta?: { label: string; href: string } };

export const profile = {
  name: "Harsh Galathiya", firstName: "HARSH", lastName: "GALATHIYA",
  role: "React Native Developer & UI/UX Designer", shortRole: "React Native × UI/UX",
  location: "Gujarat, India", email: "uiharshgalathiya@gmail.com",
  hours: "Monday–Friday, 9:00 AM–6:00 PM IST", availability: "Project availability confirmed by email",
  portrait: "/mascot.png",
  resume: "/resume/Harsh_Galathiya_React_Native.pdf",
  currentCompany: "Globalia Soft LLP",
  tagline: "I design apps people remember, then build them to feel right.",
  statement: "Clear mobile experiences, from Figma to React Native. I bring design and development into the same conversation.",
  about: "I'm Harsh, a React Native developer and UI/UX designer in Gujarat, India. My design background shapes the apps I build today.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harshgalathiya/" },
    { label: "GitHub", href: "https://github.com/Harsh-Galathiya" },
    { label: "Behance", href: "https://www.behance.net/harshsager" },
  ],
};

// The confirmed Cloudflare origin is the default; custom domains can override it at build time.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://app.harshgalathiya.workers.dev").replace(/\/$/, "");
export const navigation = [
  { label: "Work", href: "/work", hint: "Vocabwise, Gunfire Grid, and Summit Smash" },
  { label: "Services", href: "/services", hint: "UI/UX design and React Native development" },
  { label: "About", href: "/about", hint: "A designer who builds apps" },
  { label: "Journal", href: "/thoughts", hint: "Practical notes on design and code" },
  { label: "App icons", href: "/app-icon-studio", hint: "A browser tool for your next app" },
  { label: "Contact", href: "/contact", hint: "Start a project or discuss a role" },
];

export const seo = {
  home: { path: "/", title: "Harsh Galathiya | React Native Developer & UI/UX Designer", description: "Harsh Galathiya is a React Native developer and UI/UX designer in Gujarat, India. Explore iOS and Android apps, Expo development, and Figma to code.", keyword: "React Native developer and UI/UX designer" },
  work: { path: "/work", title: "Mobile App Case Studies | Harsh Galathiya", description: "Explore Vocabwise, Gunfire Grid, and Summit Smash: mobile apps and games built with React Native, Expo, and Android. See the UX decisions and visual assets.", keyword: "mobile app case studies" },
  about: { path: "/about", title: "React Native Developer | About Harsh Galathiya", description: "Meet Harsh Galathiya, a React Native developer and UI/UX designer in Gujarat. Explore my company experience, selected mobile apps, design background and resume.", keyword: "React Native developer in Gujarat" },
  journal: { path: "/thoughts", title: "UI/UX & React Native Journal | Harsh Galathiya", description: "Read practical articles on mobile UI/UX, Figma to React Native, purposeful animation, and small design systems by designer and developer Harsh Galathiya.", keyword: "UI/UX and React Native" },
  contact: { path: "/contact", title: "Contact a React Native Developer | Harsh Galathiya", description: "Need a UI/UX designer and React Native developer for your mobile app or team? Contact Harsh Galathiya in Gujarat to discuss your goals, scope and next step.", keyword: "React Native developer" },
  services: { path: "/services", title: "React Native & UI/UX Services | Harsh Galathiya", description: "Plan your mobile app with UI/UX design, React Native development and Figma to code support. Explore the services and discuss a scope that fits your goals.", keyword: "React Native development services" },
  studio: { path: "/app-icon-studio", title: "App Icon Generator for iOS, Android & Expo", description: "Create iOS and Android app icon assets and Expo configuration from one image in your browser. Preview the shapes, choose a background and download your files.", keyword: "app icon generator" },
} as const;

export const legalSeo = [
  { path: "/gunfire-grid/privacy-policy", title: "Gunfire Grid Privacy Policy | Harsh Galathiya", description: "Learn how Gunfire Grid stores local game data, downloads levels through Firebase, shows ads via Google AdMob, and handles privacy requests." },
  { path: "/summit-smash/privacy-policy", title: "Summit Smash Privacy Policy | Harsh Galathiya", description: "Read how Summit Smash: Leader Fight stores game progress on your device, uses device features, and handles support requests and privacy questions." },
] as const;

export const home = {
  hero: { eyebrow: "HARSH GALATHIYA / REACT NATIVE · UI/UX", heading: "React Native developer. UI/UX designer.", body: "I’m Harsh Galathiya, a React Native developer and UI/UX designer in Gujarat, India. I build iOS and Android apps with Expo, bringing thoughtful design into every screen.", mindset: "developer", cta: { label: "See selected work", href: "/work" } } satisfies SectionCopy,
  heroLead: "I design apps people", heroHighlight: "remember,", heroEnd: "then build them to feel right.",
  hiringCta: "Hiring? Quick facts",
  stories: { eyebrow: "01 · Choose your path", heading: "Which story are *you* in?", body: "A new app, a growing team, or a product that needs a clearer direction.", mindset: "designer" } satisfies SectionCopy,
  workflow: { eyebrow: "02 · How I work", heading: "One app. *Four chapters.*", body: "Explore the steps from understanding the problem to planning a release. Scope and timing are agreed together.", mindset: "developer" } satisfies SectionCopy,
  work: { eyebrow: "03 · Work", heading: "Mobile apps, told as *stories.*", body: "Explore three mobile projects across learning and arcade gaming: Vocabwise, Gunfire Grid, and Summit Smash: Leader Fight.", mindset: "designer", cta: { label: "Explore all three projects →", href: "/work#case-01" } } satisfies SectionCopy,
  services: { eyebrow: "04 · Capabilities", heading: "Design it. *Build it.*", body: "Make the next step clear for people using your app. Keep the design and implementation connected as it grows.", mindset: "developer", cta: { label: "Explore mobile app services →", href: "/services" } } satisfies SectionCopy,
  hiring: { eyebrow: "05 · For hiring teams", heading: "App development, with *a designer’s eye.*", body: "I work as a React Native developer at Globalia Soft LLP, building on my UI/UX design background. Explore my selected apps and company experience to see where I can support your team.", mindset: "developer", cta: { label: "Discuss a role", href: "/contact" } } satisfies SectionCopy,
  journal: { eyebrow: "06 · Journal", heading: "Notes on *design and code.*", body: "Practical notes on mobile UX, Figma to React Native, and the decisions that connect design and development.", mindset: "designer", cta: { label: "Read the journal →", href: "/thoughts" } } satisfies SectionCopy,
  closing: { eyebrow: "Your next chapter", heading: "Got an app idea? Let's write its *first chapter.*", body: "Tell me who the app is for and what they need to do. We can discuss the design, the build, and a sensible place to begin.", mindset: "designer", cta: { label: "Start a conversation", href: "/contact" } } satisfies SectionCopy,
};

export const stories = [
  { mono: "01 · For clients", headline: "Take your app idea to a clear next step.", desc: "Start with the people using your app and the problem to solve. Connect Figma design and React Native development in one conversation.", linkText: "Discuss your app idea →", href: "/contact", mindset: "designer" },
  { mono: "02 · For hiring teams", headline: "See the design and development fit.", desc: "Review my React Native work, UI/UX background and company experience. Then tell me where your mobile team needs support.", linkText: "View hiring quick facts →", href: "/#hiring", mindset: "developer" },
  { mono: "03 · For company owners", headline: "Keep decisions clear from the start.", desc: "Agree on the problem, scope and review points before the work begins. Keep design decisions visible as they become app screens.", linkText: "Explore how I work →", href: "/services", mindset: "developer" },
] satisfies { mono: string; headline: string; desc: string; linkText: string; href: string; mindset: Mindset }[];

export const chapters = [
  { num: "01", title: "The idea", screen: "wireframe", subtitle: "People · Problems · Flows", body: "We start with who will use the app and what gets in their way. I map the main journey so we can agree on what matters first.", mindset: "designer" },
  { num: "02", title: "The design", screen: "design", subtitle: "Figma · Layout · Feedback", body: "I shape the flow into screens with clear actions and useful feedback. We review the Figma design before moving into the build.", mindset: "designer" },
  { num: "03", title: "The build", screen: "code", subtitle: "React Native · Expo · Components", body: "I translate the agreed design into React Native components with Expo. We review the app's layout, interactions and states as the build takes shape.", mindset: "developer" },
  { num: "04", title: "The release", screen: "release", subtitle: "Checks · Assets · Handoff", body: "We agree on the checks and release tasks the app needs. The handoff covers the build, known issues and next steps for the team.", mindset: "developer" },
] as const;

export const services = [
  { num: "01", slug: "mobile-ui-ux-design" as const, title: "Mobile UI/UX design", tags: ["Figma", "Mobile flows", "Prototypes"], desc: "Help people find their way through your app. I use Figma to connect user flows, screen layouts and interaction states.", description: "Make the main journey easier to follow, from the first screen to the task people came to complete. We agree which flows and screens to design before work starts.", highlights: ["Main user flows and screen structure", "Figma layouts and reusable design elements", "Loading, empty and error states", "Design review and implementation notes"], mindset: "designer" },
  { num: "02", slug: "react-native-development" as const, title: "React Native development", tags: ["React Native", "Expo", "iOS & Android"], desc: "Bring your mobile design into a working app. React Native and Expo keep the iOS and Android build connected through a shared codebase.", description: "Build the agreed screens and interactions in React Native with Expo. We define platform needs, integrations and review points around your app's scope.", highlights: ["Cross-platform mobile app development", "Reusable screen components", "Interaction and screen-state review", "Build and handoff tasks agreed to scope"], mindset: "developer" },
  { num: "03", slug: "figma-to-react-native" as const, title: "Figma to React Native", tags: ["Design to code", "Components", "UI review"], desc: "Keep the details that make your design work. I connect Figma layouts and states to reusable React Native components.", description: "Turn an existing Figma design into app screens while keeping hierarchy, spacing and feedback in view. We review differences together and document the decisions.", highlights: ["Design review before implementation", "Shared colour, spacing and type decisions", "Components mapped to Figma elements", "UI review against the agreed design"], mindset: "developer" },
] satisfies { num: string; slug: ServiceSlug; title: string; tags: string[]; desc: string; description: string; highlights: string[]; mindset: Mindset }[];

export const quickFacts = [
  { label: "Roles", val: profile.role }, { label: "Currently", val: `React Native Developer at ${profile.currentCompany}` },
  { label: "Selected work", val: "3 apps & games · 2 React Native projects" },
  { label: "Core toolkit", val: "React Native, Expo, Figma" }, { label: "Location", val: profile.location },
  { label: "Working hours", val: profile.hours }, { label: "Availability", val: profile.availability },
];

export type CaseAsset = { src: string; title: string; caption: string; alt: string };
export type CaseStudy = {
  num: string;
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  timeline: string;
  stack: string;
  result: string;
  panelBg: string;
  mindset: Mindset;
  icon?: { src: string; alt: string; caption?: string; padded?: boolean };
  banner?: CaseAsset;
  gallery?: CaseAsset[];
  sections: { title: string; body: string; mindset: Mindset }[];
  links: { label: string; href: string | null }[];
  published: boolean;
};
export const cases: CaseStudy[] = [{
  num: "Case 01 · Mobile learning",
  id: "case-01",
  slug: "vocabwise",
  title: "VocabWise",
  category: "English vocabulary",
  summary: "Vocabwise helps English learners understand new words, practice using them in context, and revisit them over time.",
  role: "Product UX and app development",
  timeline: "Ongoing",
  stack: "Expo, React Native, TypeScript, Expo Router, NativeWind",
  result: "Core learning flows built; learner outcomes not yet measured",
  panelBg: "#E8EDFF",
  mindset: "designer",
  published: true,
  icon: {
    src: "/apps/vocabwise/icon.webp",
    alt: "Vocabwise app icon featuring a tilted indigo rounded square with a white V mark and orange accent dot",
    caption: "Adaptive app icon mark designed around a tilted indigo tile and accent dot.",
    padded: true,
  },
  banner: {
    src: "/apps/vocabwise/feature-banner.jpg",
    title: "Feature graphic",
    caption: "Store feature banner introducing Pip the fox and multilingual English learning.",
    alt: "Vocabwise feature banner reading Learn English in your language with Pip the fox holding a book surrounded by greetings in ten languages",
  },
  gallery: [
    {
      src: "/apps/vocabwise/screen-native-language.jpg",
      title: "Native language",
      caption: "Onboarding picker so meanings, hints, and tips appear in the learner's language.",
      alt: "Vocabwise mobile screen showing native language selection with Spanish highlighted and search bar",
    },
    {
      src: "/apps/vocabwise/screen-meanings.jpg",
      title: "Word lesson",
      caption: "Teach, Explain, and Test steps with pronunciation, example sentence, and translation.",
      alt: "Vocabwise lesson screen teaching the word Pragmatic with definition, example sentence, audio button, and Spanish meaning",
    },
    {
      src: "/apps/vocabwise/screen-picture-word.jpg",
      title: "Picture words",
      caption: "Visual memory cards pairing Pip's illustrations with mnemonic tricks.",
      alt: "Vocabwise Picture word screen for drool showing a sleeping fox illustration with zoom callout and memory trick",
    },
    {
      src: "/apps/vocabwise/screen-quick-check.jpg",
      title: "Quick checks",
      caption: "Focused multiple-choice recall with an optional native-language toggle.",
      alt: "Vocabwise Quick check quiz asking what resilient means with three answer choices and Spanish toggle",
    },
    {
      src: "/apps/vocabwise/screen-daily-streak.jpg",
      title: "Daily streak",
      caption: "Lesson completion summary celebrating XP earned, new words, and streak days.",
      alt: "Vocabwise Lesson complete screen with Pip the fox celebrating 30 XP earned, 3 words learned, and a 2-day streak",
    },
    {
      src: "/apps/vocabwise/screen-progress.jpg",
      title: "Track progress",
      caption: "Profile overview tracking streak, XP, learned words, weekly goals, and badges.",
      alt: "Vocabwise Profile screen for learner Alex displaying 12 day streak, 1,240 total XP, 86 words, weekly goal tracker, and badges",
    },
  ],
  sections: [
    { title: "Problem", body: "Recognizing a word doesn’t always mean you know how to use it. Learners need a clear meaning, a natural example, and a way to practice and return to words later. Explanations should also work for people with different English levels and native languages.", mindset: "designer" },
    { title: "Process and decisions", body: "The learning flow introduces a word, explains its meaning and use, then gives the learner a chance to check their understanding. Home guides learners toward a next lesson or relevant review. Explore and saved-word practice let them browse and revisit vocabulary. Native-language support helps make explanations more accessible.", mindset: "designer" },
    { title: "Build notes", body: "Vocabwise is a mobile-first app built with Expo and React Native. It includes onboarding, vocabulary lessons, answer feedback, word collections, review flows, and local learning progress. The design uses a fixed indigo identity, with Pip the fox as a supporting learning companion.", mindset: "developer" },
    { title: "Result", body: "The project includes connected onboarding and learning screens, four main app tabs, and local progress storage. The product is still in development; there are no verified learner outcomes or measured learning results to report yet.", mindset: "developer" },
    { title: "What I’d do differently", body: "I’d validate the lesson flow with English learners earlier, especially whether the definitions, examples, and native-language support make each word easier to understand and remember.", mindset: "designer" },
  ],
  links: [],
}, {
  num: "Case 02 · Mobile game",
  id: "case-02",
  slug: "gun-fire-grid",
  title: "Gun Fire Grid: Shooting Puzzle",
  category: "Tactical puzzle game",
  summary: "Gunfire Grid is an Android tactical grid-puzzle game where players read enemy firing lanes, use cover, and clear levels within par.",
  role: "Game UI/UX and Android development",
  timeline: "Released",
  stack: "Android, Firebase Cloud Firestore, Local device storage",
  result: "Playable campaign chapters, local save system, and Cloud Firestore level delivery built",
  panelBg: "#F1E2CB",
  mindset: "developer",
  published: true,
  icon: {
    src: "/apps/gunfire-grid/icon.webp",
    alt: "Gunfire Grid app icon showing the headband character inside a golden crosshair target on a blue radial background",
    caption: "Launcher icon pairing the hero character with a golden crosshair target.",
    padded: false,
  },
  banner: {
    src: "/apps/gunfire-grid/feature-banner.webp",
    title: "Feature graphic",
    caption: "Store feature banner showcasing the isometric tactical grid, cover crates, and enemy firing lines.",
    alt: "Gunfire Grid feature graphic reading Anticipate the gunfire. Survive. with an isometric grid battle on cream graph paper",
  },
  gallery: [
    {
      src: "/apps/gunfire-grid/screen-title.jpg",
      title: "Home hub",
      caption: "Title screen with isometric preview, energy/coins bar, chapter progress, Shop, and Daily rewards.",
      alt: "Gunfire Grid home screen showing Level 24 Courtyard progress, Play button, Shop, and Daily rewards",
    },
    {
      src: "/apps/gunfire-grid/screen-gameplay.jpg",
      title: "Red lanes",
      caption: "Turn-by-turn grid puzzle with telegraphed dotted red firing lanes, cover crates, Undo, Hint, and Skip.",
      alt: "Gunfire Grid gameplay screen on Level 24 showing enemies, crates, red dotted firing lanes, and Undo Hint Skip controls",
    },
    {
      src: "/apps/gunfire-grid/screen-level-map.jpg",
      title: "Level map",
      caption: "Chapter progression map tracking stars per stage, par targets, enemy count, and reward chests.",
      alt: "Gunfire Grid Chapter 2 Courtyard level map highlighting Level 24 with star ratings, 5 enemies, Par 14, and Best 12",
    },
    {
      src: "/apps/gunfire-grid/screen-level-clear.jpg",
      title: "Level clear",
      caption: "Completion summary rewarding three-star ratings, coins, and XP toward the next level.",
      alt: "Gunfire Grid Level Clear screen displaying three gold stars, +120 coins, +45 XP, and Next Level button",
    },
    {
      src: "/apps/gunfire-grid/screen-daily-reward.jpg",
      title: "Daily rewards",
      caption: "Seven-day login streak calendar unlocking coins, hints, undos, energy, and a Day 7 Mega Chest.",
      alt: "Gunfire Grid Daily Reward screen showing a 7-day calendar with Day 4 +200 coins ready to claim and Day 7 Mega Chest",
    },
  ],
  sections: [
    { title: "Problem", body: "Turn-based tactical games on phones quickly feel unreadable if enemy sightlines and move limits take too many taps to parse. Players need to see every threat lane at a glance, plan around cover, and recover cleanly from a misstep.", mindset: "designer" },
    { title: "Process and decisions", body: "Built around a high-contrast graph-paper grid where dotted red lanes clearly telegraph enemy gunfire before each move. Supporting tools—Undo, Hint, and Skip—keep puzzles approachable, while par targets, 3-star ratings, chapter maps, and a 7-day reward loop encourage replayability.", mindset: "designer" },
    { title: "Build notes", body: "Built for Android with local device persistence for campaign progress, stars, coins, energy, power-ups, skins, and cached levels. Uses Google Firebase Cloud Firestore over HTTPS to download published levels and campaign settings without requiring an account.", mindset: "developer" },
    { title: "Result", body: "Delivered the full campaign loop across chapters, local progress storage, Cloud Firestore level syncing, and store visual assets. Player retention metrics and external ratings are not reported here.", mindset: "developer" },
    { title: "What I’d do differently", body: "I’d run playtests across wider phone aspect ratios earlier to fine-tune thumb reach between the grid board and bottom action buttons, and gather completion data per level to tune par thresholds.", mindset: "designer" },
  ],
  links: [{ label: "View Gun Fire Grid on Google Play", href: "https://play.google.com/store/apps/details?id=com.game.gunfiregrid" }, { label: "Privacy Policy", href: "/gunfire-grid/privacy-policy" }],
}, {
  num: "Case 03 · Arcade fighter",
  id: "case-03",
  slug: "summit-smash",
  title: "Summit Smash: Leader Fight",
  category: "Mobile fighting game",
  summary: "Summit Smash: Leader Fight is a stylized low-poly arcade fighting game featuring versus arenas, unlockable outfits, and offline local progression.",
  role: "Game UI/UX and React Native development",
  timeline: "Released",
  stack: "React Native, AsyncStorage, Android",
  result: "Offline battle progression, unlockable roster & arenas, and brand key art shipped",
  panelBg: "#FDE8D7",
  mindset: "developer",
  published: true,
  icon: {
    src: "/apps/summit-smash/icon.jpg",
    alt: "Summit Smash: Leader Fight app icon showing two stylized cartoon fighters facing off across an orange and navy split backdrop with bold gold SUMMIT SMASH lettering",
    caption: "Split-screen versus app icon pairing both low-poly fighters with the gold wordmark.",
    padded: false,
  },
  banner: {
    src: "/apps/summit-smash/feature-banner.jpg",
    title: "Feature graphic",
    caption: "Arena key art placing both low-poly fighters under stadium floodlights on a mountain summit.",
    alt: "Summit Smash feature graphic showing two low-poly fighters in an illuminated mountain summit ring with the gold SUMMIT SMASH logo",
  },
  sections: [
    { title: "Problem", body: "Mobile arcade fighters often gate quick matches behind online logins, cluttered overlays, or aggressive ad prompts. Players want immediate pick-up-and-play bouts with clear progression and responsive tactile feedback.", mindset: "designer" },
    { title: "Process and decisions", body: "Designed around bold low-poly character contrast, clear orange-and-indigo arena theming, and instant local progression—tracking battles fought, win streaks, coins, diamonds, and unlockable characters, outfits, and arenas without account friction.", mindset: "designer" },
    { title: "Build notes", body: "Built in React Native for Android with AsyncStorage persistence for local battle stats, currencies, unlocked roster items, and player preferences. Integrates device vibration haptics for battle hits and configurable screen shake settings, with zero third-party ad SDKs or trackers.", mindset: "developer" },
    { title: "Result", body: "Shipped the complete offline arcade battle loop, in-game shop for virtual currencies, haptic settings, and store key art (app icon and feature graphic). Store download figures and external ratings are not reported here.", mindset: "developer" },
    { title: "What I’d do differently", body: "I’d capture gameplay screen recordings and in-match HUD screenshots early to complement the store key art, and run touch-latency tests across mid-range Android devices to tune hit feedback.", mindset: "designer" },
  ],
  links: [{ label: "Privacy Policy", href: "/summit-smash/privacy-policy" }],
}];

export const pages = {
  work: { eyebrow: "Work · Vocabwise, Gunfire Grid & Summit Smash", heading: "Mobile app case studies, told as *stories.*", body: "Explore three mobile apps and games—Vocabwise, Gunfire Grid, and Summit Smash: Leader Fight—covering the UX decisions, technical build, and visual assets.", mindset: "designer" },
  about: { eyebrow: "About Harsh Galathiya", heading: "Built on design. *Building with React Native.*", body: "I'm Harsh Galathiya, a React Native developer at Globalia Soft LLP and a UI/UX designer in Gujarat, India. I started in interface design and now bring that same attention to the mobile apps I build, from Figma screens to working features.", mindset: "developer" },
  journal: { eyebrow: "Journal · Design and code", heading: "UI/UX and React Native, *one detail at a time.*", body: "Practical articles on mobile UX, Figma to React Native, purposeful animation, and the decisions that connect design and development.", mindset: "designer" },
  contact: { eyebrow: "Contact", heading: "Your next app starts with *hello.*", body: "Need a React Native developer or UI/UX designer? Share your app idea, existing Figma, or team role, plus the timing you have in mind.", mindset: "developer" },
  services: { eyebrow: "Mobile app services", heading: "React Native development services, with *design in mind.*", body: "Make your app easier to use and keep its design connected to the build. Explore mobile UI/UX design, React Native development and Figma to React Native support, then discuss a scope that fits your project.", mindset: "developer" },
} satisfies Record<string, SectionCopy>;

export const about = {
  experience: [
    { company: "Globalia Soft LLP", location: "Surat", role: "React Native Developer", start: "2025-09", end: null, dates: "Sept 2025 — Present", type: "Current role", summary: "Building React Native apps with APIs, state management and reusable components, while keeping the interface fast and consistent across devices.", highlights: ["Develop features with clients and teams around project requirements.", "Improve performance, animation and UI across devices.", "Fix bugs, refactor code, and test updates to improve app quality."] },
    { company: "MGPS LTD", location: "Ahmedabad", role: "UI/UX Designer & App Developer", start: "2024-05", end: "2025-03", dates: "May 2024 — Mar 2025", type: "Employment", summary: "Designed mobile app interfaces and user flows around business goals, working closely with developers to carry the design into implementation.", highlights: ["Created clear flows for mobile interactions and engagement.", "Collaborated with developers to keep implementation aligned with the design."] },
    { company: "Freelance", location: "Ahmedabad", role: "UI/UX Designer", start: "2024-01", end: "2024-04", dates: "Jan 2024 — Apr 2024", type: "Client work", summary: "Created website and dashboard designs for clients, connecting their goals with the needs of the people using each product.", highlights: ["Aligned designs with client goals and user expectations.", "Delivered visual and functional designs tailored to each project."] },
    { company: "QFONAPP LTD", location: "Ahmedabad", role: "Assistant UI/UX Designer", start: "2023-07", end: "2023-12", dates: "Jul 2023 — Dec 2023", type: "Employment", summary: "Designed interfaces for mobile apps, websites and dashboards, and contributed to game design projects.", highlights: ["Managed design tasks across platforms with a consistent, user-focused approach.", "Nominated twice for Employee of the Month."] },
    { company: "Felix-IT Systems", location: "Ahmedabad", role: "UI/UX Design Intern", start: "2023-02", end: "2023-07", dates: "Feb 2023 — Jul 2023", type: "Internship", summary: "Built a foundation in wireframing, prototyping and design systems through practical projects and case studies.", highlights: ["Applied UI/UX principles to hands-on design work."] },
  ],
  chapters: [
    { num: "Chapter 01", title: "Design first", desc: "My UI/UX work across mobile apps, websites and dashboards taught me to start with people. I use Figma to work through layout, hierarchy and the choices they need to make.", mindset: "designer" },
    { num: "Chapter 02", title: "Then the code", desc: "React Native brings those decisions onto a phone. Building a screen makes me consider how its layout, content and feedback behave beyond the design file.", mindset: "developer" },
    { num: "Chapter 03", title: "Now, both", desc: "I bring design and development into the same conversation. I want the important details to stay visible as a Figma screen becomes a working app with Expo.", mindset: "designer" },
  ],
  principles: [
    { title: "Make the next step clear", desc: "People shouldn't have to decode a screen. Start with what they need to do, then use labels, hierarchy and feedback to guide them.", mindset: "designer" },
    { title: "Design for the whole moment", desc: "A screen needs more than its ideal state. Consider what happens when content is missing, something is loading, or an action needs another try.", mindset: "designer" },
    { title: "Keep decisions connected", desc: "Design choices need a reason that survives the move into code. Review the implementation against that reason, as well as the layout.", mindset: "developer" },
  ],
  toolbox: [{ category: "Interface design", items: ["Figma"] }, { category: "Mobile development", items: ["React Native", "Expo"] }],
  working: { eyebrow: "Working together", heading: "Clear decisions. *Shared context.*", body: "Before work begins, let's agree on the scope, check-in rhythm and handoff. Reviews should explain what changed, why it changed, and what needs your input, so the design and build move forward together.", mindset: "developer" } satisfies SectionCopy,
  photoLabel: "Design and development, connected.", photoAlt: "Illustrated portrait of Harsh Galathiya",
};

export const contact = {
  topics: ["Starting a project", "Hiring for a role", "Collaboration", "Just saying hi"],
  linksTitle: "Get in touch", channels: "Direct channels", status: "Working hours", statusBody: "Project availability and start dates are agreed by email.",
  formTitle: "Prepare an email", helper: "This form prepares a draft in your email app. Review it there and press send. Your message is not sent by this website.",
  labels: { topic: "What would you like to discuss?", name: "Your name", email: "Your email", message: "What are you working on?" },
  placeholders: { name: "Alex Morgan", email: "alex@example.com", message: "Who is the app for? What do you need help with? Include a timeline if you have one." },
  errors: { name: "Add your name so I know who I'm speaking with.", email: "Enter a complete email address, such as alex@example.com.", message: "Add a few details about your app, role or question.", failed: "The email draft couldn't be prepared. Copy your message and email me directly." },
  button: "Open email draft →", loading: "Preparing your draft…", prepared: "Your draft is ready to open", success: "If your email app opened, review the draft and press send. Nothing has been sent yet. If it didn't open, email me directly using the address below.", again: "Edit your message", fallback: "Email Harsh directly",
};

export const footer = {
  eyebrow: "The sign-off", heading: "Make something *different.*", body: "Designed with intent. Built to feel right. Bring the idea; let's find its next step.",
  lines: ["A good first chapter starts with hello.", "Got an app idea? I'm all ears. And glasses.", "Small screen. Plenty of possibilities.", "Your next app could start right here.", "Still here? The contact page is a good next stop."],
  tap: "Tap for another thought", mascotLabel: "Show the mascot's next message", cta: "Start a project", emailLead: "or write to", status: "Discuss your next app", pages: "Explore the site", socials: "Find me elsewhere", finePrintTitle: "The fine print", finePrint: "Mobile apps in React Native and Expo. UI/UX design in Figma. Based in Gujarat, India.", closing: "You made it to the end. That deserves a hello.", back: "Back to chapter one", copyright: "Made different, on purpose.",
};

export const ui = {
  hire: "Let's talk", skip: "Skip to content", menuOpen: "Open navigation menu", menuClose: "Close navigation menu", servicesLink: "Explore mobile app services",
  workflowLabel: "Choose a chapter", workCases: "Mobile app and game case studies", role: "Role", stack: "Stack", result: "Result", timeline: "Timeline", readCase: "Explore this case study →", discussCase: "Discuss your mobile app →", draftNotice: "Template only. Replace bracketed fields with verified project details before publishing as a case study.",
  aboutStory: "My story in *three chapters.*", aboutPrinciples: "Three guiding *principles.*", toolbox: "The *toolbox.*", resume: "Discuss a role", readStory: "Read my story", included: "Scope to discuss", serviceCta: "Discuss this service →", workflow: "From the idea to the *handoff.*",
  featured: "Featured article", allEntries: "All articles", planned: "Published", journalCta: "Suggest a journal topic →", topicDetails: "Read the article", relatedTopics: "Related articles", openingLabel: "Introduction", outlineLabel: "In this article", draftPost: "Practical notes on design and mobile development.",
  notFound: { eyebrow: "404 · A missing chapter", heading: "This page took a *different turn.*", body: "The page may have moved, or the address may be incomplete. Return home or explore the mobile app work.", home: "Back to the home page", work: "Explore mobile app work" },
  error: { heading: "This chapter couldn't load.", body: "Try loading it again. If it still won't open, email me and tell me which page you were visiting.", retry: "Try loading again", email: "Email Harsh" },
  loading: "Loading the next chapter…", empty: "More articles are on the way. Explore the journal or suggest a question.",
  mockup: { store: "Release planning", release: "Assets · Checks · Handoff", status: "Review before release", cta: "Continue", wireframe: "Primary action" },
  marquee: ["UI/UX design", "React Native", "Figma", "Expo", "Mobile app design", "Design to React Native"],
};



export type JournalBrief = { slug: string; title: string; description: string; keyword: string; intent: string; category: string; mindset: Mindset; datePublished: string | null; readingTime: string; opening: string; outline: string[]; related: string[]; service: string; published: boolean };
export const journal: JournalBrief[] = [
  {
    "slug": "figma-to-react-native",
    "title": "Figma to React Native without losing the details",
    "description": "Turn Figma designs into React Native screens with a practical workflow for shared tokens, reusable components, app states, and device reviews.",
    "keyword": "Figma to React Native",
    "intent": "Learn a practical design-to-code workflow",
    "category": "Design to code",
    "mindset": "developer",
    "datePublished": "2026-12-17",
    "readingTime": "4 min read",
    "published": true,
    "opening": "A Figma screen captures a moment. An app has to handle the moments around it: a slow request, a long name, an empty list, or a keyboard covering the next action. A useful design-to-code workflow makes those situations part of the design, rather than surprises during development.\n\nThe aim is to preserve the reason behind the layout. A button is prominent because it moves someone forward. A label sits beside a value because they belong together. When the implementation keeps those relationships intact, the result can adapt to real devices without losing the design.",
    "outline": [
      "Start with the journey",
      "Agree on a small set of shared decisions",
      "Build components around behaviour",
      "Give imperfect states a design",
      "Review the app on a device",
      "Make the handoff a shared review",
      "A checklist for your next screen",
      "Further reading"
    ],
    "related": [
      "tiny-mobile-design-system",
      "react-native-animation"
    ],
    "service": "/services"
  },
  {
    "slug": "designing-for-thumbs",
    "title": "Designing for thumbs: a guide to mobile reach",
    "description": "Design mobile layouts for real hands with practical checks for reach, touch targets, repeated actions, keyboard use, and accessible alternatives.",
    "keyword": "mobile thumb reach",
    "intent": "Understand mobile ergonomics and review layouts",
    "category": "Mobile UX",
    "mindset": "designer",
    "datePublished": "2026-12-17",
    "readingTime": "4 min read",
    "published": true,
    "opening": "A button can look perfectly placed on an artboard and feel awkward on a phone. Someone may be holding a bag, using their non-dominant hand, or trying to complete a task while standing. The screen is only one part of that interaction.\n\nDesigning for thumbs starts with the task and the conditions around it. A reach diagram can be a useful prompt, but it does not represent every hand, grip, device, or access need. The useful question is whether the people using the app can complete important actions comfortably and reliably.",
    "outline": [
      "Find the actions people repeat",
      "Give touch targets room",
      "Place the next action with context",
      "Include the keyboard in the layout",
      "Offer alternatives to difficult gestures",
      "Test with hands, not only frames",
      "A practical review",
      "Sources"
    ],
    "related": [
      "tiny-mobile-design-system",
      "portfolio-case-study-story"
    ],
    "service": "/services"
  },
  {
    "slug": "react-native-animation",
    "title": "React Native animation with a clear purpose",
    "description": "Use React Native animation to explain feedback and transitions, with practical guidance on interruption, reduced motion, and real-device testing.",
    "keyword": "React Native animation",
    "intent": "Plan and evaluate useful mobile animation",
    "category": "React Native",
    "mindset": "developer",
    "datePublished": "2026-12-17",
    "readingTime": "4 min read",
    "published": true,
    "opening": "Before choosing an animation tool, finish this sentence: this movement helps someone understand what changed. If the answer is unclear, the movement may be adding work to the experience.\n\nA small press response can confirm input. A panel transition can show where a detail view came from. Motion can make an interface easier to follow, but it should not delay a routine task or hide information that is already available.",
    "outline": [
      "Give each movement a purpose",
      "Keep product state independent",
      "Choose the simplest suitable approach",
      "Design the interruption",
      "Respect reduced motion",
      "Measure the whole interaction",
      "Before adding another animation",
      "Sources"
    ],
    "related": [
      "figma-to-react-native",
      "tiny-mobile-design-system"
    ],
    "service": "/services"
  },
  {
    "slug": "tiny-mobile-design-system",
    "title": "Build a tiny mobile design system before screen one",
    "description": "Create a small mobile design system that connects Figma and React Native through shared colours, typography, spacing, components, and app states.",
    "keyword": "mobile design system",
    "intent": "Start a small system shared by design and development",
    "category": "Design systems",
    "mindset": "designer",
    "datePublished": "2026-12-17",
    "readingTime": "4 min read",
    "published": true,
    "opening": "A small app does not need a library of every component it might use someday. It does need a few decisions that screens can share. How is text organised? Which colour identifies an action? What does an error look like? How much space belongs between related elements?\n\nA tiny design system makes those decisions easy to find, discuss, and change. Its value is practical: it reduces repeated choices while helping the interface explain itself consistently.",
    "outline": [
      "Start with roles, not a huge library",
      "Give typography a clear hierarchy",
      "Choose spacing that expresses relationships",
      "Define components as stateful patterns",
      "Connect the design to the implementation",
      "Grow when a pattern earns its place",
      "Your first useful system",
      "Further reading"
    ],
    "related": [
      "figma-to-react-native",
      "design-experience-and-code"
    ],
    "service": "/services"
  },
  {
    "slug": "design-experience-and-code",
    "title": "What UI/UX design brings to React Native",
    "description": "How a UI/UX design perspective shapes React Native development: hierarchy, screen states, component decisions, review conversations, and trade-offs.",
    "keyword": "UI/UX design and React Native",
    "intent": "Understand a designer's approach to mobile development",
    "category": "Design practice",
    "mindset": "designer",
    "datePublished": "2026-12-17",
    "readingTime": "4 min read",
    "published": true,
    "opening": "My UI/UX design background shapes the questions I bring to a mobile screen. What should someone notice first? What can they do next? What happens if that action fails? React Native brings those questions into a working interface, where real content and device behaviour test the answers.\n\nDesign experience does not remove the need to learn engineering constraints. It gives me another way to reason about them. A layout decision is also a decision about hierarchy; a loading state is also a decision about confidence and waiting.",
    "outline": [
      "Start with the action the screen supports",
      "Carry visual hierarchy into code",
      "Treat non-ideal states as product work",
      "Make review conversations specific",
      "Keep project claims tied to evidence",
      "Keep learning across both roles",
      "Explore the work"
    ],
    "related": [
      "figma-to-react-native",
      "portfolio-case-study-story"
    ],
    "service": "/about"
  },
  {
    "slug": "portfolio-case-study-story",
    "title": "Tell a mobile app story in a portfolio case study",
    "description": "Write a mobile app case study that explains the problem, your role, design decisions, implementation trade-offs, evidence, and what you would do next.",
    "keyword": "mobile app case study",
    "intent": "Structure an honest portfolio case study",
    "category": "Portfolio",
    "mindset": "designer",
    "datePublished": "2026-12-17",
    "readingTime": "4 min read",
    "published": true,
    "opening": "A case study should help someone understand how you think, not make them search through every screen you produced. A client wants to see whether you understand a problem. A hiring manager wants to understand your contribution. A teammate wants to see how your decisions connect to the implementation.\n\nA useful story gives all three a clear path: context, decisions, evidence, and reflection. The screenshots support that path rather than replacing it.",
    "outline": [
      "Open with the problem and your role",
      "Select decisions that changed the experience",
      "Give each visual a job",
      "Connect design to implementation",
      "Separate delivery from measured outcomes",
      "Finish with a useful reflection",
      "A reader’s final checklist",
      "Continue exploring"
    ],
    "related": [
      "design-experience-and-code",
      "designing-for-thumbs"
    ],
    "service": "/work"
  }
];

// Supporting section labels, edited alongside the primary copy above.
export const labels = {
  "FooterLabel1": " (opens in a new tab)",
  "HomeServicesLabel1": "04 · Capabilities",
  "HomeServicesLabel2": "05 · For Hiring Teams",
  "AboutPageContentLabel1": "About Me",
  "AboutPageContentLabel2": "Narrative",
  "AboutPageContentLabel3": "Philosophy",
  "AboutPageContentLabel4": "Principle 0",
  "AboutPageContentLabel5": "Toolkit",
  "ThoughtsPageContentLabel1": "Journal",
  "ServicesPageContentLabel1": "Capabilities",
  "ServicesPageContentLabel2": "Workflow"
} as const;
