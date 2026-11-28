export function Highlight({ text, light = false }: { text: string; light?: boolean }) {
  return <>{text.split(/(\*[^*]+\*)/).map((part, i) => part.startsWith("*") ? <em key={i} className={`font-serif font-normal ${light ? "text-white" : "text-accent"}`}>{part.slice(1, -1)}</em> : part)}</>;
}
