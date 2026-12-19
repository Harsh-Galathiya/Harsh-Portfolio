import { cases, journal, legalSeo, seo, services } from "./site";

const projectDescriptions: Record<string, string> = {
  vocabwise: "Explore VocabWise, an English vocabulary app built with Expo and React Native by Harsh Galathiya. See learning flows, UI decisions and actual app screens.",
  "gun-fire-grid": "Explore Gun Fire Grid: Shooting Puzzle, an Android tactical game by Harsh Galathiya. View gameplay screens, development decisions and the Google Play link.",
  "summit-smash": "Explore Summit Smash: Leader Fight, an offline Android arcade fighter by Harsh Galathiya. See React Native build decisions, local progression and game art.",
};
export const projectPages = cases.filter(project => project.published).map(project => ({
  path: `/work/${project.slug}`, title: `${project.title} | Harsh Galathiya`,
  description: projectDescriptions[project.slug] || project.summary,
}));

export const serviceGuides = {
  "mobile-ui-ux-design": {
    description: "Mobile UI/UX design with Harsh Galathiya: user flows, Figma screens, prototypes and interaction states, with a clear handoff into app development.",
    intro: "For a new mobile product or a flow that is difficult to use, begin with the task people need to complete. I connect the screen structure, visual hierarchy and feedback before implementation starts.",
    sections: [
      { title: "From a task to a reviewable flow", body: "Share the audience, the main task and any existing screens. We identify entry points, decisions and completion states, then agree which journey to explore first. Wireframes help expose missing steps before detailed visual work." },
      { title: "Screens that describe behaviour", body: "The Figma work covers the agreed screens alongside loading, empty, error and success states. Reusable design elements keep repeated actions consistent. A prototype helps us review navigation and feedback together; it does not replace testing with real users." },
      { title: "A handoff the developer can use", body: "We review the screen hierarchy, spacing, assets and component states. Open questions and platform differences are recorded before the build. The number of flows, prototype depth and review rounds are agreed around your scope." },
    ],
    projects: ["vocabwise", "gun-fire-grid"], articles: ["designing-for-thumbs", "tiny-mobile-design-system"],
    question: "Can you improve just one flow in an existing app?",
    answer: "Yes. Share the current flow, the difficulty users encounter and any evidence you already have. We can agree a focused set of screens and states rather than assuming the whole app needs redesigning.",
  },
  "react-native-development": {
    description: "React Native development with Harsh Galathiya: plan Expo app screens, reusable components, platform requirements and review points for iOS and Android.",
    intro: "For a mobile app that needs a working implementation, I build React Native screens and interactions around an agreed scope. Expo and a shared component structure help keep the iOS and Android work connected.",
    sections: [
      { title: "Define the build before adding screens", body: "Bring the designs, main journeys and required integrations. We review navigation, data needs, device features and platform constraints together. An existing repository can be the starting point; the work does not require a new app." },
      { title: "Build reusable behaviour", body: "Components need to handle real content, loading, failed requests and empty data. I connect layouts and interactions to these states and keep platform differences visible during reviews. VocabWise demonstrates learning flows and local progress; Summit Smash demonstrates an offline game loop and local persistence." },
      { title: "Agree what a handoff includes", body: "Device checks, build configuration, integrations and store submission tasks depend on the project. We identify responsibilities and known issues before handoff. Store approval and launch dates depend on checks outside the screen implementation and are not promised in advance." },
    ],
    projects: ["vocabwise", "summit-smash"], articles: ["react-native-animation", "figma-to-react-native"],
    question: "Can you work with our existing React Native team?",
    answer: "Share the repository setup, target platforms and responsibilities you need covered. We can discuss component work, screen implementation and UI review within your team's workflow. Availability is confirmed by email.",
  },
  "figma-to-react-native": {
    description: "Turn Figma designs into React Native screens with Harsh Galathiya. Review shared tokens, component behaviour, missing states and UI details on devices.",
    intro: "For teams with an existing Figma design, I translate the agreed layouts into reusable React Native components. The goal is to preserve the intent of the design as it adapts to real content and devices.",
    sections: [
      { title: "Review the design for implementation", body: "Share the Figma file, exported assets, fonts and interaction notes. We review navigation, repeated patterns and missing states before implementation. Long labels, keyboard behaviour and small-screen layouts are useful questions to resolve early." },
      { title: "Map design decisions to components", body: "Colours, spacing and type choices become shared implementation decisions. Repeated elements are mapped to component props and states. Platform differences are reviewed explicitly, including touch feedback and areas affected by device insets." },
      { title: "Review on a device, then document differences", body: "We compare the agreed design with the working screens using realistic content and states. Differences are discussed and recorded so that the design and code remain understandable to the next person. The service can cover a small screen set or a wider flow, depending on scope." },
    ],
    projects: ["vocabwise", "summit-smash"], articles: ["figma-to-react-native", "tiny-mobile-design-system"],
    question: "What do you need from my Figma file?",
    answer: "A viewable file with the relevant screens, reusable elements and assets is a useful start. Include interaction notes and target platforms if available. We identify missing states and agree the implementation scope together.",
  },
} satisfies Record<string, { description: string; intro: string; sections: { title: string; body: string }[]; projects: string[]; articles: string[]; question: string; answer: string }>;

export const servicePages = services.map(service => ({ path: `/services/${service.slug}`, title: `${service.title} | Harsh Galathiya`, description: serviceGuides[service.slug].description }));

// The same publication records drive static params, metadata, sitemap and checks.
// Adding a published project/article or a service includes it at the next build.
export const publishedPages: { path: string; title: string; description: string; lastModified?: string }[] = [
  ...Object.values(seo), ...legalSeo, ...projectPages, ...servicePages,
  ...journal.filter(post => post.published && post.datePublished).map(post => ({ path: `/thoughts/${post.slug}`, title: post.title, description: post.description, lastModified: post.datePublished! })),
];

export const commonQuestions = [
  { question: "Can you help with both app design and development?", answer: "I offer mobile UI/UX design, React Native development and Figma to React Native implementation. We can scope one part or connect the design and build, depending on what your app needs." },
  { question: "What should I send before discussing an app project?", answer: "Share who the app is for, the main problem, target platforms and any existing designs or code. Include timing and budget constraints so we can discuss a useful starting scope." },
  { question: "Are you available for a project or a React Native role?", answer: "I currently work as a React Native developer at Globalia Soft LLP in Gujarat, India. Project and role availability is confirmed by email; send the scope or job responsibilities to discuss the fit." },
  { question: "Where can a recruiter review your experience?", answer: "The About page includes company experience and a downloadable résumé. The project pages explain my role, technology choices and implementation decisions, while the journal shows my approach to design and code." },
];

export function connectionsForProject(slug: string) {
  const guides = services.filter(service => serviceGuides[service.slug].projects.includes(slug));
  const articleSlugs = new Set(guides.flatMap(service => serviceGuides[service.slug].articles));
  return { services: guides, articles: journal.filter(post => post.published && articleSlugs.has(post.slug)) };
}
