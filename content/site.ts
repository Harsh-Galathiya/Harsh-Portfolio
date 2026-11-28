export type Mindset = "designer" | "developer";
export type SectionCopy = { eyebrow: string; heading: string; body: string; mindset: Mindset; cta?: { label: string; href: string } };

export const profile = {
  name: "Harsh Galathiya", firstName: "HARSH", lastName: "GALATHIYA",
  role: "UI/UX Designer & React Native Developer", shortRole: "UI/UX × React Native",
  location: "Gujarat, India", email: "uiharshgalathiya@gmail.com",
  hours: "Monday–Friday, 9:00 AM–6:00 PM IST", availability: "[Availability and preferred start date]",
  portrait: "/portrait.jpg", experience: "2 years in UI/UX design",
  tagline: "I design apps people remember, then build them to feel right.",
  statement: "Clear mobile experiences, from Figma to React Native. I bring design and development into the same conversation.",
  about: "I'm Harsh, a UI/UX designer with 2 years of experience and a React Native developer based in Gujarat, India.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harshgalathiya/" },
    { label: "GitHub", href: "https://github.com/Harsh-Galathiya" },
    { label: "Behance", href: "https://www.behance.net/harshsager" },
  ],
};

// Confirm NEXT_PUBLIC_SITE_URL before publishing. The existing domain is a fallback.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://harshgalathiya.dev").replace(/\/$/, "");
export const navigation = [
  { label: "Work", href: "/work", hint: "Mobile app case studies and templates" },
  { label: "Services", href: "/services", hint: "UI/UX design and React Native development" },
  { label: "About", href: "/about", hint: "A designer who builds apps" },
  { label: "Journal", href: "/thoughts", hint: "Upcoming notes on design and code" },
  { label: "App icons", href: "/app-icon-studio", hint: "A browser tool for your next app" },
  { label: "Contact", href: "/contact", hint: "Start a project or discuss a role" },
];

export const seo = {
  home: { path: "/", title: "Harsh Galathiya | UI/UX Designer & React Native Developer", description: "Meet Harsh Galathiya, a UI/UX designer and React Native developer in Gujarat, India. Explore mobile app design, Figma to code, and ways to work together.", keyword: "UI/UX designer and React Native developer" },
  work: { path: "/work", title: "Mobile App Case Studies | Harsh Galathiya", description: "Explore Vocabwise, an English vocabulary learning app in development, plus mobile app case-study templates. See the problem, product decisions and build notes.", keyword: "mobile app case studies" },
  about: { path: "/about", title: "UI/UX Designer in Gujarat | About Harsh Galathiya", description: "Meet Harsh Galathiya, a UI/UX designer with 2 years of design experience and a React Native developer in Gujarat. Read about my approach to mobile apps.", keyword: "UI/UX designer in Gujarat" },
  journal: { path: "/thoughts", title: "UI/UX & React Native Journal | Harsh Galathiya", description: "Explore upcoming writing on mobile UI/UX, Figma to React Native, animation and small design systems. Preview the topics and suggest a question to cover.", keyword: "UI/UX and React Native" },
  contact: { path: "/contact", title: "Contact a React Native Developer | Harsh Galathiya", description: "Need a UI/UX designer and React Native developer for your mobile app or team? Contact Harsh Galathiya in Gujarat to discuss your goals, scope and next step.", keyword: "React Native developer" },
  services: { path: "/services", title: "React Native & UI/UX Services | Harsh Galathiya", description: "Plan your mobile app with UI/UX design, React Native development and Figma to code support. Explore the services and discuss a scope that fits your goals.", keyword: "React Native development services" },
  studio: { path: "/app-icon-studio", title: "App Icon Generator for iOS, Android & Expo", description: "Create iOS and Android app icon assets and Expo configuration from one image in your browser. Preview the shapes, choose a background and download your files.", keyword: "app icon generator" },
} as const;

