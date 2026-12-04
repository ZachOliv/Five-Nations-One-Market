import { ExternalLink } from "lucide-react"
import type { SourceRef } from "@/lib/timeline-data"

export function AdSlot({ artifact }: { artifact: SourceRef }) {
  return (
    <a
      href={artifact.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-2 rounded-md border border-border bg-muted/60 p-4 text-sm text-foreground hover:bg-muted"
    >
      <span className="flex items-center gap-2 font-semibold">
        View original ad <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
      </span>
      <span className="underline underline-offset-4">{artifact.label}</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
