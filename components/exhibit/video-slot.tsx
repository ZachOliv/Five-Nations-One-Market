import { Radio, Tv } from "lucide-react"
import type { Era } from "@/lib/timeline-data"

export function VideoSlot({ era }: { era: Era }) {
  if (!era.video) {
    return (
      <div className="flex items-start gap-3 rounded-md border border-border bg-muted/50 p-4">
        <Radio className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">{era.videoNote}</p>
      </div>
    )
  }

  if (era.video.youtubeId) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-md border border-border bg-charcoal">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${era.video.youtubeId}`}
          title={era.video.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="size-full"
        />
      </div>
    )
  }

  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-border bg-muted/60 p-4 text-center">
      <Tv className="size-6 text-muted-foreground" aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Commercial slot
      </p>
      <p className="text-sm text-foreground">{era.video.title}</p>
      <p className="text-xs text-muted-foreground">
        Add a YouTube video ID to <code className="rounded bg-background px-1">video.youtubeId</code>{" "}
        for <code className="rounded bg-background px-1">{era.id}</code>.
      </p>
    </div>
  )
}
