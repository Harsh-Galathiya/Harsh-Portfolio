import { about, cases, journal, navigation, profile, services, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const content = [
    `# ${profile.name} — ${profile.role}`,
    `> ${profile.statement}`,
    `${profile.name} is a React Native developer at ${profile.currentCompany} and a UI/UX designer based in ${profile.location}. His design background spans mobile apps, websites and dashboards.`,
    "## Pages",
    `- Home: ${siteUrl}`,
    ...navigation.map(page => `- ${page.label}: ${siteUrl}${page.href}`),
    `- Experience and résumé: ${siteUrl}/about#experience`,
    "## Experience",
    ...about.experience.map(job => `- ${job.company}, ${job.location}: ${job.role} (${job.dates}). ${job.summary}`),
    "## Selected apps and games",
    ...cases.filter(project => project.published).map(project => `- ${project.title}: ${project.summary} Stack: ${project.stack}. ${siteUrl}/work/${project.slug}`),
    "## Services",
    ...services.map(service => `- ${service.title}: ${service.description} ${siteUrl}/services/${service.slug}`),
    "## Journal",
    ...journal.filter(post => post.published).map(post => `- ${post.title}: ${siteUrl}/thoughts/${post.slug}`),
    "## Contact and profiles",
    `- Email: ${profile.email}`,
    ...profile.socials.map(social => `- ${social.label}: ${social.href}`),
  ].join("\n\n");
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
