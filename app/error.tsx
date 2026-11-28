"use client";
import { ui, profile } from "@/content/site";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main id="main-content" className="px-6 py-32 max-w-3xl mx-auto"><h1 className="text-4xl mb-6">{ui.error.heading}</h1><p className="text-muted mb-6">{ui.error.body}</p><button className="underline text-accent mr-6" onClick={reset}>{ui.error.retry}</button><a className="underline" href={`mailto:${profile.email}`}>{ui.error.email}</a></main>;
}
