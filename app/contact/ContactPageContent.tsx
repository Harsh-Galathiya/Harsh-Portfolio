"use client";
import { useState } from "react";
import SiteShell from "@/components/SiteShell";
import { Highlight } from "@/components/Copy";
import { contact, pages, profile } from "@/content/site";
type Fields = { name: string; email: string; message: string };
const fieldClass = "w-full min-h-[48px] rounded-[14px] px-4 py-3 text-[15px] bg-[#F5F5F1] border border-[#D9D9D2] text-ink focus:border-accent";
export default function ContactPageContent() {
  const [topic, setTopic] = useState(contact.topics[0]);
  const [values, setValues] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "prepared" | "failed">("idle");
  function prepareEmail(event: React.FormEvent) {
    event.preventDefault();
    const next: Partial<Fields> = {};
    if (!values.name.trim()) next.name = contact.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = contact.errors.email;
    if (!values.message.trim()) next.message = contact.errors.message;
    setErrors(next);
    if (Object.keys(next).length) { document.getElementById(Object.keys(next)[0])?.focus(); return; }
    try {
      const body = `${values.message.trim()}\n\n${values.name.trim()} (${values.email.trim()})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${topic} — ${values.name.trim()}`)}&body=${encodeURIComponent(body)}`;
      setStatus("prepared");
    } catch { setStatus("failed"); }
  }
  return <SiteShell>
    <section aria-labelledby="contact-title" data-mindset={pages.contact.mindset} className="pt-36 md:pt-48 pb-20 px-6 md:px-12 hairline-divider"><div className="mx-auto max-w-[1296px]">
      <p className="mono-label mb-4">{pages.contact.eyebrow}</p><h1 id="contact-title" className="font-medium tracking-tightest text-ink max-w-4xl" style={{ fontSize: "clamp(44px, 6.5vw, 88px)", lineHeight: .98 }}><Highlight text={pages.contact.heading} /></h1>
      <p className="text-[19px] md:text-[21px] text-muted mt-6 max-w-2xl leading-relaxed">{pages.contact.body}</p>
    </div></section>
    <section aria-labelledby="contact-details" className="py-24 md:py-32 px-6 md:px-12"><div className="mx-auto max-w-[1296px] grid grid-cols-1 lg:grid-cols-12 gap-16">
      <div className="lg:col-span-5 space-y-12"><div><p className="mono-label mb-3">{contact.channels}</p><h2 id="contact-details" className="text-3xl font-medium mb-6">{contact.linksTitle}</h2><a href={`mailto:${profile.email}`} className="text-accent underline break-all">{profile.email}</a><div className="space-y-6 mt-6">{profile.socials.map(item => <div key={item.label} className="hairline-divider pt-4"><a className="hover:text-accent underline" href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<span className="sr-only"> (opens in a new tab)</span></a></div>)}</div></div>
      <div className="rounded-[28px] p-8 bg-white hairline-border"><h3 className="mono-label mb-3">{contact.status}</h3><p>{profile.hours}</p><p className="text-muted text-sm mt-3">{profile.location}. {contact.statusBody}</p></div></div>
      <div className="lg:col-span-7 rounded-[32px] p-8 md:p-12 bg-white hairline-border"><h2 className="text-2xl font-medium mb-3">{contact.formTitle}</h2><p id="email-helper" className="text-sm text-muted mb-8">{contact.helper}</p>
        <form onSubmit={prepareEmail} noValidate aria-describedby="email-helper" className="space-y-6"><div><label htmlFor="topic" className="mono-label block text-xs mb-3">{contact.labels.topic}</label><select id="topic" name="topic" value={topic} onChange={event => setTopic(event.target.value)} className={fieldClass}>{contact.topics.map(item => <option key={item}>{item}</option>)}</select></div>
        {(["name", "email", "message"] as const).map(key => <div key={key}><label htmlFor={key} className="mono-label block text-xs mb-3">{contact.labels[key]}</label>
          {key === "message" ? <textarea id={key} name={key} required rows={5} value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} placeholder={contact.placeholders[key]} className={fieldClass} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} /> : <input id={key} name={key} type={key === "email" ? "email" : "text"} autoComplete={key} required value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} placeholder={contact.placeholders[key]} className={fieldClass} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} />}
          {errors[key] && <p id={`${key}-error`} className="text-sm text-red-700 mt-2">{errors[key]}</p>}</div>)}
          <button type="submit" className="rounded-full px-8 py-3.5 text-[15px] font-medium text-white bg-ink hover:bg-accent">{contact.button}</button>
          <div role="status" aria-live="polite" className="text-sm text-muted">{status === "prepared" && <><p className="font-medium text-ink mb-2">{contact.prepared}</p><p>{contact.success}</p></>}{status === "failed" && <p>{contact.errors.failed}</p>}</div>
          <a href={`mailto:${profile.email}`} className="text-sm underline text-accent">{contact.fallback}: {profile.email}</a>
        </form></div>
    </div></section>
  </SiteShell>;
}
