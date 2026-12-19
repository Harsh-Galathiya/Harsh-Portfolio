import Link from "next/link";
import { cases, journal, profile, services } from "@/content/site";
import { commonQuestions, connectionsForProject, serviceGuides } from "@/content/discovery";
import styles from "@/app/services/Services.module.css";

export function Questions({ items = commonQuestions }: { items?: { question: string; answer: string }[] }) {
  return <section className={styles.services} aria-labelledby="questions-title"><div className={styles.inner}>
    <header className={styles.sectionHeader}><p className="mono-label">Working together</p><h2 id="questions-title">Questions before we talk.</h2></header>
    <dl className="space-y-8 max-w-3xl">{items.map(item => <div key={item.question}><dt className="text-xl font-medium">{item.question}</dt><dd className="mt-3 text-muted leading-relaxed">{item.answer}</dd></div>)}</dl>
    <div className={styles.heroLinks}><Link href="/contact" className={styles.primary}>Discuss your project or role ↗</Link><Link href="/about#experience">Experience and résumé →</Link></div>
  </div></section>;
}

export function RelatedContent({ projectSlug, serviceSlug }: { projectSlug?: string; serviceSlug?: keyof typeof serviceGuides }) {
  const guide = serviceSlug ? serviceGuides[serviceSlug] : undefined;
  const connections = projectSlug ? connectionsForProject(projectSlug) : undefined;
  const relatedProjects = cases.filter(project => project.published && (guide ? guide.projects.includes(project.slug) : project.slug !== projectSlug));
  const relatedServices = connections?.services || services.filter(service => service.slug !== serviceSlug);
  const articles = connections?.articles || journal.filter(post => post.published && guide?.articles.includes(post.slug));
  return <section className={styles.team} aria-labelledby="explore-title"><div className={styles.inner}>
    <p className="mono-label">Continue exploring</p><h2 id="explore-title">Projects, practice and support.</h2>
    <div className="grid md:grid-cols-3 gap-10 mt-10">
      <div><h3 className="text-xl font-medium">Selected projects</h3><ul className="mt-4 space-y-4">{relatedProjects.map(project => <li key={project.slug}><Link className="underline underline-offset-4" href={`/work/${project.slug}`}>{project.title}</Link></li>)}</ul></div>
      <div><h3 className="text-xl font-medium">Services</h3><ul className="mt-4 space-y-4">{relatedServices.map(service => <li key={service.slug}><Link className="underline underline-offset-4" href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul></div>
      <div><h3 className="text-xl font-medium">Related articles</h3><ul className="mt-4 space-y-4">{articles.map(post => <li key={post.slug}><Link className="underline underline-offset-4" href={`/thoughts/${post.slug}`}>{post.title}</Link></li>)}</ul></div>
    </div><p className="mt-10 text-sm text-muted">Project notes and articles by <Link href="/about" rel="author" className="underline">{profile.name}</Link>, {profile.role} in {profile.location}.</p>
  </div></section>;
}