export const home = {
  hero: { eyebrow: "UI/UX design · React Native · Gujarat, India", heading: "UI/UX designer. React Native developer.", body: "I'm Harsh Galathiya, a UI/UX designer with 2 years of design experience and a React Native developer. I shape mobile experiences in Figma and build for iOS and Android with Expo.", mindset: "designer", cta: { label: "See selected work", href: "/work" } } satisfies SectionCopy,
  heroLead: "I design apps people", heroHighlight: "remember,", heroEnd: "then build them to feel right.",
  hiringCta: "Hiring? Quick facts",
  stories: { eyebrow: "01 · Choose your path", heading: "Which story are *you* in?", body: "A new app, a growing team, or a product that needs a clearer direction.", mindset: "designer" } satisfies SectionCopy,
  workflow: { eyebrow: "02 · How I work", heading: "One app. *Four chapters.*", body: "Explore the steps from understanding the problem to planning a release. Scope and timing are agreed together.", mindset: "developer" } satisfies SectionCopy,
  work: { eyebrow: "03 · Work", heading: "Mobile apps, told as *stories.*", body: "Explore Vocabwise, an English vocabulary app in development, alongside two case-study templates. The case study shares what’s built and what still needs validation.", mindset: "designer", cta: { label: "Explore Vocabwise →", href: "/work#case-01" } } satisfies SectionCopy,
  services: { eyebrow: "04 · Capabilities", heading: "Design it. *Build it.*", body: "Make the next step clear for people using your app. Keep the design and implementation connected as it grows.", mindset: "developer", cta: { label: "Explore mobile app services →", href: "/services" } } satisfies SectionCopy,
  hiring: { eyebrow: "05 · For hiring teams", heading: "A designer who *builds apps.*", body: "Two roles, one view of the product. Here are the facts to help you assess a fit, with availability still to confirm.", mindset: "developer", cta: { label: "Discuss a role", href: "/contact" } } satisfies SectionCopy,
  journal: { eyebrow: "06 · Journal", heading: "Notes on *design and code.*", body: "Writing in progress on mobile UX and React Native. These are planned topics, with full articles to follow.", mindset: "designer", cta: { label: "Preview the journal →", href: "/thoughts" } } satisfies SectionCopy,
  closing: { eyebrow: "Your next chapter", heading: "Got an app idea? Let's write its *first chapter.*", body: "Tell me who the app is for and what they need to do. We can discuss the design, the build, and a sensible place to begin.", mindset: "designer", cta: { label: "Start a conversation", href: "/contact" } } satisfies SectionCopy,
};

export const stories = [
  { mono: "01 · For clients", headline: "Take your app idea to a clear next step.", desc: "Start with the people using your app and the problem to solve. Connect Figma design and React Native development in one conversation.", linkText: "Discuss your app idea →", href: "/contact", mindset: "designer" },
  { mono: "02 · For hiring teams", headline: "See the design and development fit.", desc: "Review my roles, 2 years of UI/UX experience and core toolkit. Then tell me where your mobile team needs support.", linkText: "View hiring quick facts →", href: "/#hiring", mindset: "developer" },
  { mono: "03 · For company owners", headline: "Keep decisions clear from the start.", desc: "Agree on the problem, scope and review points before the work begins. Keep design decisions visible as they become app screens.", linkText: "Explore how I work →", href: "/services", mindset: "developer" },
] satisfies { mono: string; headline: string; desc: string; linkText: string; href: string; mindset: Mindset }[];

export const chapters = [
  { num: "01", title: "The idea", screen: "wireframe", subtitle: "People · Problems · Flows", body: "We start with who will use the app and what gets in their way. I map the main journey so we can agree on what matters first.", mindset: "designer" },
  { num: "02", title: "The design", screen: "design", subtitle: "Figma · Layout · Feedback", body: "I shape the flow into screens with clear actions and useful feedback. We review the Figma design before moving into the build.", mindset: "designer" },
  { num: "03", title: "The build", screen: "code", subtitle: "React Native · Expo · Components", body: "I translate the agreed design into React Native components with Expo. We review the app's layout, interactions and states as the build takes shape.", mindset: "developer" },
  { num: "04", title: "The release", screen: "release", subtitle: "Checks · Assets · Handoff", body: "We agree on the checks and release tasks the app needs. The handoff covers the build, known issues and next steps for the team.", mindset: "developer" },
] as const;

