export function ResearchParagraphs({ text, className }: { text: string; className?: string }) {
  return <div className={className}>{text.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
}