export const services = [
  { num: "01", title: "Mobile UI/UX design", tags: ["Figma", "Mobile flows", "Prototypes"], desc: "Help people find their way through your app. I use Figma to connect user flows, screen layouts and interaction states.", description: "Make the main journey easier to follow, from the first screen to the task people came to complete. We agree which flows and screens to design before work starts.", highlights: ["Main user flows and screen structure", "Figma layouts and reusable design elements", "Loading, empty and error states", "Design review and implementation notes"], mindset: "designer" },
  { num: "02", title: "React Native development", tags: ["React Native", "Expo", "iOS & Android"], desc: "Bring your mobile design into a working app. React Native and Expo keep the iOS and Android build connected through a shared codebase.", description: "Build the agreed screens and interactions in React Native with Expo. We define platform needs, integrations and review points around your app's scope.", highlights: ["Cross-platform mobile app development", "Reusable screen components", "Interaction and screen-state review", "Build and handoff tasks agreed to scope"], mindset: "developer" },
  { num: "03", title: "Figma to React Native", tags: ["Design to code", "Components", "UI review"], desc: "Keep the details that make your design work. I connect Figma layouts and states to reusable React Native components.", description: "Turn an existing Figma design into app screens while keeping hierarchy, spacing and feedback in view. We review differences together and document the decisions.", highlights: ["Design review before implementation", "Shared colour, spacing and type decisions", "Components mapped to Figma elements", "UI review against the agreed design"], mindset: "developer" },
] satisfies { num: string; title: string; tags: string[]; desc: string; description: string; highlights: string[]; mindset: Mindset }[];

export const quickFacts = [
  { label: "Roles", val: profile.role }, { label: "Experience", val: profile.experience },
  { label: "Core toolkit", val: "Figma, React Native, Expo" }, { label: "Location", val: profile.location },
  { label: "Working hours", val: profile.hours }, { label: "Availability", val: profile.availability },
];

export type CaseStudy = { num: string; id: string; title: string; category: string; summary: string; role: string; timeline: string; stack: string; result: string; panelBg: string; mindset: Mindset; sections: { title: string; body: string; mindset: Mindset }[]; links: { label: string; href: string | null }[]; published: boolean };
export const cases: CaseStudy[] = [{
  num: "Case 01 · Mobile learning",
  id: "case-01",
  title: "Vocabwise",
  category: "English vocabulary",
  summary: "Vocabwise helps English learners understand new words, practice using them in context, and revisit them over time.",
  role: "Product UX and app development",
  timeline: "Ongoing",
  stack: "Expo, React Native, TypeScript, Expo Router, NativeWind",
  result: "Core learning flows built; learner outcomes not yet measured",
  panelBg: "#E8EDFF",
  mindset: "designer",
  published: true,
  sections: [
    { title: "Problem", body: "Recognizing a word doesn’t always mean you know how to use it. Learners need a clear meaning, a natural example, and a way to practice and return to words later. Explanations should also work for people with different English levels and native languages.", mindset: "designer" },
    { title: "Process and decisions", body: "The learning flow introduces a word, explains its meaning and use, then gives the learner a chance to check their understanding. Home guides learners toward a next lesson or relevant review. Explore and saved-word practice let them browse and revisit vocabulary. Native-language support helps make explanations more accessible.", mindset: "designer" },
    { title: "Build notes", body: "Vocabwise is a mobile-first app built with Expo and React Native. It includes onboarding, vocabulary lessons, answer feedback, word collections, review flows, and local learning progress. The design uses a fixed indigo identity, with Pip the fox as a supporting learning companion.", mindset: "developer" },
    { title: "Result", body: "The project includes connected onboarding and learning screens, four main app tabs, and local progress storage. The product is still in development; there are no verified learner outcomes or measured learning results to report yet.", mindset: "developer" },
    { title: "What I’d do differently", body: "I’d validate the lesson flow with English learners earlier, especially whether the definitions, examples, and native-language support make each word easier to understand and remember.", mindset: "designer" },
  ],
  links: [],
}, ...[2, 3].map((n): CaseStudy => ({
  num: `Case 0${n} · Template`, id: `case-0${n}`, title: `[App name ${n}]`, category: "Project details to add",
  summary: "[One sentence explaining who the app helps and what it helps them do.]",
  role: "[Your role and responsibilities]", timeline: "[Project timeline]", stack: "[Tools used on this project]", result: "[Verified result and evidence]",
  panelBg: n === 2 ? "#E8EDFF" : "#DDE0FF", mindset: "designer", published: false,
  sections: [
    { title: "Problem", body: "[Who needed help, what got in their way, and the research or context behind the problem.]", mindset: "designer" },
    { title: "Process and decisions", body: "[The flows explored, design decisions made, and why they suited the people using the app.]", mindset: "designer" },
    { title: "Build notes", body: "[Architecture, components, platform constraints and testing actually used on this project.]", mindset: "developer" },
    { title: "Result", body: "[Verified outcome, measurement period and evidence. If unmeasured, describe only what was delivered.]", mindset: "developer" },
    { title: "What I'd do differently", body: "[An honest trade-off, what you learned, and what you would change next time.]", mindset: "designer" },
  ],
  links: [{ label: "App Store", href: null }, { label: "Google Play", href: null }, { label: "Demo", href: null }, { label: "Repository", href: null }],
}))];

export const pages = {
  work: { eyebrow: "Work · Vocabwise and project templates", heading: "Mobile app case studies, told as *stories.*", body: "Explore Vocabwise, an English vocabulary app in development, and two project templates. The case study covers the problem, product decisions and build, while being clear about outcomes that have not yet been measured.", mindset: "designer" },
  about: { eyebrow: "About Harsh Galathiya", heading: "A UI/UX designer in Gujarat who *builds apps.*", body: "I'm Harsh Galathiya, a UI/UX designer with 2 years of design experience and a React Native developer in Gujarat, India. I use Figma, React Native and Expo to connect how a mobile app looks with how it works.", mindset: "designer" },
  journal: { eyebrow: "Journal · Writing in progress", heading: "UI/UX and React Native, *one detail at a time.*", body: "A journal about mobile app UI design and the work between Figma and React Native. Full articles are in progress. Preview the planned topics below, or send a question you'd like me to explore.", mindset: "designer" },
  contact: { eyebrow: "Contact", heading: "Talk to a React Native developer about your *next chapter.*", body: "Need a UI/UX designer and React Native developer for an app or a team role? Tell me who you're building for, what you need, and any dates you're working towards. Let's find a useful next step.", mindset: "developer" },
  services: { eyebrow: "Mobile app services", heading: "React Native development services, with *design in mind.*", body: "Make your app easier to use and keep its design connected to the build. Explore mobile UI/UX design, React Native development and Figma to React Native support, then discuss a scope that fits your project.", mindset: "developer" },
} satisfies Record<string, SectionCopy>;

export const about = {
  chapters: [
    { num: "Chapter 01", title: "Design first", desc: "Two years in UI/UX design have made me pay attention to the next step on a screen. I use Figma to work through layout, hierarchy and the choices people need to make.", mindset: "designer" },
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
  photoLabel: "Portrait to add", photoAlt: "[Harsh Galathiya portrait: describe the approved photo]",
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
  tap: "Tap for another thought", mascotLabel: "Show the mascot's next message", cta: "Start a project", emailLead: "or write to", status: "Discuss your next app", pages: "Explore the site", socials: "Find me elsewhere", finePrintTitle: "The fine print", finePrint: "UI/UX design in Figma. Mobile apps in React Native and Expo. Based in Gujarat, India.", closing: "You made it to the end. That deserves a hello.", back: "Back to chapter one", copyright: "Made different, on purpose.",
};

export const ui = {
  hire: "Let's talk", skip: "Skip to content", menuOpen: "Open navigation menu", menuClose: "Close navigation menu", servicesLink: "Explore mobile app services",
  workflowLabel: "Choose a chapter", workCases: "Mobile app case studies and project templates", role: "Role", stack: "Stack", result: "Result", timeline: "Timeline", readCase: "Explore this case-study template →", discussCase: "Discuss your mobile app →", draftNotice: "Template only. Replace bracketed fields with verified project details before publishing as a case study.",
  aboutStory: "My story in *three chapters.*", aboutPrinciples: "Three guiding *principles.*", toolbox: "The *toolbox.*", resume: "Discuss a role", readStory: "Read my story", included: "Scope to discuss", serviceCta: "Discuss this service →", workflow: "From the idea to the *handoff.*",
  featured: "First on the writing list", allEntries: "Planned articles", planned: "In progress", journalCta: "Suggest a journal topic →", topicDetails: "Preview the topic", relatedTopics: "Related writing plans", openingLabel: "Draft opening", outlineLabel: "Planned outline", draftPost: "This is an editorial preview, not a published article. The outline and draft opening may change.",
  notFound: { eyebrow: "404 · A missing chapter", heading: "This page took a *different turn.*", body: "The page may have moved, or the address may be incomplete. Return home or explore the mobile app work.", home: "Back to the home page", work: "Explore mobile app work" },
  error: { heading: "This chapter couldn't load.", body: "Try loading it again. If it still won't open, email me and tell me which page you were visiting.", retry: "Try loading again", email: "Email Harsh" },
  loading: "Loading the next chapter…", empty: "No published articles yet. Explore the planned topics or suggest a question.",
  mockup: { store: "Release planning", release: "Assets · Checks · Handoff", status: "Review before release", cta: "Continue", wireframe: "Primary action" },
  marquee: ["UI/UX design", "React Native", "Figma", "Expo", "Mobile app design", "Design to React Native"],
};



export type JournalBrief = { slug: string; title: string; description: string; keyword: string; intent: string; category: string; mindset: Mindset; datePublished: string | null; readingTime: string; opening: string; outline: string[]; related: string[]; service: string; published: boolean };
export const journal: JournalBrief[] = [
  {
    slug: "figma-to-react-native", title: "Figma to React Native without losing the details",
    description: "Plan a Figma to React Native workflow that keeps spacing, screen states and interactions connected. Preview the outline and the questions this guide explores.",
    keyword: "Figma to React Native", intent: "Learn a practical design-to-code workflow", category: "Design to code", mindset: "developer", datePublished: null, readingTime: "[Reading time after editing]", published: false,
    opening: "A Figma screen shows a moment. A mobile app has to handle what happens before and after it: a loading request, a long label, an empty list, or a keyboard covering the next action. Moving from Figma to React Native starts with making those moments visible. This guide will explore a small workflow for agreeing on screen states, mapping reusable elements, and reviewing an implementation against its design. The aim is to give designers and developers a shared way to discuss the details before those details turn into rework.",
    outline: ["Start with the user flow, not an isolated screen", "List loading, empty and error states", "Agree on spacing, colour and type", "Map Figma elements to components", "Review keyboard and platform behaviour", "Compare the build and document trade-offs"],
    related: ["tiny-mobile-design-system", "react-native-animation"], service: "/services",
  },
  {
    slug: "designing-for-thumbs", title: "Designing for thumbs: a guide to mobile reach",
    description: "Explore mobile thumb reach, touch targets and one-handed use. Preview a guide to reviewing app layouts across different grips, screen sizes and tasks.",
    keyword: "mobile thumb reach", intent: "Understand mobile ergonomics and review layouts", category: "Mobile UX", mindset: "designer", datePublished: null, readingTime: "[Reading time after editing]", published: false,
    opening: "A button can look perfectly placed on a desktop artboard and feel awkward on a phone. The difference may be the hand holding it, the size of the screen, or what someone is carrying while they use it. Designing for thumbs begins by noticing those conditions instead of treating one reach diagram as a rule for everyone. This guide will look at primary actions, repeated tasks, touch targets and alternative ways to complete a journey. It will also outline simple questions to bring into a hands-on review of a mobile layout.",
    outline: ["Consider the task, grip and screen size", "Find the actions people repeat", "Review primary-action placement", "Leave room around touch targets", "Provide alternatives to difficult gestures", "Review layouts on phones with different users"],
    related: ["tiny-mobile-design-system", "portfolio-case-study-story"], service: "/services",
  },
  {
    slug: "react-native-animation", title: "React Native animation with a clear purpose",
    description: "Plan React Native animation around feedback, continuity and reduced motion. Preview a guide to choosing useful transitions and checking them on real devices.",
    keyword: "React Native animation", intent: "Plan and evaluate useful mobile animation", category: "React Native", mindset: "developer", datePublished: null, readingTime: "[Reading time after editing]", published: false,
    opening: "An animation should help someone understand what just happened or where they can go next. A screen transition can preserve context; a small response can confirm a tap. Extra movement can also slow a task down or make an interface uncomfortable. Before choosing an animation technique in React Native, it helps to name the purpose of the movement and the state it explains. This guide will explore that planning step, along with interruption, reduced motion and device testing. Performance claims will need measurements from the actual app, rather than assumptions from a polished demo.",
    outline: ["Name the purpose of each movement", "Connect animation to component state", "Choose an approach for the interaction", "Handle interrupted transitions", "Respect reduced-motion preferences", "Measure and review on representative devices"],
    related: ["figma-to-react-native", "tiny-mobile-design-system"], service: "/services",
  },
  {
    slug: "tiny-mobile-design-system", title: "Build a tiny mobile design system before screen one",
    description: "Plan a small mobile design system with shared colour, type, spacing and states. Preview a Figma to React Native approach that leaves room for change.",
    keyword: "mobile design system", intent: "Start a small system shared by design and development", category: "Design systems", mindset: "designer", datePublished: null, readingTime: "[Reading time after editing]", published: false,
    opening: "A small app does not need a library of every component it might use someday. It does need a few decisions that screens can share: how text is arranged, which colour signals an action, how spacing works, and what feedback looks like. A tiny mobile design system makes those decisions easier to find and discuss. This guide will explore a starting set in Figma and how it can connect to React Native components. It will also ask when to add a pattern, when to keep an exception, and how to make changes visible to the team.",
    outline: ["Define the smallest useful set of decisions", "Choose semantic colours and text styles", "Agree on spacing and component states", "Connect Figma elements to React Native", "Document exceptions with their reasons", "Grow the system when patterns repeat"],
    related: ["figma-to-react-native", "design-experience-and-code"], service: "/services",
  },
  {
    slug: "design-experience-and-code", title: "What two years of UI/UX design bring to code",
    description: "Preview a reflection on two years of UI/UX design and the move into React Native, from clearer screen states to more useful conversations about trade-offs.",
    keyword: "UI/UX design and React Native", intent: "Understand a designer's approach to mobile development", category: "Design practice", mindset: "designer", datePublished: null, readingTime: "[Reading time after editing]", published: false,
    opening: "Two years in UI/UX design have given me a way to look at a screen before thinking about its components. I ask what the person using it needs to notice, what they can do next, and what happens if that action does not work. React Native brings those questions into implementation. This planned reflection will connect that design perspective with the decisions involved in building mobile interfaces. I will add examples from verified work before publication, including the choices that held up, the ones that changed, and the questions I still need to test.",
    outline: ["Start with the action a screen needs to support", "Translate hierarchy into layout decisions", "Give non-ideal states the same attention", "Discuss design constraints in code reviews", "Add examples from verified project work", "Identify questions to explore next"],
    related: ["figma-to-react-native", "portfolio-case-study-story"], service: "/about",
  },
  {
    slug: "portfolio-case-study-story", title: "Tell a mobile app story in a portfolio case study",
    description: "Plan a mobile app case study around the problem, your decisions and verified outcomes. Preview an outline that gives design and development equal context.",
    keyword: "mobile app case study", intent: "Structure an honest portfolio case study", category: "Portfolio", mindset: "designer", datePublished: null, readingTime: "[Reading time after editing]", published: false,
    opening: "A gallery of screens can show visual care without explaining what the work achieved. A useful mobile app case study gives those screens context: who needed help, what made the task difficult, and which decisions changed the experience. It also explains the author's role and the limits of the evidence. This guide will explore a structure that connects the problem, design choices and build notes without turning a project into a success story it cannot support. Where a result has not been measured, the case study should say what was delivered and what remains unknown.",
    outline: ["Open with the user and the problem", "Make your role and project scope explicit", "Explain decisions with supporting evidence", "Connect design choices to build constraints", "Separate measured results from assumptions", "Close with trade-offs and next steps"],
    related: ["design-experience-and-code", "designing-for-thumbs"], service: "/work",
  },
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
